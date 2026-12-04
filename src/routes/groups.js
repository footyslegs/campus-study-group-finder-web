'use strict';

const express = require('express');
const { readSignIn, studentFromSession } = require('../services/signIn');

/**
 * Builds the routes of the application. The handlers only pass data between
 * the request, the services and the views; the rules live in the model and
 * the services so they can be tested without a browser.
 *
 * @param {StudyGroupManager} manager the store that holds every study group
 * @returns {express.Router} a router with the sign in pages
 */
function createRouter(manager) { // eslint-disable-line no-unused-vars -- used once the group pages are added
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

  return router;
}

module.exports = createRouter;
