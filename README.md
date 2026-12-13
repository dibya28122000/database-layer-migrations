# Database Layer with Migrations

A small Express API backed by SQLite. The database schema is managed through SQL migration files, all user-supplied SQL values use parameterized queries, and a seed script inserts sample records.

## Requirements

- Node.js (LTS recommended)
- npm

## Install and prepare the database

```bash
npm install
npm run setup
```

`npm run setup` applies pending migration files and then inserts sample data. The seed script can be run again safely because it uses `INSERT OR IGNORE` with a unique email.

## Start the API

```bash
npm start
```

The API runs at `http://localhost:3000`.

## API endpoints

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | API status |
| GET | `/api/users` | Return all users |
| POST | `/api/users` | Add a user |

### Add a user

Send a POST request to `/api/users` with JSON:

```json
{
  "name": "Tanmay Kumar",
  "email": "tanmay@example.com"
}
```

Example success response:

```json
{
  "success": true,
  "user": {
    "id": 4,
    "name": "Tanmay Kumar",
    "email": "tanmay@example.com"
  }
}
```

### View users

Open `http://localhost:3000/api/users` in a browser.

## Project structure

- `migrations/001_create_users.sql` — versioned schema migration.
- `scripts/migrate.js` — applies each migration once and records it.
- `scripts/seed.js` — inserts sample users.
- `db.js` — opens the SQLite database.
- `server.js` — API routes using parameterized SQL queries.
- `data/app.db` — generated database file (not committed to Git).

## Rebuild from scratch

Stop the server, delete `data/app.db` (and any `app.db-shm` or `app.db-wal` files if present), then run:

```bash
npm run setup
npm start
```

The migration recreates the schema and the seed script repopulates sample data.
