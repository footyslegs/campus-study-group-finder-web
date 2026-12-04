'use strict';

const courseCode = require('../src/model/courseCode');

describe('courseCode.isValid', () => {
  test.each([['COMP 4420'], ['comp4420'], ['CS 3211'], ['  math   1113 '], ['ABCD1234']])(
    'accepts %p',
    (text) => {
      expect(courseCode.isValid(text)).toBe(true);
    }
  );

  test.each([
    ['C 4420'],
    ['ABCDE 4420'],
    ['COMP 442'],
    ['COMP 44200'],
    ['4420 COMP'],
    ['COMP-4420'],
    [''],
    [null],
    [undefined],
    [4420]
  ])('rejects %p', (text) => {
    expect(courseCode.isValid(text)).toBe(false);
  });
});

describe('courseCode.normalize', () => {
  test('upper cases the letters and puts one space before the digits', () => {
    expect(courseCode.normalize('comp4420')).toBe('COMP 4420');
    expect(courseCode.normalize('  cs    3211 ')).toBe('CS 3211');
  });

  test('throws for text that is not a course code', () => {
    expect(() => courseCode.normalize('not a course')).toThrow('course code must look like COMP 4420');
  });
});
