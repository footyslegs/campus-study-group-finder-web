'use strict';

const Student = require('../src/model/student');
const StudyGroup = require('../src/model/studyGroup');

const organizer = new Student('Ada', '1');

/**
 * Builds valid group details, replacing any of them with the given values.
 *
 * @param {object} [changes] the details to replace
 * @returns {object} details for the StudyGroup constructor
 */
function details(changes = {}) {
  return {
    courseCode: 'comp4420',
    title: ' Exam review ',
    location: ' Library 204 ',
    meetingTime: new Date(2026, 11, 10, 14, 30),
    capacity: 3,
    organizer,
    ...changes
  };
}

describe('StudyGroup constructor', () => {
  test('stores cleaned up details and makes the organizer the first member', () => {
    const group = new StudyGroup(details());

    expect(group.courseCode).toBe('COMP 4420');
    expect(group.title).toBe('Exam review');
    expect(group.location).toBe('Library 204');
    expect(group.capacity).toBe(3);
    expect(group.members).toEqual([organizer]);
    expect(group.openSeats).toBe(2);
  });

  test.each([
    [{ title: '  ' }, 'title must not be blank'],
    [{ title: undefined }, 'title must not be blank'],
    [{ location: '' }, 'location must not be blank'],
    [{ location: null }, 'location must not be blank'],
    [{ meetingTime: new Date('nonsense') }, 'meeting time must be a valid date and time'],
    [{ meetingTime: '2026-12-10' }, 'meeting time must be a valid date and time'],
    [{ capacity: 1 }, 'capacity must be between 2 and 50'],
    [{ capacity: 51 }, 'capacity must be between 2 and 50'],
    [{ capacity: 2.5 }, 'capacity must be between 2 and 50'],
    [{ capacity: NaN }, 'capacity must be between 2 and 50'],
    [{ organizer: null }, 'organizer must be a student'],
    [{ organizer: { name: 'Ada', studentId: '1' } }, 'organizer must be a student'],
    [{ courseCode: 'nope' }, 'course code must look like COMP 4420']
  ])('rejects %p', (changes, message) => {
    expect(() => new StudyGroup(details(changes))).toThrow(message);
  });

  test.each([[2], [50]])('accepts the boundary capacity %p', (capacity) => {
    expect(new StudyGroup(details({ capacity })).capacity).toBe(capacity);
  });
});

describe('StudyGroup membership', () => {
  test('adds a new member and counts the open seats', () => {
    const group = new StudyGroup(details());
    const grace = new Student('Grace', '2');

    group.addMember(grace);

    expect(group.isMember(grace)).toBe(true);
    expect(group.openSeats).toBe(1);
  });

  test('refuses a student who is already a member', () => {
    const group = new StudyGroup(details());

    expect(() => group.addMember(new Student('Ada again', '1'))).toThrow('already a member');
  });

  test('refuses new members when it is full', () => {
    const group = new StudyGroup(details({ capacity: 2 }));
    group.addMember(new Student('Grace', '2'));

    expect(group.isFull()).toBe(true);
    expect(() => group.addMember(new Student('Linus', '3'))).toThrow('group is full');
  });

  test('refuses to add or remove something that is not a student', () => {
    const group = new StudyGroup(details());

    expect(() => group.addMember(null)).toThrow('student must not be missing');
    expect(() => group.removeMember(undefined)).toThrow('student must not be missing');
  });

  test('removes a member who leaves', () => {
    const group = new StudyGroup(details());
    const grace = new Student('Grace', '2');
    group.addMember(grace);

    group.removeMember(grace);

    expect(group.isMember(grace)).toBe(false);
    expect(group.members).toEqual([organizer]);
  });

  test('does not let the organizer leave', () => {
    const group = new StudyGroup(details());

    expect(() => group.removeMember(organizer)).toThrow('the organizer cannot leave their own group');
    expect(group.isOrganizer(organizer)).toBe(true);
  });

  test('refuses to remove a student who is not a member', () => {
    const group = new StudyGroup(details());

    expect(() => group.removeMember(new Student('Grace', '2'))).toThrow('not a member');
  });
});
