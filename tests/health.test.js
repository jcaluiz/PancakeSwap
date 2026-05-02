const request = require('supertest');
const app = require('../src/app');

describe('GET /api/health', () => {
  it('should return 200 with all required fields when DB is not configured', async () => {
    delete process.env.DATABASE_URL;

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      status: 'ok',
      service: 'realfraction-mvp',
    });

    // Required fields present
    expect(typeof res.body.uptime).toBe('number');
    expect(typeof res.body.timestamp).toBe('string');

    // Timestamp is a valid ISO 8601 date
    expect(new Date(res.body.timestamp).toISOString()).toBe(res.body.timestamp);

    // Uptime is a non-negative integer
    expect(res.body.uptime).toBeGreaterThanOrEqual(0);
    expect(Number.isInteger(res.body.uptime)).toBe(true);
  });

  it('should include bonus fields: responseTime and database', async () => {
    const res = await request(app).get('/api/health');

    expect(res.body).toHaveProperty('responseTime');
    expect(res.body).toHaveProperty('database');

    // responseTime format: "0.12ms"
    expect(res.body.responseTime).toMatch(/^\d+\.\d+ms$/);
  });

  it('should return 503 and status "degraded" when database is down', async () => {
    // Force the healthService to simulate a DB failure
    const healthService = require('../src/services/healthService');
    const spy = jest
      .spyOn(healthService, 'checkDatabase')
      .mockResolvedValueOnce({ status: 'down' });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body.status).toBe('degraded');
    expect(res.body.database).toBe('down');

    spy.mockRestore();
  });

  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/api/unknown');
    expect(res.status).toBe(404);
  });
});
