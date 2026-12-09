import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

describe('HTTP foundation', () => {
  it('serves the root health response', async () => {
    const response = await request(app).get('/');
    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
  });

  it('serves the health endpoint', async () => {
    const response = await request(app).get('/api/health');
    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
  });

  it('returns 404 for an unknown route', async () => {
    const response = await request(app).get('/not-a-route');
    assert.equal(response.status, 404);
  });
});
