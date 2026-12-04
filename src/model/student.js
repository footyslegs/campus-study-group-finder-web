'use strict';

/**
 * A student who can organize, join and leave study groups.
 *
 * Two students are the same person when their student IDs match, ignoring
 * upper and lower case. The name is only used for display.
 */
class Student {
  /**
   * Creates a student.
   *
   * @param {string} name the student's display name, must not be blank
   * @param {string} studentId the student's ID, must not be blank
   * @throws {Error} if the name or the student ID is missing or blank
   */
  constructor(name, studentId) {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('name must not be blank');
    }
    if (typeof studentId !== 'string' || studentId.trim() === '') {
      throw new Error('student ID must not be blank');
    }
    this.name = name.trim();
    this.studentId = studentId.trim();
  }

  /**
   * Tells whether another student is the same person as this one.
   *
   * @param {Student} other the student to compare with
   * @returns {boolean} true if both have the same student ID, ignoring case
   */
  equals(other) {
    return other instanceof Student
      && this.studentId.toLowerCase() === other.studentId.toLowerCase();
  }

  /**
   * Describes the student for display, for example "Ada Lovelace (917000001)".
   *
   * @returns {string} the name followed by the student ID in parentheses
   */
  toString() {
    return `${this.name} (${this.studentId})`;
  }
}

module.exports = Student;
