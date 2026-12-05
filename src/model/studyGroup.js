'use strict';

const Student = require('./student');
const courseCode = require('./courseCode');

/** The smallest number of seats a group may have. */
const MINIMUM_CAPACITY = 2;

/** The largest number of seats a group may have. */
const MAXIMUM_CAPACITY = 50;

/**
 * A study group for one course. The group keeps its own rules: it never
 * holds more members than its capacity, never holds the same student twice,
 * and always keeps its organizer as a member.
 */
class StudyGroup {
  /**
   * Creates a study group. The organizer becomes the first member.
   *
   * @param {object} details the details of the group
   * @param {string} details.courseCode the course, for example "COMP 4420"
   * @param {string} details.title a short name for the group, must not be blank
   * @param {string} details.location where the group meets, must not be blank
   * @param {Date} details.meetingTime when the group meets, must be a real date
   * @param {number} details.capacity whole number of seats, 2 to 50
   * @param {Student} details.organizer the student who is creating the group
   * @throws {Error} if any detail breaks the rules above
   */
  constructor({ courseCode: code, title, location, meetingTime, capacity, organizer }) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('title must not be blank');
    }
    if (typeof location !== 'string' || location.trim() === '') {
      throw new Error('location must not be blank');
    }
    if (!(meetingTime instanceof Date) || Number.isNaN(meetingTime.getTime())) {
      throw new Error('meeting time must be a valid date and time');
    }
    if (!Number.isInteger(capacity) || capacity < MINIMUM_CAPACITY || capacity > MAXIMUM_CAPACITY) {
      throw new Error(`capacity must be between ${MINIMUM_CAPACITY} and ${MAXIMUM_CAPACITY}`);
    }
    if (!(organizer instanceof Student)) {
      throw new Error('organizer must be a student');
    }
    this.courseCode = courseCode.normalize(code);
    this.title = title.trim();
    this.location = location.trim();
    this.meetingTime = meetingTime;
    this.capacity = capacity;
    this.organizer = organizer;
    this.members = [organizer];
  }

  /**
   * Counts the seats that are still free.
   *
   * @returns {number} the capacity minus the number of members
   */
  get openSeats() {
    return this.capacity - this.members.length;
  }

  /**
   * Tells whether every seat is taken.
   *
   * @returns {boolean} true if no more students can join
   */
  isFull() {
    return this.members.length >= this.capacity;
  }

  /**
   * Tells whether a student belongs to this group.
   *
   * @param {Student} student the student to look for
   * @returns {boolean} true if the student is a member
   */
  isMember(student) {
    return this.members.some((member) => member.equals(student));
  }

  /**
   * Tells whether a student is the one who created this group.
   *
   * @param {Student} student the student to check
   * @returns {boolean} true if the student is the organizer
   */
  isOrganizer(student) {
    return this.organizer.equals(student);
  }

  /**
   * Adds a student to the group.
   *
   * @param {Student} student the student who is joining
   * @throws {Error} if the student is missing, is already a member, or the group is full
   */
  addMember(student) {
    if (!(student instanceof Student)) {
      throw new Error('student must not be missing');
    }
    if (this.isMember(student)) {
      throw new Error('student is already a member of this group');
    }
    if (this.isFull()) {
      throw new Error('group is full');
    }
    this.members.push(student);
  }

  /**
   * Removes a student from the group.
   *
   * @param {Student} student the student who is leaving
   * @throws {Error} if the student is missing, is the organizer, or is not a member
   */
  removeMember(student) {
    if (!(student instanceof Student)) {
      throw new Error('student must not be missing');
    }
    if (this.isOrganizer(student)) {
      throw new Error('the organizer cannot leave their own group');
    }
    if (!this.isMember(student)) {
      throw new Error('student is not a member of this group');
    }
    this.members = this.members.filter((member) => !member.equals(student));
  }
}

StudyGroup.MINIMUM_CAPACITY = MINIMUM_CAPACITY;
StudyGroup.MAXIMUM_CAPACITY = MAXIMUM_CAPACITY;

module.exports = StudyGroup;
