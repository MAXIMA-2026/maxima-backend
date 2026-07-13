import request from 'supertest';
import app from '../src/app.js';
import { sequelize } from '../src/models/index.js';

describe('Health endpoints', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reports that the process is alive without checking the database', async () => {
    const authenticate = vi.spyOn(sequelize, 'authenticate');

    const response = await request(app).get('/health/live');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
    expect(authenticate).not.toHaveBeenCalled();
  });

  it('reports readiness when the database is reachable', async () => {
    vi.spyOn(sequelize, 'authenticate').mockResolvedValue();

    const response = await request(app).get('/health/ready');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ready' });
  });

  it('reports not ready without exposing the database error', async () => {
    vi.spyOn(sequelize, 'authenticate').mockRejectedValue(
      new Error('secret database hostname and password'),
    );

    const response = await request(app).get('/health/ready');

    expect(response.status).toBe(503);
    expect(response.body).toEqual({ status: 'not_ready' });
    expect(JSON.stringify(response.body)).not.toContain('secret');
  });
});
