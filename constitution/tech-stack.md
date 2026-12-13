# Tech Stack

## Architecture Overview

```
┌──────────────────────────────────────────────────────────┐
│                    Express.js Server                      │
│  ┌────────────────────────────────────────────────────┐  │
│  │              View Layer (EJS Templates)              │  │
│  │  Landing │ Skill List │ Skill Detail │ Dashboard    │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │            API Routes (RESTful JSON)                │  │
│  │  /api/auth │ /api/skills │ /api/users │ /api/admin  │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │         Middleware Pipeline                        │  │
│  │  Auth │ RBAC │ Validation │ Rate Limit │ Session   │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────┬───────────────────────────────┘
                           │
┌──────────────────────────┴───────────────────────────────┐
│                    PostgreSQL                              │
│           (via Prisma ORM + Migrations)                   │
└──────────────────────────────────────────────────────────┘
```

---

## 1. Core Backend

| Layer | Choice | Why |
|-------|--------|-----|
| **Runtime** | **Node.js 22 (LTS)** | Mature, stable, excellent for Express apps. |
| **Language** | **TypeScript** (strict mode) | End-to-end type safety; specs generate types, types enforce specs. |
| **Web Framework** | **Express.js** | Minimal, flexible, the de facto standard for Node.js REST APIs. |
| **Template Engine** | **EJS** | Simple, embeddable JavaScript in HTML; no heavy client-side framework needed. |
| **Package Manager** | **pnpm** | Fast, disk-efficient, strict dependency isolation. |

---

## 2. Frontend (Server-Side Rendered)

| Category | Choice | Rationale |
|----------|--------|-----------|
| **Styling** | **Tailwind CSS v4** (via PostCSS build step) | Utility-first CSS; compiled into static `public/styles.css`. |
| **UI Components** | Custom reusable EJS partials using Tailwind classes | Navbar, sidebar, cards, tables, modals — all as EJS includes/partials. |
| **Form Validation** | **Zod** (server-side) + browser-side validation | Shared schemas between server and client via embedded JSON in EJS. |
| **Icons** | **Heroicons** (inline SVG via Tailwind) | Lightweight, no JS dependency for icons. |
| **Charts** | **Chart.js** (CDN) | Admin analytics dashboard. |
| **Data Tables** | Custom EJS table partials with Tailwind styling + server-side pagination | No JavaScript table library needed; search/sort handled server-side. |

---

## 3. API Layer

| Category | Choice | Rationale |
|----------|--------|-----------|
| **API Style** | **RESTful JSON endpoints** | Backend serves both EJS pages and headless API for future use. |
| **API Documentation** | **Scalar** (hosted via Express, generated from OpenAPI spec) | Spec-first API documentation alongside your server. |
| **Validation** | **Zod** | Runtime input validation; shared schemas between EJS forms and API. |
| **Rate Limiting** | **express-rate-limit** + **express-slow-down** | Protect API and auth routes from abuse. |
| **File Upload** | **Multer** (local dev) + **Uploadthing** or **S3 SDK** (production) | Skill images and attachments. |

---

## 4. Database & Storage

| Category | Choice | Rationale |
|----------|--------|-----------|
| **Database** | **PostgreSQL 16** (via **Supabase** or **Neon**) | Reliable, relational, great ecosystem. |
| **ORM / Query** | **Prisma** | Schema-first — define the schema spec, Prisma generates types, migrations, and client. |
| **Migrations** | **Prisma Migrate** | Version-controlled database migrations. |
| **Caching** | **Upstash Redis** | Session store, rate limiting counters, query caching. |

---

## 5. Authentication & Authorization

| Category | Choice | Rationale |
|----------|--------|-----------|
| **Auth Strategy** | **Session-based** (express-session + connect-redis) | Traditional server-side auth fits EJS/SSR pattern naturally. |
| **Password Hashing** | **bcrypt** | Industry-standard password hashing. |
| **Session Store** | **Redis** (via `connect-redis`) | Persistent sessions across server restarts. |
| **OAuth** | **Passport.js** (Google, GitHub strategies) | Social login alongside email/password. |
| **Roles** | Custom RBAC — `USER` and `ADMIN` roles in the User model | Enforced via Express middleware on every protected route. |
| **CSRF Protection** | **csurf** (or manual double-submit cookie pattern) | Protect form submissions. |

