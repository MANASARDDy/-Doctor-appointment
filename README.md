# Doctor Appointment Booking

Responsive React + TypeScript frontend and Express + TypeScript API. The API uses
in-memory repositories for local development; **accounts, sessions, and
appointments are cleared when the API restarts**. This is not a production
persistence or authentication deployment.

## Requirements

- Node.js 20+
- npm 10+

## Local setup

1. Copy `.env.example` to `.env` and set a private `JWT_SECRET` for local use.
   The PostgreSQL value is a database-team example only; the app does not read
   it or connect to a database.
2. Install and start the API:

   ```sh
   npm --prefix services/api install
   npm --prefix services/api run dev
   ```

   The API listens on `http://localhost:4000`. It exposes `GET /api/health`.
3. In a second terminal, install and start the frontend:

   ```sh
   npm --prefix services/web install
   npm --prefix services/web run dev
   ```

   Open the URL printed by Vite (normally `http://localhost:5173`).

Sample doctors are application fixtures. Create an account in the UI to book
appointments. No database is required for local run.

## Tests and build

```sh
npm --prefix services/api test
npm --prefix services/api run build
npm --prefix services/web run build
```

The backend tests cover signup/login/logout, protected routes and appointment
ownership, input validation, and preventing two active bookings for the same
doctor/date/time. In-memory data and bearer tokens are intentionally ephemeral.

## API

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/signup` | Public | Create account and return bearer token |
| POST | `/api/auth/login` | Public | Sign in |
| POST | `/api/auth/logout` | Authenticated | Revoke current in-memory session |
| GET | `/api/auth/me` | Authenticated | Current account |
| GET | `/api/doctors` | Public | Browse; optional `?specialty=` and `?search=` |
| GET | `/api/doctors/:id` | Public | Doctor profile |
| GET | `/api/doctors/:id/slots?date=YYYY-MM-DD` | Public | Available booking slots |
| GET | `/api/appointments` | Authenticated | Current user's appointments |
| POST | `/api/appointments` | Authenticated | Book `{ doctorId, date, time }` |
| DELETE | `/api/appointments/:id` | Authenticated | Cancel own appointment |

## PostgreSQL hand-off boundary

`services/api/src/database/connection.example.ts` is an unconnected template
for the database team. There is deliberately no database client dependency,
database connection at runtime, schema, migration, or SQL seed data in this
project. Replacing the memory repository and defining production persistence
are separate database-team work.
