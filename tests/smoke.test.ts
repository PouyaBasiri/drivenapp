import request from 'supertest';
import app from '../src/app';

describe('Smoke Test — Phase 0', () => {
  it('should return 200 on GET / (AC1, AC4)', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('AI Skill Market');
  });

  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/nonexistent');
    expect(res.status).toBe(404);
  });
});