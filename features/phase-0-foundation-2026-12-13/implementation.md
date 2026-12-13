# Implementation Plan — Phase 0: Project Foundation

**Based on:** `features/phase-0-foundation-2026-12-13/specification.md`
**Status:** Not Started
**Assigned To:** —
**Target Completion:** Week 1

---

## Tasks

### 1. Initialize Project (R1)

```bash
mkdir ai-skill-market && cd ai-skill-market
pnpm init
pnpm add express cors helmet morgan dotenv
pnpm add -D typescript @types/express @types/node tsx
```

- Configure `tsconfig.json` with `strict: true`.
- Create `src/app.ts` with Express app setup.
- Create `src/server.ts` with listen on port `process.env.PORT || 3000`.

### 2. Configure EJS Template Engine (R2)

```bash
pnpm add ejs
```

- Set `app.set('view engine', 'ejs')` and `app.set('views', path.join(__dirname, 'views'))`.
- Create folder structure: `src/views/layouts/`, `src/views/partials/`, `src/views/public/`, `src/views/dashboard/`, `src/views/admin/`.
- Create `src/views/layouts/main.ejs` with `<%- body %>` block and link to CSS.
- Create `src/views/partials/header.ejs` and `src/views/partials/footer.ejs`.
- Create `src/views/public/index.ejs` — simple "Hello World" template.

### 3. Set Up Tailwind CSS (R3)

```bash
pnpm add -D tailwindcss @tailwindcss/postcss postcss autoprefixer
npx tailwindcss init
```

- Configure `postcss.config.js`.
- Create `src/styles/input.css` with `@tailwind base; components; utilities;`.
- Add `scripts: { "build:css": "tailwindcss -i ./src/styles/input.css -o ./public/styles.css --watch" }` to `package.json`.

### 4. Code Quality Tooling (R4)

```bash
pnpm add -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin prettier eslint-config-prettier husky lint-staged
```

- Create `.eslintrc.json` with TypeScript rules.
- Create `.prettierrc` with project formatting preferences.
- Initialize Husky: `pnpm exec husky init`.
- Configure `lint-staged` in `package.json`:

```json
"lint-staged": {
  "*.ts": ["eslint --fix", "prettier --write"],
  "*.ejs": ["prettier --write"],
  "*.json": ["prettier --write"]
}
```

### 5. Database & Prisma (R5)

```bash
pnpm add prisma @prisma/client
pnpm exec prisma init
```

- Define `prisma/schema.prisma` with User model:

```prisma
enum Role {
  USER
  ADMIN
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String?
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

- Run `pnpm exec prisma migrate dev --name init` to create the migration.
- Create `src/config/database.ts` to instantiate and export PrismaClient.

### 6. Authentication Skeleton (R6)

```bash
pnpm add express-session passport passport-local connect-redis redis
pnpm add -D @types/express-session @types/passport @types/passport-local
```

- Configure session middleware in `src/middleware/session.ts` with Redis store.
- Configure Passport local strategy in `src/config/passport.ts`.
- Create auth route stubs: `src/routes/auth.routes.ts` (login, register, logout).
- Create session refresh token strategy for Google OAuth (stub only).

### 7. Spec Directory Structure (R7)

```bash
mkdir -p specs/{01-landing-page,02-skill-list,03-skill-single,04-auth,05-user-panel,06-admin-panel,data-models}
for dir in specs/*/; do echo "# $(basename $dir)" > "$dir/README.md"; done
```

### 8. Create Landing Page Spec Template (R8)

- Write `specs/01-landing-page/specification.md` following the same structure as the Phase 0 spec.
- Leave `implementation.md` and `validation.md` as empty stubs (to be filled in Phase 3).

### 9. Testing Setup (R9)

```bash
pnpm add -D vitest supertest @testing-library/react @types/supertest
```

- Create `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: { globals: true, environment: 'node' },
});
```

- Create `tests/smoke.test.ts`:

```ts
import request from 'supertest';
import app from '../src/app';

describe('Smoke Test', () => {
  it('GET / returns 200', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
  });
});
```

### 10. CI Pipeline (R10)

- Create `.github/workflows/ci.yml`:

```yaml
name: CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: postgres }
        options: >- --health-cmd pg_isready --health-interval 10s
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: 'pnpm' }
      - run: pnpm install
      - run: pnpm lint
      - run: pnpm type-check
      - run: pnpm test
      - run: pnpm build:css
```

### 11. Docker Environment (R11)

- Create `Dockerfile`:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install
COPY . .
EXPOSE 3000
CMD ["pnpm", "dev"]
```

- Create `docker-compose.yml`:

```yaml
version: '3.9'
services:
  app:
    build: .
    ports: [3000:3000]
    volumes: [.:/app]
    depends_on: [db, redis]
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@db:5432/skillmarket
      - REDIS_URL=redis://redis:6379
  db:
    image: postgres:16
    environment: { POSTGRES_DB: skillmarket, POSTGRES_PASSWORD: postgres }
    ports: [5432:5432]
  redis:
    image: redis:alpine
    ports: [6379:6379]
```

---

## Dependencies Between Tasks

```
1. Project Init ──▶ 2. EJS ──▶ 3. Tailwind ──▶ 4. Quality ──▶ 9. Testing
   │                                                           │
   ├──▶ 5. Prisma ────────────────────────────────────────────┤
   │                                                           │
   ├──▶ 6. Auth ──────────────────────────────────────────────┤
   │                                                           │
   7. Spec Dir ──▶ 8. Spec Template ──────────────────────────┤
                                                           10. CI
                                                           11. Docker
```

**Order:** 1 → 2 → 3 → 4 → {5,6,7,8} → 9 → 10 → 11