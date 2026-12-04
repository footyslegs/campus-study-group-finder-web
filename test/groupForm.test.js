'use strict';

const { readGroupForm } = require('../src/services/groupForm');
const { ada } = require('./helpers');

describe('readGroupForm', () => {
  test('converts the meeting time and capacity and keeps the text', () => {
    const details = readGroupForm(
      { courseCode: 'comp4420', title: 'Review', location: 'Library', meetingTime: '2026-12-10T14:30', capacity: ' 8 ' },
      ada
    );

    expect(details).toMatchObject({ courseCode: 'comp4420', title: 'Review', location: 'Library', capacity: 8 });
    expect(details.meetingTime).toEqual(new Date(2026, 11, 10, 14, 30));
    expect(details.organizer).toBe(ada);
  });

  test.each([['eight'], ['2.5'], ['-3'], [''], [undefined]])('turns the capacity %p into NaN', (capacity) => {
    expect(readGroupForm({ capacity }, ada).capacity).toBeNaN();
  });

  test.each([['tomorrow'], [''], [undefined]])('turns the meeting time %p into an invalid date', (meetingTime) => {
    expect(readGroupForm({ meetingTime }, ada).meetingTime.getTime()).toBeNaN();
  });

  test('copes with a missing form', () => {
    expect(readGroupForm(undefined, ada).capacity).toBeNaN();
  });
});
