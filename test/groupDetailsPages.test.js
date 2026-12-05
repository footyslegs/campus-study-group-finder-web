'use strict';

const createApp = require('../src/app');
const StudyGroupManager = require('../src/model/studyGroupManager');
const { grace, signedIn, addGroup } = require('./helpers');

describe('the group details page', () => {
  test('shows the group, its members and its open seats', async () => {
    const manager = new StudyGroupManager();
    addGroup(manager);
    const agent = await signedIn(createApp({ manager }), 'Grace', '2');

    const response = await agent.get('/groups/1').expect(200);

    expect(response.text).toContain('COMP 4420: Exam review');
    expect(response.text).toContain('Ada (1)');
    expect(response.text).toContain('3 of 4');
  });

  test('a group that does not exist shows the not found page', async () => {
    const agent = await signedIn(createApp(), 'Ada', '1');

    await agent.get('/groups/42').expect(404);
    await agent.post('/groups/42/join').expect(404);
    await agent.post('/groups/42/leave').expect(404);
  });
});

describe('joining and leaving', () => {
  test('a student can join and then leave', async () => {
    const manager = new StudyGroupManager();
    const { group } = addGroup(manager);
    const agent = await signedIn(createApp({ manager }), 'Grace', '2');

    await agent.post('/groups/1/join').expect(302).expect('Location', '/groups/1');
    expect(group.isMember(grace)).toBe(true);
    const joined = await agent.get('/groups/1').expect(200);
    expect(joined.text).toContain('Grace (2)');

    await agent.post('/groups/1/leave').expect(302).expect('Location', '/groups/1');
    expect(group.isMember(grace)).toBe(false);
  });

  test('joining a full group is refused with the reason', async () => {
    const manager = new StudyGroupManager();
    const { group } = addGroup(manager, { capacity: 2 });
    group.addMember(grace);
    const agent = await signedIn(createApp({ manager }), 'Linus', '3');

    const response = await agent.post('/groups/1/join').expect(409);

    expect(response.text).toContain('group is full');
    expect(group.members).toHaveLength(2);
  });

  test('the organizer cannot leave their own group', async () => {
    const manager = new StudyGroupManager();
    addGroup(manager);
    const agent = await signedIn(createApp({ manager }), 'Ada', '1');

    const response = await agent.post('/groups/1/leave').expect(409);

    expect(response.text).toContain('the organizer cannot leave their own group');
  });
});
