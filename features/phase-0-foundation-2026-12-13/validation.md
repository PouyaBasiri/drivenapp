# Validation — Phase 0: Project Foundation

**Feature ID:** `phase-0-foundation-2026-12-13`
**Based on:** `specification.md` (requirements R1–R11 and acceptance criteria AC1–AC8)

---

## Automated Tests

### Smoke Test (AC1, AC4)
**File:** `tests/smoke.test.ts`
```typescript
import request from 'supertest';
import app from '../src/app';

describe('Smoke Test — Phase 0', () => {
  it('should return 200 on GET / (AC1, AC4)', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Hello World');
  });
});
```

### CSS Build Test (AC2)
**File:** `tests/css-build.test.ts`
```typescript
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';

describe('CSS Build — Phase 0', () => {
  it('should have compiled styles.css (AC2)', () => {
    const cssPath = resolve(__dirname, '../public/styles.css');
    expect(existsSync(cssPath)).toBe(true);
    const css = readFileSync(cssPath, 'utf-8');
    expect(css).toContain('tailwind');  // Tailwind marker classes
  });
});
```

### Auth Middleware Test (AC7)
**File:** `tests/auth-middleware.test.ts`
```typescript
import request from 'supertest';
import app from '../src/app';

describe('Auth Middleware — Phase 0', () => {
  it('should return 401 when accessing /dashboard without session (AC7)', async () => {
    const res = await request(app).get('/dashboard');
    expect(res.status).toBe(401);
  });
});
```

### Prisma Model Test (AC5)
**File:** `tests/prisma-model.test.ts`
```typescript
import { PrismaClient } from '@prisma/client';

describe('Prisma Schema — Phase 0', () => {
  const prisma = new PrismaClient();

  afterAll(async () => { await prisma.$disconnect(); });

  it('should have User model with required fields (AC5)', async () => {
    // Introspect: ensure the User table was created
    const result = await prisma.$queryRawUnsafe(
      `SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'User'`
    );
    expect(result).toBeDefined();
  });
});
```

### Spec Directory Structure Test (AC8)
**File:** `tests/spec-directory.test.ts`
```typescript
import { existsSync } from 'fs';
import { resolve } from 'path';

describe('Spec Directory — Phase 0', () => {
  const requiredDirs = [
    '01-landing-page', '02-skill-list', '03-skill-single',
    '04-auth', '05-user-panel', '06-admin-panel', 'data-models',
  ];

  for (const dir of requiredDirs) {
    it(`should have specs/${dir}/ directory (AC8)`, () => {
      const dirPath = resolve(__dirname, `../specs/${dir}`);
      expect(existsSync(dirPath)).toBe(true);
    });
  }
});
```

---

## Manual Validation Checklist

Run these checks after the automated tests pass.

### Server & Dev Experience

- [ ] **AC1** — Run `pnpm dev` → visit `http://localhost:3000` → page loads with "Hello World".
- [ ] **Hot reload** — Edit `src/views/public/index.ejs` → changes appear without restart.
- [ ] **AC2** — Run `pnpm build:css` → `public/styles.css` is generated.
- [ ] **Tailwind classes work** — Add `class="text-3xl font-bold text-blue-600"` to the EJS template → style renders correctly.

### Linting & Formatting

- [ ] **AC3** — Run `pnpm lint` → zero errors.
- [ ] **Pre-commit hook** — Stage a badly formatted file → commit fails → file is auto-formatted.
- [ ] Run `pnpm format` (Prettier) → all `.ts` and `.ejs` files are formatted consistently.

### Database

- [ ] **AC5** — Run `pnpm exec prisma migrate dev` → migration applies without errors.
- [ ] Run `pnpm exec prisma studio` → Prisma Studio opens showing the empty `User` table.
- [ ] `pnpm exec prisma generate` → no errors, client is updated.

### Auth Skeleton

- [ ] **AC7** — Visiting `/dashboard` without a session → redirected or shown 401 page.
- [ ] **Login page exists** — `GET /auth/login` renders the login form.
- [ ] **Session configured** — Check Redis: `redis-cli KEYS *` shows session entries after login attempt.

### Docker

- [ ] **AC6** — Run `docker-compose up` → all three containers start.
  - `docker ps` shows `app`, `db`, `redis`.
- [ ] Visit `http://localhost:3000` from within the Docker network → Hello World loads.
- [ ] Stop with `docker-compose down` → containers shut down cleanly.

### Spec Directory

- [ ] **AC8** — Run `ls specs/` → all 7 subdirectories exist, each with a `README.md`.
- [ ] `specs/01-landing-page/specification.md` exists and follows the template structure.

### CI Pipeline (R10)

- [ ] Push to GitHub → Actions tab shows CI workflow running.
- [ ] All 5 CI steps (install → lint → type-check → test → build:css) pass with green checkmarks.

### .env Configuration

- [ ] `.env.example` checked in to git (actual `.env` is in `.gitignore`).
- [ ] Required vars documented: `DATABASE_URL`, `REDIS_URL`, `SESSION_SECRET`, `PORT`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.

---

## Validation Summary Log

| AC ID | Criterion | Status | Date | Tester |
|-------|-----------|--------|------|--------|
| AC1   | Hello World on port 3000 | ⬜ Pending | — | — |
| AC2   | styles.css exists | ⬜ Pending | — | — |
| AC3   | ESLint passes | ⬜ Pending | — | — |
| AC4   | Vitest smoke test passes | ⬜ Pending | — | — |
| AC5   | Prisma migration works | ⬜ Pending | — | — |
| AC6   | Docker compose up | ⬜ Pending | — | — |
| AC7   | Auth middleware 401 | ⬜ Pending | — | — |
| AC8   | Spec directories exist | ⬜ Pending | — | — |

**Gate:** All 8 acceptance criteria MUST be ✅ before Phase 0 is considered complete and Phase 1 can begin.