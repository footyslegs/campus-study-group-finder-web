'use strict';

/**
 * Turns the text fields of the create group form into the details that
 * StudyGroupManager.createGroup expects. Text is passed through untouched so
 * the model stays the single place that validates it; only the two fields
 * that are not text (meeting time and capacity) are converted here.
 *
 * @param {object} fields the submitted form fields, may be missing
 * @param {string} fields.courseCode the course code the user typed
 * @param {string} fields.title the group title the user typed
 * @param {string} fields.location the meeting place the user typed
 * @param {string} fields.meetingTime the value of a datetime-local input,
 *   for example "2026-12-10T14:30"
 * @param {string} fields.capacity the number of seats as text
 * @param {Student} organizer the signed in student who is creating the group
 * @returns {object} details ready for createGroup; meetingTime is an invalid
 *   Date and capacity is NaN when the text could not be converted, which the
 *   model then rejects with a clear message
 */
function readGroupForm(fields, organizer) {
  const { courseCode, title, location, meetingTime, capacity } = fields || {};
  return {
    courseCode,
    title,
    location,
    meetingTime: new Date(typeof meetingTime === 'string' ? meetingTime : NaN),
    capacity: /^\s*\d+\s*$/.test(capacity || '') ? Number(capacity) : NaN,
    organizer
  };
}

module.exports = { readGroupForm };
