'use strict';

const Student = require('../src/model/student');

describe('Student', () => {
  test('keeps the trimmed name and student ID', () => {
    const student = new Student('  Ada Lovelace ', ' 917000001 ');

    expect(student.name).toBe('Ada Lovelace');
    expect(student.studentId).toBe('917000001');
  });

  test.each([[undefined], [null], [''], ['   '], [42]])('rejects the name %p', (name) => {
    expect(() => new Student(name, '917000001')).toThrow('name must not be blank');
  });

  test.each([[undefined], [null], [''], ['   '], [42]])('rejects the student ID %p', (studentId) => {
    expect(() => new Student('Ada', studentId)).toThrow('student ID must not be blank');
  });

  test('treats students with the same ID as equal, ignoring case and name', () => {
    expect(new Student('Ada', 'ab12').equals(new Student('Someone Else', 'AB12'))).toBe(true);
  });

  test('treats students with different IDs as different', () => {
    expect(new Student('Ada', '1').equals(new Student('Ada', '2'))).toBe(false);
  });

  test('is never equal to something that is not a student', () => {
    expect(new Student('Ada', '1').equals({ name: 'Ada', studentId: '1' })).toBe(false);
    expect(new Student('Ada', '1').equals(null)).toBe(false);
  });

  test('describes itself as name and ID', () => {
    expect(new Student('Ada', '917000001').toString()).toBe('Ada (917000001)');
  });
});
