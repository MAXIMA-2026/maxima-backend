# ⚓ MAXIMA 2026 Backend

**MAXIMA Backend** is the REST API behind the MAXIMA 2026 event platform. It handles accounts for every kind of participant, issues and sells event tickets, takes payment through Midtrans, checks people in by QR code at the venue, and runs registration for STATE sessions.

![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Sequelize-4169E1?logo=postgresql)
![Midtrans](https://img.shields.io/badge/Payments-Midtrans%20Snap-002855)
![Vitest](https://img.shields.io/badge/Tested%20with-Vitest-6E9F18?logo=vitest)
![Docker](https://img.shields.io/badge/Docker-GHCR-2496ED?logo=docker)

## 🎯 What the backend does

MAXIMA serves four kinds of users, each with its own login and permissions:

| Role | Who they are | Signs in with |
| --- | --- | --- |
| `mahasiswa` | UMN students | Email and password |
| `external` | Public guests buying tickets | Google account |
| `organisator` | Student organisation representatives | Email and password |
| `panitia` | Event committee, further split into divisions | Email and password |

Students claim a free internal ticket, guests buy paid external tickets, and committee members scan both at the door. Organisations manage their STATE sessions and students register for them.

## ✨ Key features

### 🎟️ Ticketing

- **Internal tickets**: each student can claim one ticket. A unique constraint plus a retry on conflict means two parallel claims still return the same ticket.
- **External ticket orders**: guests order up to a configured quantity at a configured price, with an optional committee referral code.
- **Staff tools**: committee members can create complimentary tickets, record manual payments, do manual check-ins, and delete tickets.
- **Feature flags**: ticket purchases can be switched off at runtime without a redeploy.

### 💳 Midtrans payments

- **Snap checkout**: each order creates a Midtrans Snap transaction with a time-limited payment window.
- **Signed webhook validation**: `POST /api/maxima-midtrans/status` recomputes `SHA512(order_id + status_code + gross_amount + serverKey)` and compares it in constant time. A bad signature returns `401` and writes nothing.
- **Idempotent fulfilment**: an order that is already paid is never fulfilled twice, and a notification for an unknown order is acknowledged without side effects.
- **Status mapping**: `settlement` and `capture` + `accept` mean paid; `deny` and `failure` mean failed; `cancel` and `expire` close the order.
- **Recovery**: committee members can resync one order or all open orders against the Midtrans Core API, using the same apply logic as the webhook.
- **Cancel and replace**: a guest can cancel an unpaid order or swap it for a new one; the old transaction is cancelled at Midtrans first.

A full diagram of the payment flow is in [`payment-workflow-diagram.png`](./payment-workflow-diagram.png).

### 📱 QR check-in

- Each ticket gets a random 32-byte token. The database stores an HMAC-SHA256 hash for lookup and an AES-256-GCM encrypted copy so the same QR can be shown again.
- The QR encodes a link to the admin scanner page.
- Check-in is two steps: **verify** (shows who the ticket belongs to) and **confirm** (records `checkedInAt`). A ticket that was already used is rejected.
- STATE registrations have their own QR, valid from 30 minutes before a session starts until 15 minutes after it ends.

### 🔐 Authentication and access control

- **Google OAuth** for guests: ID tokens are verified server-side, and only verified emails are accepted.
- **JWT access tokens** with **refresh tokens** in HTTP-only, `SameSite=Lax` cookies. Refresh tokens are stored hashed in the database.
- **Role-based access**: `authorize(...roles)` limits a route to roles, and `authorizeDivisi([...])` limits it to committee divisions (for example Admiral, Helmsman, Navigator, Dockmaster).
- **Abuse protection**: Cloudflare Turnstile on login, Google sign-in and password reset; rate limits on auth endpoints; an origin check on refresh and logout.
- **Password reset** through emailed reset tokens.

### 🗓️ STATE sessions

- Organisations and committee members create and manage STATE sessions, with optional quotas, end times, group links and dress codes.
- Session images are uploaded as WebP (max 1 MB) to Cloudflare R2.
- Students register for up to 3 sessions and can change a registration once.

### 🛠️ Operations

- **Health checks**: `/health/live` and `/health/ready` (the latter checks the database).
- **API request logs** stored in the database, viewable by the committee, and purged after 30 days.
- **Email outbox**: email jobs (registration, tickets, payment receipts, password reset and more) are queued in the database inside the same transaction as the change that triggers them.

## 🏗️ Architecture overview

```text
MAXIMA frontend / admin frontend
              │
              ▼
   Express API  (/api)  ──►  PostgreSQL (Sequelize + Umzug)
     │   │   │
     │   │   └──► Cloudflare R2 (STATE images)
     │   └──────► Google (ID token verification), Cloudflare Turnstile
     ▼
 Midtrans Snap / Core API
     │
     └── payment notification ──► POST /api/maxima-midtrans/status
                                      │
                    valid signature → mark order paid, issue tickets
                    bad signature   → 401, nothing written
```

Each request goes **router → middleware (authenticate, authorize, feature flag) → handler (Zod validation) → repo (Sequelize)**.

## 🔄 Core workflow: buying an external ticket

1. **Sign in with Google**: the guest signs in and adds a WhatsApp number to their profile.
2. **Create an order**: `POST /api/tickets/external/orders` checks the quantity and referral code, then opens a Midtrans Snap transaction.
3. **Pay in Snap**: the frontend opens Snap with the returned token. Frontend callbacks never create tickets.
4. **Receive the webhook**: Midtrans posts to `/api/maxima-midtrans/status`, the signature is checked, and paid orders get their tickets and QR codes in one database transaction.
5. **Check in**: at the venue, committee members scan the QR, verify the holder, and confirm check-in.

## 🛠️ Technology stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js 22, TypeScript (ES modules) |
| API | Express 5, Zod, cookie-parser, CORS, express-rate-limit |
| Data | PostgreSQL, Sequelize / sequelize-typescript, Umzug migrations |
| Payments | Midtrans (`midtrans-client`: Snap and Core API) |
| Auth | JSON Web Tokens, bcryptjs, Google Auth Library, Cloudflare Turnstile |
| Storage | Cloudflare R2 through the AWS S3 SDK |
| Testing | Vitest, Supertest |
| Code quality | ESLint (typescript-eslint, perfectionist), Prettier |
| Delivery | Docker (multi-stage), Docker Compose, GitHub Actions, GHCR |

## 📁 Project structure

```text
maxima-backend/
├── .github/workflows/        # PR checks, dev/prod CI/CD, notifications
├── migrations/               # Umzug migration files
├── scripts/                  # migrate, generate-migrations, seed
├── src/
│   ├── config/               # Database and allowed frontend origins
│   ├── constants/            # Committee divisions
│   ├── mail/                 # Email job queue and types
│   ├── middlewares/          # authenticate, authorize, Turnstile, rate limits, request logger
│   ├── models/               # Sequelize models
│   ├── modules/              # Feature modules (router / handler / repo / types)
│   │   ├── auth/             # Login, Google auth, refresh, password reset
│   │   ├── midtrans/         # Snap/Core client, signature, status mapping, webhook
│   │   ├── ticket/           # internal/, external/ (orders), qr/, check-in
│   │   ├── states/           # STATE sessions and image upload
│   │   ├── stateregistration/
│   │   ├── mahasiswauser/  externaluser/  organisatoruser/  panitiauser/  organisasi/
│   │   ├── featureflag/
│   │   └── apirequestlog/
│   ├── routers/index.ts      # Mounts every module under /api
│   ├── app.ts                # Express app (imported by tests)
│   └── server.ts             # Entry point: DB retry, retention job, listen
├── tests/                    # Vitest + Supertest suites
├── Dockerfile                # Production image
├── docker-compose.yml        # Development server stack
├── docker-compose.production.yml
└── deploy*.sh                # Server-side deploy scripts with rollback
```

## 🚀 How to run

### Prerequisites

- Node.js `22.17.0` (see `.nvmrc`)
- A PostgreSQL database, plus a separate one for tests

### Environment variables

Copy `.env.example` to `.env` and fill in your own values. For local development, also copy `.env.development.example` to `.env.development`, which sets the Cloudflare Turnstile test key.

| Group | Variables |
| --- | --- |
| Server | `PORT`, `NODE_ENV`, `FRONTEND_URL`, `ADMIN_FRONTEND_URL`, `COOKIE_SECURE` |
| Tokens | `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRES_IN`, `REFRESH_TOKEN_EXPIRES_IN` |
| QR codes | `QR_SECRET`, `QR_ENCRYPTION_KEY` |
| Database | `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_NAME_TEST`, `DB_USER`, `DB_PASSWORD` |
| Midtrans | `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, `MIDTRANS_IS_PRODUCTION` |
| Google | `GOOGLE_CLIENT_ID` |
| Tickets | `TICKET_EXTERNAL_PRICE_IDR`, `TICKET_EXTERNAL_MAX_QUANTITY`, `PAYMENT_EXPIRY_MINUTES` |
| Security | `TURNSTILE_SECRET_KEY`, `AUTH_RATE_LIMIT_ENABLED` |
| Image storage | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_BASE_URL` |

> Never commit `.env` files. The Turnstile test secret is rejected when `NODE_ENV=production`.

### Local development

```bash
npm install
npm run migrate:up      # apply database migrations
npm run seed            # optional: seed development data
npm run dev             # start with watch mode
```

The API runs at `http://localhost:3000` by default (or the `PORT` you set).

### With Docker

```bash
docker build -t maxima-backend .
docker run --rm --env-file .env -e PORT=5001 -p 5001:5001 maxima-backend
```

The image is a multi-stage Node 22 Alpine build that runs `dist/src/server.js` as the non-root `node` user.

## 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Run `src/server.ts` with `tsx` in watch mode |
| `npm run build` / `npm start` | Compile to `dist/` / run the compiled server |
| `npm run type-check` | TypeScript check without emitting files |
| `npm run lint` / `npm run lint:fix` | ESLint |
| `npm run format` / `npm run format:check` | Prettier |
| `npm test` | Run test migrations, then Vitest once |
| `npm run migrate:generate <name>` | Create a timestamped migration |
| `npm run migrate:up` / `migrate:down` / `migrate:status` | Apply, roll back, or inspect migrations |
| `npm run seed` | Seed development data |

See [`MIGRATIONS.md`](./MIGRATIONS.md) for the migration guide.

## 🔌 Main API routes

Everything except health checks is mounted under `/api`.

```text
/api/auth                      login, Google sign-in, refresh, logout, me, password reset
/api/tickets                   my tickets, QR check-in (verify / confirm)
/api/tickets/internal          student ticket claim, staff ticket management
/api/tickets/external          staff ticket management, manual payment / check-in
/api/tickets/external/orders   create, cancel, cancel-and-replace, resync orders
/api/maxima-midtrans/status    Midtrans payment notification webhook
/api/states                    STATE sessions and image upload
/api/stateregistrations        STATE registration, changes, QR scan
/api/mahasiswausers  /api/externalusers  /api/organisatorusers  /api/panitiausers  /api/organisasi
/api/feature-flags             runtime feature switches
/api/request-logs              API request log viewer (committee)
/health/live  /health/ready    liveness and readiness
```

## 🧪 Testing

Tests use **Vitest** and **Supertest**, calling the Express app in memory without opening a port. They cover auth, users, organisations, internal and external tickets, ticket orders, QR check-in, STATE sessions and registrations, Midtrans signature, status and webhook handling, the mailer, and request logging.

- Tests run against the separate `DB_NAME_TEST` database; `tests/setup.ts` swaps it in before any test runs.
- `npm test` applies migrations to the test database first.
- Google verification and Turnstile are mocked in tests.
- Test files run one at a time (`fileParallelism: false`) so they don't race over the same database.

```bash
npm test                                   # run once
npx vitest                                 # watch mode
npx vitest run tests/ticketOrder.test.ts   # one file
```

## 🚢 CI/CD and deployment

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `pr-checks.yml` | PR to `development` | Auto-fixes formatting and lint, then runs format check, lint, type-check, migrations, tests and build against a Postgres 16 service |
| `deploy-development.yml` | Push to `development` | Same CI, then builds a multi-arch image (amd64/arm64), pushes it to GHCR, and deploys to the development server |
| `deploy-production.yml` | Push to `main` | Same CI and build, then deploys to the production server and its replica |
| `discord-notify.yml` | Any push | Posts the commit to Discord |
| `ai-draft-fix.yml` | Issue labelled `ai-fix` | Opens a draft fix PR |

Deployments run over SSH with the `deploy*.sh` scripts, which:

1. Only accept immutable `ghcr.io/maxima-2026/mxm-backend:sha-<commit>` images.
2. Take a lock so two deployments can't run at once.
3. Run migrations from the new image before switching traffic.
4. Start the new container with Docker Compose and wait for `/health/ready`.
5. Roll back to the previous image automatically if anything fails.

## 🔗 Related

- Frontend: [MAXIMA-2026/maxima-frontend](https://github.com/MAXIMA-2026/maxima-frontend)

## 📄 License

[MIT](./LICENSE) © 2026 Helmsman MAXIMA 2026

---

**Built for MAXIMA 2026.**
