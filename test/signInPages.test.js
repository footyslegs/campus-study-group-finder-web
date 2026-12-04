'use strict';

const request = require('supertest');
const createApp = require('../src/app');
const { signedIn } = require('./helpers');

describe('pages that do not need a student', () => {
  test('the health check answers ok', async () => {
    const response = await request(createApp()).get('/health').expect(200);

    expect(response.body).toEqual({ status: 'ok' });
  });

  test('the home page sends a visitor to sign in', async () => {
    await request(createApp()).get('/').expect(302).expect('Location', '/sign-in');
  });

  test('the sign in page shows the form', async () => {
    const response = await request(createApp()).get('/sign-in').expect(200);

    expect(response.text).toContain('Student ID');
  });

  test('any other address sends a visitor to sign in', async () => {
    await request(createApp()).get('/groups').expect(302).expect('Location', '/sign-in');
    await request(createApp()).get('/nothing-here').expect(302).expect('Location', '/sign-in');
  });
});

describe('signing in and out', () => {
  test('a blank name is rejected with a message and the typed ID is kept', async () => {
    const response = await request(createApp())
      .post('/sign-in').type('form').send({ name: ' ', studentId: '917' }).expect(400);

    expect(response.text).toContain('name must not be blank');
    expect(response.text).toContain('value="917"');
  });

  test('a signed in student is sent on to the group list', async () => {
    const agent = await signedIn(createApp(), 'Ada', '1');

    await agent.get('/').expect(302).expect('Location', '/groups');
  });

  test('a signed in student sees their name on the not found page', async () => {
    const agent = await signedIn(createApp(), 'Ada', '1');

    const response = await agent.get('/nothing-here').expect(404);

    expect(response.text).toContain('Page not found');
    expect(response.text).toContain('Signed in as Ada (1)');
  });

  test('signing out sends the student back to sign in', async () => {
    const agent = await signedIn(createApp(), 'Ada', '1');

    await agent.post('/sign-out').expect(302).expect('Location', '/sign-in');
    await agent.get('/').expect(302).expect('Location', '/sign-in');
  });
});
