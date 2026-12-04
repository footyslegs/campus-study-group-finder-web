'use strict';

const request = require('supertest');
const Student = require('../src/model/student');

/** A second and third student for tests that need more than one person. */
const ada = new Student('Ada', '1');
const grace = new Student('Grace', '2');

/** Form fields for a valid group with two seats. */
const validGroupForm = {
  courseCode: 'comp4420',
  title: 'Exam review',
  location: 'Library 204',
  meetingTime: '2026-12-10T14:30',
  capacity: '2'
};

/**
 * Starts a browser-like client that keeps its cookies and is signed in.
 *
 * @param {express.Express} app the application under test
 * @param {string} name the name to sign in with
 * @param {string} studentId the student ID to sign in with
 * @returns {Promise<request.Agent>} the signed in client
 */
async function signedIn(app, name, studentId) {
  const agent = request.agent(app);
  await agent.post('/sign-in').type('form').send({ name, studentId }).expect(302);
  return agent;
}

/**
 * Adds a valid group straight to a manager, without going through a page.
 *
 * @param {StudyGroupManager} manager the manager to add to
 * @param {object} [changes] details to replace in the default group
 * @returns {{id: number, group: StudyGroup}} what createGroup returned
 */
function addGroup(manager, changes = {}) {
  return manager.createGroup({
    courseCode: 'COMP 4420',
    title: 'Exam review',
    location: 'Library 204',
    meetingTime: new Date(2026, 11, 5, 9, 7),
    capacity: 4,
    organizer: ada,
    ...changes
  });
}

module.exports = { ada, grace, validGroupForm, signedIn, addGroup };
