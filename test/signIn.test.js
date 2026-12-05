'use strict';

const { readSignIn, studentFromSession } = require('../src/services/signIn');
const { ada } = require('./helpers');

describe('readSignIn', () => {
  test('returns a student for a filled in form', () => {
    const { student, error } = readSignIn({ name: 'Ada', studentId: '1' });

    expect(student.equals(ada)).toBe(true);
    expect(error).toBeNull();
  });

  test.each([
    [{ name: '', studentId: '1' }, 'Could not sign in: name must not be blank.'],
    [{ name: 'Ada', studentId: ' ' }, 'Could not sign in: student ID must not be blank.'],
    [undefined, 'Could not sign in: name must not be blank.']
  ])('explains what is wrong with %p', (fields, message) => {
    expect(readSignIn(fields)).toEqual({ student: null, error: message });
  });
});

describe('studentFromSession', () => {
  test('rebuilds the saved student', () => {
    expect(studentFromSession({ student: { name: 'Ada', studentId: '1' } }).equals(ada)).toBe(true);
  });

  test.each([[undefined], [null], [{}], [{ student: { name: '', studentId: '1' } }]])(
    'returns null for the session %p',
    (session) => {
      expect(studentFromSession(session)).toBeNull();
    }
  );
});
