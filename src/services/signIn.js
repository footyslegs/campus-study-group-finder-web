'use strict';

const Student = require('../model/student');

/**
 * Turns the fields of the sign in form into a student.
 *
 * @param {object} fields the submitted form fields, may be missing
 * @param {string} fields.name the name the user typed
 * @param {string} fields.studentId the student ID the user typed
 * @returns {{student: Student|null, error: string|null}} the student when both
 *   fields are filled in, otherwise a message that says what is wrong
 */
function readSignIn(fields) {
  const { name, studentId } = fields || {};
  try {
    return { student: new Student(name, studentId), error: null };
  } catch (problem) {
    return { student: null, error: `Could not sign in: ${problem.message}.` };
  }
}

/**
 * Rebuilds the signed in student from the data saved in the session cookie.
 *
 * @param {object} session the session object for the request, may be missing
 * @returns {Student|null} the student, or null if nobody is signed in or the
 *   saved data is not usable
 */
function studentFromSession(session) {
  const saved = session && session.student;
  if (!saved) {
    return null;
  }
  try {
    return new Student(saved.name, saved.studentId);
  } catch {
    return null;
  }
}

module.exports = { readSignIn, studentFromSession };