---

## 6. Middleware Pipeline

```
Request
  │
  ├── Static Assets (express.static) → public/
  ├── Session (express-session)
  ├── CSRF Protection
  ├── Rate Limiter
  ├── View Helpers (res.locals — user, flash messages, CSRF token)
  │
  ├── Public Routes → Render EJS views
  ├── Auth Routes → Passport.js strategies
  ├── API Routes → Zod validation → Controller → Prisma → JSON response
  │     └── RBAC Middleware (requireRole('ADMIN'))
  │
  └── Error Handler → 404 / 500 EJS pages
```

---

## 7. Testing (Spec Verification)

| Category | Tool | Role |
|----------|------|------|
| **Unit & Integration** | **Vitest** | Test spec-defined behavior for utilities, controllers, middleware. |
| **API Testing** | **Supertest** + **Vitest** | Test Express route handlers against API specs. |
| **E2E** | **Playwright** | Full user flows — landing → browse → purchase → manage skill in a real browser. |
| **API Contract** | **Pact** (consumer-driven) | Frontend and backend contracts tested independently. |
| **Coverage** | **c8** | Track spec coverage thresholds. |

---

## 8. DevOps & Quality

| Category | Tool | Role |
|----------|------|------|
| **Version Control** | **Git** + **GitHub** | Feature branches named by spec ID. |
| **CI/CD** | **GitHub Actions** | Lint → Test → Build → Deploy on every PR. |
| **Linting** | **ESLint** (with `@typescript-eslint`) + **Prettier** | Enforce code style. |
| **Git Hooks** | **Husky** + **lint-staged** | Pre-commit lint and test. |
| **Containerization** | **Docker** + **docker-compose** | Consistent dev environment (Node + PostgreSQL + Redis). |
| **Hosting** | **Railway** or **DigitalOcean App Platform** or **AWS ECS** | Container-based deployment; simple scaling. |
| **Process Manager** | **PM2** | Production process management (clustering, restart on failure). |
| **Monitoring** | **Sentry** | Error tracking and performance monitoring. |

---

## 9. Spec-Driven Tooling

| Tool | Purpose |
|------|---------|
| **Markdown + JSON Schema** | Author human-readable specs with machine-validable data contracts. |
| **OpenAPI 3.1** | Define API endpoints as specs; generate Zod schemas and route validation. |
| **Mermaid.js** | Embed diagrams (ERDs, flowcharts) inside spec markdown files. |
| **Zod-to-JSON-Schema** | Bi-directional conversion between Zod and JSON Schema. |
| **Custom Spec Runner** | Watches `specs/` directory; re-generates types, test stubs, and docs on change. |

---

## 10. Project Directory Structure (Proposed)

```
├── specs/                    # All specification files
│   ├── 01-landing-page/
│   ├── 02-skill-list/
│   ├── 03-skill-single/
│   ├── 04-auth/
│   ├── 05-user-panel/
│   ├── 06-admin-panel/
│   └── data-models/
├── src/
│   ├── config/               # Express app config, env vars
│   ├── middleware/            # Auth, RBAC, validation, rate limit
│   ├── routes/               # Express route definitions
│   │   ├── auth.routes.ts
│   │   ├── skill.routes.ts
│   │   ├── user.routes.ts
│   │   └── admin.routes.ts
│   ├── controllers/          # Route handlers
│   ├── services/             # Business logic
│   ├── validators/           # Zod schemas
│   ├── views/                # EJS templates
│   │   ├── layouts/          # Base layout.ejs
│   │   ├── partials/         # Navbar, footer, sidebar, cards
│   │   ├── public/           # Landing, skill list, skill detail
│   │   ├── dashboard/        # User panel EJS pages
│   │   └── admin/            # Admin panel EJS pages
│   ├── public/               # Static assets (CSS, JS, images)
│   ├── prisma/               # Prisma schema and migrations
│   ├── app.ts                # Express app setup
│   └── server.ts             # Entry point
├── tests/                    # Vitest + Supertest + Playwright
├── docker-compose.yml
├── Dockerfile
├── package.json
└── tsconfig.json
```