'use strict';

const StudyGroup = require('./studyGroup');

/**
 * Removes spaces and upper case so "COMP 4420" and "comp4420" compare equal.
 *
 * @param {string} text the text to simplify, may be missing
 * @returns {string} the text without spaces in lower case, or "" if missing
 */
function simplify(text) {
  if (typeof text !== 'string') {
    return '';
  }
  return text.replace(/\s+/g, '').toLowerCase();
}

/**
 * Holds every study group while the application runs. Groups are kept in
 * memory only, so they are gone when the server stops.
 */
class StudyGroupManager {
  /** Creates a manager with no groups. */
  constructor() {
    this.groups = new Map();
    this.nextId = 1;
  }

  /**
   * Creates a group, gives it the next free ID and stores it.
   *
   * @param {object} details the same details that StudyGroup takes
   * @returns {{id: number, group: StudyGroup}} the stored group and its ID
   * @throws {Error} if the details break a StudyGroup rule; nothing is stored then
   */
  createGroup(details) {
    const group = new StudyGroup(details);
    const id = this.nextId;
    this.nextId += 1;
    this.groups.set(id, group);
    return { id, group };
  }

  /**
   * Looks up one group.
   *
   * @param {number} id the ID that createGroup returned
   * @returns {StudyGroup|undefined} the group, or undefined if there is none with that ID
   */
  findById(id) {
    return this.groups.get(id);
  }

  /**
   * Finds the groups whose course code contains the search text. Case and
   * spaces are ignored, and empty text matches every group.
   *
   * @param {string} searchText part of a course code, may be empty or missing
   * @returns {{id: number, group: StudyGroup}[]} the matches, earliest meeting first
   */
  search(searchText) {
    const wanted = simplify(searchText);
    return [...this.groups.entries()]
      .filter(([, group]) => simplify(group.courseCode).includes(wanted))
      .map(([id, group]) => ({ id, group }))
      .sort((first, second) => first.group.meetingTime - second.group.meetingTime);
  }
}

module.exports = StudyGroupManager;
