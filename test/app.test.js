import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../src/app.js';

describe('Phase 1 HTTP foundation', () => {
  it('serves the versioned API root', async () => {
    const response = await request(app).get('/api/v1');
    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(response.body.data.status, 'available');
  });

  it('reports database readiness through health check', async () => {
    const response = await request(app).get('/health');
    assert.ok([200, 503].includes(response.status));
    assert.equal(response.body.data.database, 'disconnected');
  });

  it('returns a consistent 404 response', async () => {
    const response = await request(app).get('/not-a-route');
    assert.equal(response.status, 404);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, 'Route not found');
  });
});
