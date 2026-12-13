# Implementation Plan — Phase 1: Auth & User Roles

**Based on:** `features/phase-1-auth-roles-2026-12-13/specification.md`
**Status:** In Progress
**Assigned To:** —
**Target Completion:** Week 2

---

## Tasks

### 1. Passport Local Strategy (R1, R2)

Already implemented in `src/config/passport.ts`:
- LocalStrategy with email/password authentication
- bcrypt password comparison
- Serialization/deserialization via Prisma

### 2. Auth Routes (R1, R2)

Already implemented in `src/routes/auth.routes.ts`:
- `GET /auth/login` — render login form
- `GET /auth/register` — render register form
- `POST /auth/login` — authenticate via Passport local
- `POST /auth/register` — create user + auto-login
- `POST /auth/logout` — destroy session

### 3. Google OAuth Stub (R3)

Already implemented in `src/config/passport.ts`:
- GoogleStrategy defined (requires credentials to activate)
- Routes: `GET /auth/google` and `GET /auth/google/callback`

Update the Google OAuth stub to return 501 when credentials are missing.

### 4. RBAC Middleware (R4)

Already implemented in `src/middleware/auth.ts`:
- `requireAuth()` — 401 for unauthenticated
- `requireAdmin()` — 403 for non-admin
- `requireRole(role)` — 403 for wrong role
- `setUserInLocals()` — pass user to EJS views

### 5. Seed Script (R5)

Create `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 12);
  const adminHashed = await bcrypt.hash('admin123', 12);

  await prisma.user.upsert({
    where: { email: 'user@test.com' },
    update: {},
    create: {
      email: 'user@test.com',
      name: 'Test User',
      password: hashedPassword,
      role: 'USER',
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      email: 'admin@test.com',
      name: 'Admin User',
      password: adminHashed,
      role: 'ADMIN',
    },
  });

  console.log('✅ Seed data created');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

### 6. Auth Tests (R6)

Create `tests/auth.test.ts` with comprehensive auth flow tests.

---

## Dependencies Between Tasks

```
Phase 0 (complete) ──▶ {1, 2, 3, 4} ──▶ 5 ──▶ 6
```

**Order:** 1 → 2 → 3 → 4 → 5 → 6