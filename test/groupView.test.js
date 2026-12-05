'use strict';

const StudyGroupManager = require('../src/model/studyGroupManager');
const { formatMeetingTime, toListRow } = require('../src/services/groupView');
const { addGroup } = require('./helpers');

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
