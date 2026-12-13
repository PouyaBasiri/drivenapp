# Roadmap — AI Skill Market

## Development Rhythm

Each phase follows the **Spec-Driven Delivery Cycle**:

```
┌──────────┐    ┌──────────┐    ┌───────────┐    ┌──────────┐    ┌──────────┐
│  SPEC    │───▶│  REVIEW  │───▶│ GENERATE  │───▶│ IMPLEMENT│───▶│ VERIFY   │
│ (author) │    │(approve) │    │(contracts)│    │  (code)  │    │  (tests) │
└──────────┘    └──────────┘    └───────────┘    └──────────┘    └──────────┘
                                                                    │
                                                            ┌───────▼───────┐
                                                            │    SHIP       │
                                                            │  (deploy)     │
                                                            └───────────────┘
```

---

## Phase 0 — Project Foundation *(Week 1)*

**Goal:** Scaffold the project with all tooling wired up and a working "hello world" page.

- [ ] Initialize **Express.js** project with `pnpm` and TypeScript.
- [ ] Configure **TypeScript** (strict mode).
- [ ] Set up **EJS** as the template engine with layout/partial system.
- [ ] Set up **Tailwind CSS v4** via PostCSS build step.
- [ ] Install and configure **ESLint**, **Prettier**, **Husky**, **lint-staged**.
- [ ] Set up **Prisma** with PostgreSQL connection and initial User model.
- [ ] Set up **express-session** + **Passport.js** with credentials + Google OAuth.
- [ ] Create the **spec directory structure**: `specs/` with subfolders per domain.
- [ ] Write the first spec — the **Landing Page spec** as a template for all future specs.
- [ ] Set up **Vitest** + **Supertest** + **Testing Library**.
- [ ] Set up **GitHub Actions** CI: lint → type-check → test → build.
- [ ] **Dockerize** the dev environment (app + PostgreSQL + Redis).

> ✅ **Milestone:** `git push` produces a green build; landing page spec exists.

---

## Phase 1 — Auth & User Roles *(Week 2)*

**Goal:** Users can sign up, sign in, and have a role (USER / ADMIN). Role-based middleware protects routes.

- [ ] **Spec:** Auth system spec (sign-up, sign-in, sign-out, session, role model).
- [ ] Implement **Passport.js** with credentials strategy (local).
- [ ] Add **Passport Google OAuth** strategy.
- [ ] Create **Role-Based Access Control (RBAC)**:
  - `USER` role — can access dashboard and manage own skills.
  - `ADMIN` role — can access admin panel and manage everything.
- [ ] Build **Auth middleware** — redirect unauthenticated users; block non-admin routes.
- [ ] Build **spec-verified tests** for auth flows.
- [ ] Seed database with test users (one USER, one ADMIN).

> ✅ **Milestone:** Login, sign-up, and role-protected routes work end-to-end.

---

## Phase 2 — Skill Model & API *(Week 3)*

**Goal:** The core data model and CRUD API for skills are defined as specs and implemented.

- [ ] **Spec:** Skill entity spec — fields, validations, relationships (User has many Skills).
- [ ] **Prisma schema:** Skill model with all fields and relations.
- [ ] **OpenAPI spec:** All skill-related endpoints.
- [ ] **Express Routes:**
  - `GET /api/skills` — list skills (public, with pagination, filtering, search).
  - `GET /api/skills/:id` — single skill detail.
  - `POST /api/skills` — create skill (authenticated USER only).
  - `PUT /api/skills/:id` — update own skill.
  - `DELETE /api/skills/:id` — delete own skill.
- [ ] **Zod validation** on all API inputs.
- [ ] **Unit + integration tests** for every endpoint.

> ✅ **Milestone:** Skill CRUD works via API; specs and implementation are in sync.

---

## Phase 3 — Landing Page *(Week 4)*

**Goal:** A polished, public landing page that showcases featured skills and drives conversions.

- [ ] **Spec:** Landing page spec — hero section, featured skills grid, CTA, footer.
- [ ] Build **Hero Section** — headline, subtitle, CTA button, optional background graphic.
- [ ] Build **Featured Skills Section** — fetches top/promoted skills from API, 3–6 cards.
- [ ] Build **How It Works** section — 3-step explainer.
- [ ] Build **Footer** — links, social, copyright.
- [ ] Make it **responsive** (mobile-first).
- [ ] **Spec-verified Playwright tests** — landing page loads and displays correctly.

> ✅ **Milestone:** Landing page is live and matches the spec.

---

## Phase 4 — Skill List Page *(Week 5)*

**Goal:** Users can browse, search, and filter all available skills.

- [ ] **Spec:** Skill list page spec — layout, filters, search, pagination, loading/empty/error states.
- [ ] Build **Search Bar** — debounced full-text search.
- [ ] Build **Filter Sidebar** — category, price range, rating, sort order.
- [ ] Build **Skill Card Grid** — reusable cards showing thumbnail, title, author, price, rating.
- [ ] Build **Pagination** (or infinite scroll).
- [ ] Handle **empty state** (no results), **error state** (API failure), **loading state** (skeleton).
- [ ] **Spec-verified Playwright tests** — search, filter, paginate.

