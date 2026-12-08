# Integration hand-off checklist

## Services
- Essential: API `services/api` — `npm --prefix services/api run dev`, port `4000`, build `npm --prefix services/api run build`, health `GET /api/health`.
- Essential: web `services/web` — `npm --prefix services/web run dev`, build `npm --prefix services/web run build`; Vite proxies `/api` to port 4000.
- API seam: `services/web/src/api.ts`; no mock client or mock datasets are present.
- Shared API types: `services/web/src/types.ts`; backend models: `services/api/src/models.ts`.

## API route inventory
- `GET /api/health` — public health check
- `POST /api/auth/signup`, `POST /api/auth/login` — create session / sign in
- `POST /api/auth/logout`, `GET /api/auth/me` — authenticated session actions
- `GET /api/doctors`, `GET /api/doctors/:id`, `GET /api/doctors/:id/slots?date=YYYY-MM-DD` — directory/profile/availability
- `GET /api/appointments`, `POST /api/appointments`, `DELETE /api/appointments/:id` — authenticated appointment actions

## Database boundary (must remain unimplemented)
- PostgreSQL connection sample: `services/api/src/database/connection.example.ts`; example configuration: `.env.example`.
- Do not add a database client, connection at runtime, schema, migrations, or SQL seed data. No migration tool or connection environment variable is required for local run.
- Local repositories and sample doctor fixtures are in-memory/application code only; process restart clears user/session/appointment data.
