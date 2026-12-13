# Validation — Phase 1: Auth & User Roles

**Feature ID:** `phase-1-auth-roles-2026-12-13`
**Based on:** `specification.md` (requirements R1–R6 and acceptance criteria AC1–AC8)

---

## Automated Tests

### Auth Flow Test (AC1, AC2, AC3, AC4)
**File:** `tests/auth.test.ts`
```typescript
import request from 'supertest';
import app from '../src/app';

describe('Auth — Phase 1', () => {
  describe('Registration (AC1)', () => {
    it('should register a new user and redirect to dashboard', async () => {
      const res = await request(app)
        .post('/auth/register')
        .send({ email: 'newuser@test.com', password: 'password123', name: 'New User' });
      expect(res.status).toBe(302);
      expect(res.headers.location).toBe('/dashboard');
    });
  });

  describe('Login (AC2)', () => {
    it('should login with correct credentials', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({ email: 'user@test.com', password: 'password123' });
      expect(res.status).toBe(302);
    });

    it('should reject incorrect credentials', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({ email: 'user@test.com', password: 'wrongpassword' });
      expect(res.status).toBe(302);
      expect(res.headers.location).toBe('/auth/login');
    });
  });

  describe('Protected Routes (AC4)', () => {
    it('should return 401 for /dashboard without session', async () => {
      const res = await request(app).get('/dashboard');
      expect(res.status).toBe(401);
    });
  });
});
```

### RBAC Test (AC5)
**File:** `tests/rbac.test.ts`
```typescript
import request from 'supertest';
import app from '../src/app';

describe('RBAC — Phase 1', () => {
  it('should return 403 for non-admin on admin route (AC5)', async () => {
    // First login as regular user
    const agent = request.agent(app);
    await agent
      .post('/auth/login')
      .send({ email: 'user@test.com', password: 'password123' });
    
    // Try accessing admin route
    const res = await agent.get('/admin');
    expect(res.status).toBe(403);
  });
});
```

---

## Manual Validation Checklist

- [ ] **AC1** — Register a new user → redirected to dashboard
- [ ] **AC2** — Login with test user → session cookie set, dashboard accessible
- [ ] **AC3** — Logout → redirected to home, dashboard no longer accessible
- [ ] **AC4** — Visit `/dashboard` without logging in → 401 page
- [ ] **AC5** — Login as USER, visit `/admin` → 403 page
- [ ] **AC6** — Visit `/auth/google` → 501 if not configured
- [ ] **AC7** — Run `pnpm exec tsx prisma/seed.ts` → users in database
- [ ] **AC8** — Run `pnpm test` → all tests pass

---

## Validation Summary Log

| AC ID | Criterion | Status | Date | Tester |
|-------|-----------|--------|------|--------|
| AC1   | Register creates user | ⬜ Pending | — | — |
| AC2   | Login creates session | ⬜ Pending | — | — |
| AC3   | Logout destroys session | ⬜ Pending | — | — |
| AC4   | Protected route 401 | ⬜ Pending | — | — |
| AC5   | Admin route 403 for USER | ⬜ Pending | — | — |
| AC6   | Google OAuth route | ⬜ Pending | — | — |
| AC7   | Seed data exists | ⬜ Pending | — | — |
| AC8   | Tests pass | ⬜ Pending | — | — |

**Gate:** All 8 acceptance criteria MUST be ✅ before Phase 1 is considered complete.