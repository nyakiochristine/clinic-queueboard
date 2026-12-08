# Clinic Queue Board

A small, privacy API for tracking anonymous clinic queue tickets. It supports a simple patient-flow process across consultation, lab, and pharmacy service areas.

 It intentionally stores no patient names, contact details, diagnoses, or other clinical records.

## Features

- Health check endpoint for operational monitoring.
- Create anonymous queue tickets with normal or urgent priority.
- List queue tickets in operational order.
- Move tickets through `waiting`, `serving`, and `completed` states.
- Record when tickets are called and completed.

## Technology

- Node.js
- Express
- PostgreSQL
- `pg` for database access
- `dotenv` for configuration

## Prerequisites

- Node.js 18
- PostgreSQL 14

## Local setup

1. Clone the repository and enter it:

   ```bash
   git clone https://github.com/nyakiochristine/clinic-queueboard.git
   cd clinic-queueboard
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

   Update `DATABASE_URL` in `.env` if your local PostgreSQL username or password differs from the example. Never commit `.env`.

4. Create the database and schema:

   ```bash
   createdb clinic_queue
   psql -d clinic_queue -f db/init.sql
   ```

5. Start the application in development mode:

   ```bash
   npm run dev
   ```

   The API listens on `http://localhost:3000` by default.

## API endpoints

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Confirm that the application is running. |
| `GET` | `/queue` | List all queue tickets. |
| `POST` | `/queue` | Create a queue ticket. |
| `PATCH` | `/queue/:id/status` | Progress a ticket to its next valid status. |

### Create a ticket

```bash
curl -X POST http://localhost:3000/queue \
  -H "Content-Type: application/json" \
  -d '{"service_area":"consultation","priority":"normal"}'
```

Allowed service areas are `consultation`, `lab`, and `pharmacy`. Allowed priorities are `normal` and `urgent`.

### Update a ticket status

Tickets follow this controlled flow:

```text
waiting -> serving -> completed
```

For example, move ticket `2` to `serving`:

```bash
curl -X PATCH http://localhost:3000/queue/2/status \
  -H "Content-Type: application/json" \
  -d '{"status":"serving"}'
```

## Project structure

```text
.
├── db/
│   └── init.sql        # PostgreSQL schema
├── src/
│   ├── db.js           # Database connection pool
│   └── server.js       # Express API and route handlers
├── .env.example        # Safe configuration template
└── README.md
```
