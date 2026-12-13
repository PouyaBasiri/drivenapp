# Specification — Phase 1: Auth & User Roles

**Feature ID:** `phase-1-auth-roles-2026-12-13`
**Status:** Draft
**Author:** AI Skill Market Team
**Created:** 2026-12-13

---

## Overview

Users can sign up, sign in, and have a role (USER / ADMIN). Role-based middleware protects routes, ensuring authenticated users can access their dashboard and administrators can access the admin panel.

---

## Requirements

### R1 — User Registration
- Users MUST be able to register with name, email, and password.
- Passwords MUST be hashed with bcrypt (12 rounds).
- Email MUST be unique.
- New users MUST default to `USER` role.
- Successful registration MUST auto-login the user.

### R2 — User Login / Logout
- Users MUST be able to sign in with email and password.
- Users MUST be able to sign out.
- Session MUST persist across requests via Redis.

### R3 — Google OAuth (Stub)
- A `/auth/google` route MUST initiate Google OAuth flow.
- A `/auth/google/callback` route MUST handle the OAuth callback.
- If Google credentials are not configured, the route MUST gracefully return a 501.

### R4 — Role-Based Access Control
- Two roles: `USER` and `ADMIN`.
- Middleware `requireAuth()` MUST redirect unauthenticated users with 401.
- Middleware `requireAdmin()` MUST return 403 for non-ADMIN users.
- Middleware `requireRole(role)` MUST return 403 for users without the specified role.

### R5 — Seed Data
- A seed script MUST create two test users:
  - One `USER` (email: `user@test.com`, password: `password123`)
  - One `ADMIN` (email: `admin@test.com`, password: `admin123`)

### R6 — Spec-Verified Tests
- Tests MUST verify registration creates a user and auto-logs in.
- Tests MUST verify login with correct credentials succeeds.
- Tests MUST verify login with incorrect credentials fails.
- Tests MUST verify protected routes return 401 without session.
- Tests MUST verify admin routes return 403 for non-admin users.

---

## Acceptance Criteria

| ID | Criterion | How to Verify |
|----|-----------|---------------|
| AC1 | Register → user created and logged in | Supertest: POST /auth/register → 302 redirect to /dashboard |
| AC2 | Login → session created | Supertest: POST /auth/login → session cookie set |
| AC3 | Logout → session destroyed | Supertest: POST /auth/logout → redirect to / |
| AC4 | Protected route → 401 without session | Supertest: GET /dashboard → 401 |
| AC5 | Admin route → 403 for USER role | Supertest: GET /admin → 403 |
| AC6 | Google OAuth route exists | Supertest: GET /auth/google → 501 or 302 |
| AC7 | Seed data creates test users | Run `pnpm exec tsx prisma/seed.ts` → users in database |
| AC8 | Tests pass | `pnpm test` → all auth tests green |