> ✅ **Milestone:** Browsing skills works with full search and filter UX.

---

## Phase 5 — Skill Single Page *(Week 6)*

**Goal:** A rich detail page for any skill with preview, description, pricing, and purchase/install CTA.

- [ ] **Spec:** Skill single page spec — layout, tabs, related skills, purchase flow.
- [ ] Build **Skill Header** — title, author avatar, rating, price badge.
- [ ] Build **Preview Media** — image carousel or embedded demo.
- [ ] Build **Description / Details** — markdown-rendered full description.
- [ ] Build **Info Sidebar** — category, tags, last updated, version, sales count.
- [ ] Build **Reviews / Ratings Section** — list user reviews; "Write a Review" for buyers.
- [ ] Build **CTA** — "Buy Now", "Install", "Add to Cart" (configurable per skill type).
- [ ] **Related Skills** section at the bottom.
- [ ] **Spec-verified tests** — all sections render correctly.

> ✅ **Milestone:** A complete skill detail page with all sections.

---

## Phase 6 — User Panel (Dashboard) *(Week 7–8)*

**Goal:** Authenticated users can manage their profile and their skills (CRUD).

- [ ] **Spec:** User dashboard spec — layout, sidebar navigation, all CRUD screens.
- [ ] Build **Dashboard Layout** — sidebar (My Skills, Profile, Settings) + main content area.
- [ ] Build **My Skills List** — table of user's own skills with status (draft/published/rejected).
- [ ] Build **Create Skill Form** — multi-step form with validation, image upload, preview.
- [ ] Build **Edit Skill Form** — pre-populated form to update existing skill.
- [ ] Build **Delete Skill** — confirmation dialog.
- [ ] Build **Profile Settings** — avatar, bio, contact info.
- [ ] Handle **loading**, **empty** (no skills yet), **error** states everywhere.
- [ ] **Spec-verified tests** — full CRUD flow from user perspective.

> ✅ **Milestone:** Users can create, edit, delete, and publish their own skills.

---

## Phase 7 — Admin Panel *(Week 9–10)*

**Goal:** Administrators have full control over users and all skills on the platform.

- [ ] **Spec:** Admin panel spec — layout, user management, global skill management, analytics.
- [ ] Build **Admin Layout** — protected route, admin-specific sidebar.
- [ ] Build **User Management Table** — server-rendered EJS table with sorting and pagination.
  - Columns: name, email, role, status, join date, skills count.
  - Actions: promote to admin, ban/unban, delete user, edit user details.
- [ ] Build **Global Skill Management Table** — server-rendered EJS table with search/sort.
  - Columns: title, author, status, price, sales, created date.
  - Actions: approve, reject, feature, edit (as admin), delete.
- [ ] Build **Skill Review Queue** — filter skills by "pending approval" status.
- [ ] Build **Basic Analytics Dashboard** — total users, total skills, monthly sales (Chart.js).
- [ ] **Role enforcement** — all admin routes protected by middleware + API-level RBAC.
- [ ] **Spec-verified E2E tests** — admin can manage users and skills.

> ✅ **Milestone:** Full admin panel operational; platform is self-serve for moderation.

---

## Phase 8 — Polish & Launch *(Week 11–12)*

**Goal:** Hardening, performance, SEO, and production launch.

- [ ] **SEO** — meta tags, Open Graph images, sitemap, RSS for latest skills.
- [ ] **Performance** — Lighthouse audit (target: 90+ on all metrics).
- [ ] **Accessibility** — a11y audit (keyboard navigation, screen reader support).
- [ ] **Error Monitoring** — integrate Sentry.
- [ ] **Rate Limiting** — protect API routes.
- [ ] **Security audit** — CSRF, XSS, SQL injection protections (mostly handled by helmet + Prisma, but verify).
- [ ] **Load testing** — simulate traffic to skill list and single page.
- [ ] **Documentation** — README, contribution guide, API docs published.
- [ ] **Launch checklist** — domain, SSL, CI/CD production branch, monitoring.

> ✅ **Milestone:** Platform is live and production-ready.

---

## Phase 9 — Post-Launch (Ongoing)

- [ ] Payment integration (**Stripe**) — skill purchases.
- [ ] Review & rating system improvements.
- [ ] AI-powered skill recommendations.
- [ ] Skill versioning & update notifications.
- [ ] Community features — forums, creator profiles.
- [ ] Mobile app (React Native?).

---

## Key Milestones Summary

| # | Milestone | Week |
|---|-----------|------|
| 0 | Tooling + spec scaffold | 1 |
| 1 | Auth & role-based access | 2 |
| 2 | Skill API (spec-driven) | 3 |
| 3 | Landing page | 4 |
| 4 | Skill list with search/filter | 5 |
| 5 | Skill single page | 6 |
| 6 | User dashboard (CRUD skills) | 7–8 |
| 7 | Admin panel (manage all) | 9–10 |
| 8 | Polish & launch | 11–12 |