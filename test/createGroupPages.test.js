'use strict';

const createApp = require('../src/app');
const StudyGroupManager = require('../src/model/studyGroupManager');
const { signedIn, validGroupForm } = require('./helpers');

describe('the create group page', () => {
  test('shows the form', async () => {
    const agent = await signedIn(createApp(), 'Ada', '1');

    const response = await agent.get('/groups/new').expect(200);

    expect(response.text).toContain('Course code');
  });

  test('a valid group is stored and opens on its own page', async () => {
    const manager = new StudyGroupManager();
    const agent = await signedIn(createApp({ manager }), 'Ada', '1');

    await agent.post('/groups').type('form').send(validGroupForm).expect(302).expect('Location', '/groups/1');

    const response = await agent.get('/groups').expect(200);
    expect(response.text).toContain('COMP 4420');
    expect(response.text).toContain('Exam review');
    expect(manager.findById(1).organizer.name).toBe('Ada');
  });

  test('an invalid group is rejected, explained, and not stored', async () => {
    const manager = new StudyGroupManager();
    const agent = await signedIn(createApp({ manager }), 'Ada', '1');

    const response = await agent
      .post('/groups').type('form').send({ ...validGroupForm, capacity: '99' }).expect(400);

    expect(response.text).toContain('capacity must be between 2 and 50');
    expect(response.text).toContain('value="Exam review"');
    expect(manager.search('')).toEqual([]);
  });
});
