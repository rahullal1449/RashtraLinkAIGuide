import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { ENV } from '../src/config/env.js';

describe('RashtraLink AI Guide — Backend API Test Suite', () => {
  let userToken = '';
  let adminToken = '';

  // 1. Health check
  it('GET /api/health should return operational status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('operational');
    expect(res.body.data.service).toBe('RashtraLink AI Guide API');
  });

  // 2. States Directory (All 36 States/UTs)
  it('GET /api/states should return all 36 States and Union Territories', async () => {
    const res = await request(app).get('/api/states');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBe(36);
  });

  it('GET /api/states?type=union_territory should filter only Union Territories', async () => {
    const res = await request(app).get('/api/states?type=union_territory');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(8);
    res.body.data.forEach((ut) => {
      expect(ut.type).toBe('union_territory');
    });
  });

  it('GET /api/states/rajasthan should return rich state profile with linked content', async () => {
    const res = await request(app).get('/api/states/rajasthan');
    expect(res.status).toBe(200);
    expect(res.body.data.state.name).toBe('Rajasthan');
    expect(res.body.data.state.capital).toBe('Jaipur');
    expect(res.body.data.destinations).toBeDefined();
    expect(res.body.data.festivals).toBeDefined();
    expect(res.body.data.personalities).toBeDefined();
  });

  it('GET /api/states/compare should compare 2 selected states', async () => {
    const res = await request(app).get('/api/states/compare?slugs=rajasthan,kerala');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(2);
    expect(res.body.data.map((s) => s.slug)).toEqual(expect.arrayContaining(['rajasthan', 'kerala']));
  });

  // 3. User Authentication
  it('POST /api/auth/register should create a new user account and return JWT', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Arjun Sharma',
        email: 'arjun@example.com',
        password: 'Password123!',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe('arjun@example.com');
    userToken = res.body.data.token;
  });

  it('POST /api/auth/login should authenticate the registered user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'arjun@example.com',
        password: 'Password123!',
      });

    expect(res.status).toBe(200);
    expect(res.body.data.token).toBeDefined();
  });

  it('POST /api/auth/login should authenticate the bootstrapped Admin', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: ENV.ADMIN_EMAIL,
        password: ENV.ADMIN_PASSWORD,
      });

    expect(res.status).toBe(200);
    expect(res.body.data.user.role).toBe('admin');
    adminToken = res.body.data.token;
  });

  it('GET /api/auth/me should return current user profile with stats', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Arjun Sharma');
    expect(res.body.data.stats).toBeDefined();
  });

  // 4. Quizzes & Server-side Grading
  it('GET /api/quizzes should list available learning quizzes', async () => {
    const res = await request(app).get('/api/quizzes');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('GET /api/quizzes/:id should NOT expose correct answer indices to client', async () => {
    const quizzesRes = await request(app).get('/api/quizzes');
    const firstQuiz = quizzesRes.body.data[0];

    const res = await request(app).get(`/api/quizzes/${firstQuiz._id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.questions.length).toBeGreaterThan(0);

    // SECURITY CHECK:
    res.body.data.questions.forEach((q) => {
      expect(q.correctOptionIndex).toBeUndefined();
      expect(q.explanation).toBeUndefined();
    });
  });

  it('POST /api/quizzes/:id/submit should evaluate score accurately on the server', async () => {
    const quizzesRes = await request(app).get('/api/quizzes');
    const gkQuiz = quizzesRes.body.data.find((q) => q.slug === 'india-gk-master-quiz');

    const res = await request(app)
      .post(`/api/quizzes/${gkQuiz._id}/submit`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        answers: [], // submitting empty answers to check scoring logic
        timeSpentSeconds: 45,
      });

    expect(res.status).toBe(200);
    expect(res.body.data.totalQuestions).toBe(5);
    expect(res.body.data.score).toBe(0); // empty answers -> 0
    expect(res.body.data.review.length).toBe(5);
  });

  // 5. Bookmarks Persistence
  it('POST /api/bookmarks should save a bookmark for authenticated user', async () => {
    const res = await request(app)
      .post('/api/bookmarks')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        itemType: 'state',
        itemId: 'rajasthan',
        title: 'Rajasthan',
        slug: 'rajasthan',
        subtitle: 'Land of Kings',
      });

    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe('Rajasthan');
  });

  it('GET /api/bookmarks should retrieve user saved bookmarks', async () => {
    const res = await request(app)
      .get('/api/bookmarks')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].slug).toBe('rajasthan');
  });

  // 6. AI India Guide (RAG & Grounded Chat)
  it('POST /api/ai/chat should return a grounded response with source citations', async () => {
    const res = await request(app)
      .post('/api/ai/chat')
      .send({
        message: 'Tell me about the history and culture of Rajasthan',
      });

    expect(res.status).toBe(200);
    expect(res.body.data.message).toBeDefined();
    expect(res.body.data.sources).toBeDefined();
    expect(res.body.data.provider).toBeDefined();
  });

  // 7. Security: Role-Based Access Control on Admin Endpoints
  it('GET /api/admin/dashboard should be FORBIDDEN for regular user', async () => {
    const res = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });

  it('GET /api/admin/dashboard should SUCCEED for authenticated admin', async () => {
    const res = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.coverage.statesCount).toBe(28);
    expect(res.body.data.coverage.utsCount).toBe(8);
    expect(res.body.data.coverage.totalTerritories).toBe(36);
    expect(res.body.data.coverage.isCompleteTerritoryCoverage).toBe(true);
  });
});
