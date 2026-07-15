# Postman API Toolkit

**Status: Hackathon project** (built for a Postman + Snowflake hackathon, as part of the "BugRewind" team's PM-copilot demo)

A small Express.js server for testing Postman collections against: health checks, an echo endpoint, and an in-memory user CRUD API. It exists so you have something real to point a Postman collection at without standing up a full backend.

This toolkit itself has no Postman-internal code or credentials in it — it is a generic, publicly shareable test target that happened to get built during a Postman-themed hackathon.

## Features implemented

- Health endpoints: `/health`, `/health/ready`, `/health/live` (Kubernetes-style probes)
- Echo endpoint (`GET/POST/PUT/DELETE /echo`) that reflects back headers, body, query params
- In-memory user CRUD at `/users` (data resets on restart, no persistence)
- Color-coded request logging with response time (`middleware/logger.js`) plus `morgan`
- CORS enabled

## Install

```bash
git clone https://github.com/V-prajit/postman-api-toolkit.git
cd postman-api-toolkit
npm install
npm start
```

Server runs on `http://localhost:3000`.

## Endpoints

```
GET  /health, /health/ready, /health/live

GET    /echo   - usage instructions
POST   /echo   - echoes back body, headers, metadata
PUT    /echo   - echoes back PUT data
DELETE /echo   - echoes back delete confirmation

GET    /users
GET    /users/:id
POST   /users      (requires: name, email)
PUT    /users/:id
DELETE /users/:id
```

Full docs: `docs/API.md`.

## Example

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, API!"}'

curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

## Configuration

- `PORT` (default 3000)
- `NODE_ENV`

## Status notes

`package.json` lists `jsonwebtoken`, `express-rate-limit`, and `express-validator` as dependencies, but as of this refresh none of them are wired into the running server — there is no auth middleware, no rate limiter, and no validation chain in `routes/`. Treat JWT auth, rate limiting, and input validation as **not yet implemented**, not as current behavior. The earlier README claimed these as shipped features and also referenced a `postman/collection.json` file that does not exist in the repo; both have been corrected here. If you want those protections, they need to actually be added to `server.js`/`routes/`.

This was built as a hackathon demo target, not a hardened service — don't expose it outside a local/dev environment as-is.

## License

MIT, per `package.json` (no `LICENSE` file is checked in yet — add one if you want the grant to be unambiguous).
