# Specification — Auth System

**Feature ID:** `auth-system`
**Status:** Draft
**Author:** AI Skill Market Team
**Created:** 2026-12-13

---

## Overview

The authentication system manages user identity, session persistence, and role-based access control across the platform.

---

## Requirements

### R1 — Authentication Methods
- MUST support email/password authentication via Passport local strategy.
- MUST support Google OAuth (when configured).
- Passwords MUST be hashed with bcrypt (minimum 12 salt rounds).

### R2 — Session Management
- Sessions MUST be stored in Redis via `connect-redis`.
- Session TTL MUST be 24 hours.
- Session cookie MUST be HTTP-only.
- Session cookie MUST be secure in production.

### R3 — Registration Flow
- Users register with name, email, and password.
- New users default to `USER` role.
- Registration MUST check for duplicate emails.
- Successful registration auto-logs in the user.

### R4 — Role-Based Access Control
- Two roles: `USER` and `ADMIN`.
- Middleware functions:
  - `requireAuth()` — 401 for unauthenticated
  - `requireAdmin()` — 403 for non-ADMIN
  - `requireRole(role)` — 403 for wrong role

### R5 — Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /auth/login | No | Render login form |
| GET | /auth/register | No | Render register form |
| POST | /auth/login | No | Authenticate user |
| POST | /auth/register | No | Create user |
| POST | /auth/logout | Yes | Destroy session |
| GET | /auth/google | No | Google OAuth initiation |
| GET | /auth/google/callback | No | Google OAuth callback |

---

## Acceptance Criteria

| ID | Criterion | How to Verify |
|----|-----------|---------------|
| AC1 | User can register and auto-login | POST /auth/register → 302 /dashboard |
| AC2 | User can login with correct credentials | POST /auth/login → 302 /dashboard |
| AC3 | User can logout | POST /auth/logout → 302 / |
| AC4 | Protected routes block unauthenticated | GET /dashboard without session → 401 |
| AC5 | Admin routes block non-admin | GET /admin as USER → 403 |
| AC6 | Google OAuth route returns 501 when unconfigured | GET /auth/google → 501 |