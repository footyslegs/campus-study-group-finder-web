'use strict';

const path = require('path');
const express = require('express');
const cookieSession = require('cookie-session');
const StudyGroupManager = require('./model/studyGroupManager');
const createRouter = require('./routes/groups');

/**
 * Builds the web application without starting it, so tests can drive it
 * directly and the server file only has to listen on a port.
 *
 * @param {object} [options] settings for the application
 * @param {StudyGroupManager} [options.manager] the store for study groups;
 *   a new empty one is made when this is left out
 * @param {string} [options.sessionSecret] the key that signs the session
 *   cookie; a fixed development key is used when this is left out
 * @returns {express.Express} the configured application
 */
function createApp({ manager = new StudyGroupManager(), sessionSecret = 'development-only-secret' } = {}) {
  const app = express();

  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, '..', 'views'));
  // The cloud host puts a proxy in front of the app, so trust its headers.
  app.set('trust proxy', 1);

  app.use(express.static(path.join(__dirname, '..', 'public')));
  app.use(express.urlencoded({ extended: false }));
  app.use(cookieSession({ name: 'session', keys: [sessionSecret], sameSite: 'lax', httpOnly: true }));

  app.use((request, response, next) => {
    response.locals.student = null;
    next();
  });

  app.get('/health', (request, response) => {
    response.json({ status: 'ok' });
  });

  app.use(createRouter(manager));

  app.use((request, response) => {
    response.status(404).render('not-found');
  });

  return app;
}

module.exports = createApp;
