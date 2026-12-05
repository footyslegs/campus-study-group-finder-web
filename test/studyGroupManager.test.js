'use strict';

const Student = require('../src/model/student');
const StudyGroupManager = require('../src/model/studyGroupManager');

const organizer = new Student('Ada', '1');

/**
 * Adds a valid group to a manager.
 *
 * @param {StudyGroupManager} manager the manager to add to
 * @param {string} courseCode the course of the new group
 * @param {number} day the day in December 2026 that the group meets
 * @returns {{id: number, group: StudyGroup}} what createGroup returned
 */
function addGroup(manager, courseCode, day) {
  return manager.createGroup({
    courseCode,
    title: `${courseCode} group`,
    location: 'Library',
    meetingTime: new Date(2026, 11, day, 10, 0),
    capacity: 5,
    organizer
  });
}

describe('StudyGroupManager', () => {
  test('gives each new group the next ID and can find it again', () => {
    const manager = new StudyGroupManager();

    const first = addGroup(manager, 'COMP 4420', 10);
    const second = addGroup(manager, 'CS 3211', 11);

    expect(first.id).toBe(1);
    expect(second.id).toBe(2);
    expect(manager.findById(2)).toBe(second.group);
  });

  test('returns undefined for an ID that does not exist', () => {
    expect(new StudyGroupManager().findById(99)).toBeUndefined();
  });

  test('stores nothing when the details are invalid', () => {
    const manager = new StudyGroupManager();

    expect(() => addGroup(manager, 'bad code', 10)).toThrow();
    expect(manager.search('')).toEqual([]);
  });

  test('search ignores case and spaces', () => {
    const manager = new StudyGroupManager();
    const wanted = addGroup(manager, 'COMP 4420', 10);
    addGroup(manager, 'CS 3211', 11);

    expect(manager.search('comp4420').map((entry) => entry.id)).toEqual([wanted.id]);
    expect(manager.search(' Comp 44 ').map((entry) => entry.id)).toEqual([wanted.id]);
  });

  test.each([[''], [undefined], [null]])('search with %p returns every group', (text) => {
    const manager = new StudyGroupManager();
    addGroup(manager, 'COMP 4420', 10);
    addGroup(manager, 'CS 3211', 11);

    expect(manager.search(text)).toHaveLength(2);
  });

  test('search returns the earliest meeting first', () => {
    const manager = new StudyGroupManager();
    const later = addGroup(manager, 'COMP 4420', 20);
    const sooner = addGroup(manager, 'COMP 3300', 5);

    expect(manager.search('comp').map((entry) => entry.id)).toEqual([sooner.id, later.id]);
  });

  test('search returns nothing when no course matches', () => {
    const manager = new StudyGroupManager();
    addGroup(manager, 'COMP 4420', 10);

    expect(manager.search('MATH')).toEqual([]);
  });
});
