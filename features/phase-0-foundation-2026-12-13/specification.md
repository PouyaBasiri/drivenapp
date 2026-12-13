# Specification — Phase 0: Project Foundation

**Feature ID:** `phase-0-foundation-2026-12-13`
**Status:** Draft
**Author:** AI Skill Market Team
**Created:** 2026-12-13

---

## Overview

Scaffold the entire AI Skill Market project with all development tooling wired up and a working "hello world" page to prove the pipeline works end-to-end.

---

## Requirements

### R1 — Project Initialization
- The project MUST use **Express.js** with **TypeScript** (strict mode) and **pnpm** as the package manager.
- The project MUST have a working `package.json` with all dependencies declared.

### R2 — Template Engine
- **EJS** MUST be configured as the view engine.
- A **layout system** MUST exist using EJS partials (`partials/header.ejs`, `partials/footer.ejs`).
- A layout file `views/layouts/main.ejs` MUST wrap all pages.

### R3 — Styling Pipeline
- **Tailwind CSS v4** MUST be integrated via a PostCSS build step.
- Running `pnpm build:css` MUST output `public/styles.css`.
- The layout MUST reference the compiled CSS file.

### R4 — Code Quality Tooling
- **ESLint** (with `@typescript-eslint`) MUST lint all `.ts` files.
- **Prettier** MUST format all `.ts`, `.json`, and `.ejs` files.
- **Husky** MUST install a pre-commit hook.
- **lint-staged** MUST run ESLint and Prettier on staged files.

### R5 — Database & ORM
- **Prisma** MUST be installed and configured for **PostgreSQL**.
- A **User model** MUST exist in `prisma/schema.prisma` with at least: `id`, `email`, `password`, `role` (enum: `USER | ADMIN`).
- `prisma generate` MUST produce the Prisma Client.

### R6 — Authentication Skeleton
- **express-session** MUST be configured with a Redis store (via `connect-redis`).
- **Passport.js** MUST be set up with a **local strategy** (credentials) and **Google OAuth** strategy stubs.
- Session and auth middleware MUST be applied to the Express app.

### R7 — Spec Directory
- A `specs/` directory MUST exist at the project root.
- Subdirectories: `01-landing-page/`, `02-skill-list/`, `03-skill-single/`, `04-auth/`, `05-user-panel/`, `06-admin-panel/`, `data-models/`.
- Each subdirectory MUST contain an empty `README.md` placeholder.

### R8 — Landing Page Spec (Template)
- A `specs/01-landing-page/specification.md` MUST be written as the first spec template.
- It MUST follow the same structure as THIS file (Overview → Requirements → Acceptance Criteria).

### R9 — Testing Setup
- **Vitest** MUST be configured as the test runner.
- **Supertest** MUST be installed for API route testing.
- A passing smoke test MUST exist at `tests/smoke.test.ts`.

### R10 — CI Pipeline
- A **GitHub Actions** workflow (`.github/workflows/ci.yml`) MUST run on every push:
  1. `pnpm install`
  2. `pnpm lint`
  3. `pnpm type-check`
  4. `pnpm test`
  5. `pnpm build:css`

### R11 — Docker Development Environment
- A `docker-compose.yml` MUST define:
  - `app` service (Node.js container with hot-reload via `tsx watch`).
  - `db` service (PostgreSQL 16).
  - `redis` service (Redis for session store).
- A `Dockerfile` MUST be present for production builds.

---

## Acceptance Criteria

| ID | Criterion | How to Verify |
|----|-----------|---------------|
| AC1 | `pnpm dev` starts the Express server on port 3000 | Visit `http://localhost:3000` → see "Hello World" rendered via EJS |
| AC2 | `pnpm build:css` produces `public/styles.css` | File exists and contains Tailwind utility classes |
| AC3 | `pnpm lint` passes with zero errors | CI step passes |
| AC4 | `pnpm test` passes (smoke test) | CI step passes |
| AC5 | Prisma migration runs successfully | `pnpm prisma migrate dev` creates the User table in PostgreSQL |
| AC6 | `docker-compose up` starts all three services | `docker ps` shows `app`, `db`, `redis` running |
| AC7 | Auth middleware returns 401 on protected route without session | Supertest test passes |
| AC8 | Spec directory structure matches R7 | `ls specs/` shows all subdirectories |