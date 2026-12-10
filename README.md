# Culinary / Catering Service Management API

A NestJS + TypeORM + PostgreSQL backend for a catering service. It provides
authentication, menu management, recipes, orders, a kitchen queue, inventory,
reports and feedback modules.

## Requirements

- Node.js 20+
- npm
- PostgreSQL 14+ (or Docker)

## Setup

```bash
npm install
cp .env.example .env
```

Update `.env` if your PostgreSQL connection differs from the defaults.

### Start PostgreSQL with Docker (optional)

```bash
docker run -d --name culinary-postgres \
  -e POSTGRES_PASSWORD=root \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=test \
  -p 5432:5432 \
  postgres:16-alpine
```

## Run the project

```bash
# development
npm run start

# watch mode
npm run start:dev

# production
npm run build
npm run start:prod
```

The API listens on `http://localhost:3000` by default.

## Environment variables

| Variable         | Default                  | Description                          |
| ---------------- | ------------------------ | ------------------------------------ |
| `PORT`           | `3000`                   | HTTP port                            |
| `CORS_ORIGIN`    | `http://localhost:3001`  | Allowed frontend origin              |
| `SESSION_SECRET` | `change-me-in-production`| Express session secret               |
| `JWT_SECRET`     | `change-me-in-production`| JWT signing/verification secret      |
| `DB_HOST`        | `localhost`              | PostgreSQL host                      |
| `DB_PORT`        | `5432`                   | PostgreSQL port                      |
| `DB_USERNAME`    | `postgres`               | PostgreSQL user                      |
| `DB_PASSWORD`    | `root`                   | PostgreSQL password                  |
| `DB_DATABASE`    | `test`                   | PostgreSQL database name             |
| `DB_SYNCHRONIZE` | `true`                   | Auto-create/update tables (dev only) |

## Main endpoints

| Module    | Base path    |
| --------- | ------------ |
| Auth      | `/auth`      |
| Users     | `/users`     |
| Menu      | `/menu`      |
| Recipes   | `/recipe`    |
| Orders    | `/orders`    |
| Queue     | `/queue`     |
| Inventory | `/inventory` |
| Reports   | `/report`    |
| Feedback  | `/feedback`  |
| Income    | `/income`    |

Examples:

```bash
# Register and log in
curl -X POST http://localhost:3000/users/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test Chef","email":"chef@example.com","password":"secret123"}'

curl -c cookies.txt -X POST http://localhost:3000/users/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"chef@example.com","password":"secret123"}'

# Create a menu item
curl -X POST http://localhost:3000/menu \
  -H 'Content-Type: application/json' \
  -d '{"name":"Pasta","description":"Tomato pasta","price":12.5,"isAvailable":true}'

# List menu items
curl http://localhost:3000/menu
```

## Tests

```bash
npm test
npm run test:cov
```

## Lint and format

```bash
npm run lint
npm run format
```

## License

MIT
