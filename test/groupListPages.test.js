'use strict';

const createApp = require('../src/app');
const StudyGroupManager = require('../src/model/studyGroupManager');
const { signedIn, addGroup } = require('./helpers');

describe('the group list page', () => {
  test('says so when there are no groups yet', async () => {
    const agent = await signedIn(createApp(), 'Ada', '1');

    const response = await agent.get('/groups').expect(200);

    expect(response.text).toContain('Signed in as Ada (1)');
    expect(response.text).toContain('No study groups yet');
  });

  test('lists every group with its member count', async () => {
    const manager = new StudyGroupManager();
    addGroup(manager);
    addGroup(manager, { courseCode: 'CS 3211', title: 'Graphs' });
    const agent = await signedIn(createApp({ manager }), 'Ada', '1');

    const response = await agent.get('/groups').expect(200);

    expect(response.text).toContain('Exam review');
    expect(response.text).toContain('Graphs');
    expect(response.text).toContain('1/4');
  });

  test('can be filtered by course code, ignoring case and spaces', async () => {
    const manager = new StudyGroupManager();
    addGroup(manager);
    addGroup(manager, { courseCode: 'CS 3211', title: 'Graphs' });
    const agent = await signedIn(createApp({ manager }), 'Ada', '1');

    const response = await agent.get('/groups').query({ course: 'cs32' }).expect(200);

    expect(response.text).toContain('Graphs');
    expect(response.text).not.toContain('Exam review');
  });

  test('says so when no course matches the search', async () => {
    const manager = new StudyGroupManager();
    addGroup(manager);
    const agent = await signedIn(createApp({ manager }), 'Ada', '1');

    const response = await agent.get('/groups').query({ course: 'MATH' }).expect(200);

    expect(response.text).toContain('match that course code');
  });
});
