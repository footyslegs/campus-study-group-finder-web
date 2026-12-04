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

/**
 * Builds everything the group details page shows for one viewer, including
 * whether that viewer is allowed to join or leave.
 *
 * Join is allowed only when the viewer is not a member and the group has a
 * free seat. Leave is allowed only for members other than the organizer.
 *
 * @param {number} id the ID of the group
 * @param {StudyGroup} group the group to describe
 * @param {Student} viewer the signed in student who is looking at the page
 * @returns {object} the values the details page shows
 */
function toDetails(id, group, viewer) {
  const isMember = group.isMember(viewer);
  return {
    ...toListRow({ id, group }),
    organizer: group.organizer.toString(),
    members: group.members.map((member) => member.toString()),
    openSeats: group.openSeats,
    canJoin: !isMember && !group.isFull(),
    canLeave: isMember && !group.isOrganizer(viewer)
  };
}

module.exports = { formatMeetingTime, toListRow, toDetails };
