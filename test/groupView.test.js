'use strict';

const Student = require('../src/model/student');
const StudyGroupManager = require('../src/model/studyGroupManager');
const { formatMeetingTime, toListRow, toDetails } = require('../src/services/groupView');
const { ada, grace, addGroup } = require('./helpers');

describe('formatMeetingTime', () => {
  test('pads the month, day, hour and minute', () => {
    expect(formatMeetingTime(new Date(2026, 0, 5, 9, 7))).toBe('2026-01-05 09:07');
  });
});

describe('toListRow', () => {
  test('shows the member count against the capacity', () => {
    const entry = addGroup(new StudyGroupManager());

    expect(toListRow(entry)).toEqual({
      id: 1,
      courseCode: 'COMP 4420',
      title: 'Exam review',
      location: 'Library 204',
      meetingTime: '2026-12-05 09:07',
      memberCount: 1,
      capacity: 4
    });
  });
});

describe('toDetails', () => {
  test('a student who is not a member can join but not leave', () => {
    const { id, group } = addGroup(new StudyGroupManager());

    const details = toDetails(id, group, grace);

    expect(details.canJoin).toBe(true);
    expect(details.canLeave).toBe(false);
    expect(details.openSeats).toBe(3);
    expect(details.organizer).toBe('Ada (1)');
    expect(details.members).toEqual(['Ada (1)']);
  });

  test('a member who is not the organizer can leave but not join again', () => {
    const { id, group } = addGroup(new StudyGroupManager());
    group.addMember(grace);

    expect(toDetails(id, group, grace)).toMatchObject({ canJoin: false, canLeave: true });
  });

  test('the organizer can neither join nor leave', () => {
    const { id, group } = addGroup(new StudyGroupManager());

    expect(toDetails(id, group, ada)).toMatchObject({ canJoin: false, canLeave: false });
  });

  test('nobody can join a full group', () => {
    const { id, group } = addGroup(new StudyGroupManager(), { capacity: 2 });
    group.addMember(grace);

    expect(toDetails(id, group, new Student('Linus', '3'))).toMatchObject({ canJoin: false, canLeave: false });
  });
});
