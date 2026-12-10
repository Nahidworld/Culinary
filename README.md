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

Open `http://localhost:3001`, register an account, then sign in.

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
