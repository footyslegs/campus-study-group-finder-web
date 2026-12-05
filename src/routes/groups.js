'use strict';

const express = require('express');
const { readSignIn, studentFromSession } = require('../services/signIn');
const { readGroupForm } = require('../services/groupForm');
const { toListRow, toDetails } = require('../services/groupView');

/**
 * Builds the routes of the application. The handlers only pass data between
 * the request, the services and the views; the rules live in the model and
 * the services so they can be tested without a browser.
 *
 * @param {StudyGroupManager} manager the store that holds every study group
 * @returns {express.Router} a router with the sign in and study group pages
 */
function createRouter(manager) {
  const router = express.Router();

  router.get('/', (request, response) => {
    response.redirect(studentFromSession(request.session) ? '/groups' : '/sign-in');
  });

  router.get('/sign-in', (request, response) => {
    response.render('sign-in', { error: null, values: {} });
  });

  router.post('/sign-in', (request, response) => {
    const { student, error } = readSignIn(request.body);
    if (error) {
      response.status(400).render('sign-in', { error, values: request.body });
      return;
    }
    request.session.student = { name: student.name, studentId: student.studentId };
    response.redirect('/groups');
  });

  router.post('/sign-out', (request, response) => {
    request.session = null;
    response.redirect('/sign-in');
  });

  // Every page below this line needs a signed in student.
  router.use((request, response, next) => {
    const student = studentFromSession(request.session);
    if (!student) {
      response.redirect('/sign-in');
      return;
    }
    request.student = student;
    response.locals.student = student;
    next();
  });

  router.get('/groups', (request, response) => {
    const search = typeof request.query.course === 'string' ? request.query.course : '';
    response.render('groups', { search, groups: manager.search(search).map(toListRow) });
  });

  router.get('/groups/new', (request, response) => {
    response.render('new-group', { error: null, values: {} });
  });

  router.post('/groups', (request, response) => {
    try {
      const { id } = manager.createGroup(readGroupForm(request.body, request.student));
      response.redirect(`/groups/${id}`);
    } catch (problem) {
      response.status(400).render('new-group', {
        error: `Could not create the group: ${problem.message}.`,
        values: request.body
      });
    }
  });

  router.param('id', (request, response, next, id) => {
    const group = manager.findById(Number(id));
    if (!group) {
      response.status(404).render('not-found');
      return;
    }
    request.group = group;
    next();
  });

  router.get('/groups/:id', (request, response) => {
    response.render('group', {
      error: null,
      group: toDetails(Number(request.params.id), request.group, request.student)
    });
  });

  router.post('/groups/:id/join', (request, response) => {
    changeMembership(request, response, () => request.group.addMember(request.student));
  });

  router.post('/groups/:id/leave', (request, response) => {
    changeMembership(request, response, () => request.group.removeMember(request.student));
  });

  return router;
}

/**
 * Runs a join or leave action and shows the group again. When the group
 * refuses the change, the page is shown with the reason instead.
 *
 * @param {express.Request} request the request, with group and student set
 * @param {express.Response} response the response to write to
 * @param {Function} change the action to run, it throws when it is refused
 */
function changeMembership(request, response, change) {
  const id = Number(request.params.id);
  try {
    change();
    response.redirect(`/groups/${id}`);
  } catch (problem) {
    response.status(409).render('group', {
      error: `That did not work: ${problem.message}.`,
      group: toDetails(id, request.group, request.student)
    });
  }
}

module.exports = createRouter;
