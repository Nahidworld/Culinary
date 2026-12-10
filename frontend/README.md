# Culinary — Frontend

Next.js 15 frontend for the Culinary catering service. It talks to the
NestJS API in `../backend`.

## Setup

```bash
npm install
cp .env.example .env.local
```

`NEXT_PUBLIC_API_URL` must point at the backend (default
`http://localhost:3000`).

## Run

```bash
npm run dev     # http://localhost:3001
npm run build
npm run start   # http://localhost:3001
```

The dev script uses port `3001` so it does not collide with the backend on
`3000`. Login is session-based; the browser cookie is shared because both apps
run on `localhost`.
