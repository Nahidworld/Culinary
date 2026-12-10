# Culinary

A catering-service management app made of two apps that live together in one
repository:

```
.
├── backend/    NestJS + TypeORM + PostgreSQL REST API
├── frontend/   Next.js 15 web app
└── docker-compose.yml   PostgreSQL for local development
```

| App      | URL                            |
| -------- | ------------------------------ |
| Frontend | http://localhost:3001          |
| API      | http://localhost:3000          |
| Swagger  | http://localhost:3000/docs     |
| Postgres | `localhost:5432`               |

## Quick start

### 1. Start PostgreSQL

```bash
docker compose up -d
```

This starts a `postgres:16-alpine` container with database `test`, user
`postgres` and password `root` (matching `backend/.env.example`).

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

The API listens on `http://localhost:3000` and Swagger is at
`http://localhost:3000/docs`.

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3001`, register an account, then sign in. The root page
is the registration form; sign-in lives at `/login`.

## Demo accounts

These exist only if you seeded them in your local database; they are not
shipped with the repo. Create your own with the registration form, or use:

| Account      | Email                | Password     |
| ------------ | -------------------- | ------------ |
| Demo         | `demo@example.com`   | `password123` |
| Admin label  | `admin@example.com`  | `admin1234`   |
| Test         | `chef@example.com`   | `secret123`   |

> **No real admin role.** The app currently has no `role` field or role-based
> guards — every account has the same permissions. The "Admin label" row is
> just a normal user with a different display name.

## Login & registration troubleshooting

- **"Email is already in use"** — that address is registered. Use a new email
  or go to `/login` instead.
- **Generic "Registration failed"** — open the app at
  `http://localhost:3001`, **not** `127.0.0.1:3001` or a LAN IP. The backend
  only allows the `http://localhost:3001` origin through CORS.
- **Password rejected** — passwords must be at least 6 characters.
- **Port conflict** — the frontend runs on `3001`. If another process already
  uses it, `next dev` picks `3002`, which CORS blocks; stop the other process.
- **Network error** — make sure Postgres and the backend are running.

Registering logs you in automatically (session cookie `connect.sid`) and
redirects to `/home`.

## Tests and checks

```bash
# backend
cd backend
npm run build
npm run lint
npm test

# frontend
cd frontend
npm run build
npm run lint
```

## Configuration

Backend settings live in `backend/.env` (see `backend/.env.example`).
The frontend only needs `NEXT_PUBLIC_API_URL`, set in `frontend/.env.local`
(see `frontend/.env.example`).

The backend allows the frontend origin `http://localhost:3001` through
`CORS_ORIGIN`, and authentication uses an HTTP-only session cookie, so the
frontend must send requests with credentials (already configured in
`frontend/src/lib/axios.ts`).
