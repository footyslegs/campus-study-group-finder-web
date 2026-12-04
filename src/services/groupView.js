'use strict';

/**
 * Formats a meeting time for display as "YYYY-MM-DD HH:mm" in server time.
 *
 * @param {Date} meetingTime the time to format
 * @returns {string} the formatted time
 */
function formatMeetingTime(meetingTime) {
  const pad = (number) => String(number).padStart(2, '0');
  const date = `${meetingTime.getFullYear()}-${pad(meetingTime.getMonth() + 1)}-${pad(meetingTime.getDate())}`;
  return `${date} ${pad(meetingTime.getHours())}:${pad(meetingTime.getMinutes())}`;
}

/**
 * Builds one row of the group list page.
 *
 * @param {{id: number, group: StudyGroup}} entry a group and its ID
 * @returns {object} the values the list page shows for that group
 */
function toListRow({ id, group }) {
  return {
    id,
    courseCode: group.courseCode,
    title: group.title,
    location: group.location,
    meetingTime: formatMeetingTime(group.meetingTime),
    memberCount: group.members.length,
    capacity: group.capacity
  };
}

module.exports = { formatMeetingTime, toListRow };
