# JWT Example API

A small Express.js example demonstrating JWT-based authentication and
basic middleware structure. This project is intentionally minimal — it
provides a login endpoint that issues JWTs and a protected dashboard
endpoint that requires a valid Bearer token.

## What this project contains

- `app.js` — Express app setup, middleware wiring, and server start.
- `routes/main.js` — Routes for `/login` and `/dashboard` (mounted under `/api/v1`).
- `controllers/main.js` — Route handlers: `login` (creates JWT) and `dashboard` (protected).
- `middleware/auth.js` — JWT verification middleware (can be applied to protect routes).
- `middleware/not-found.js` — 404 handler.
- `middleware/error-handler.js` — Centralized error handler that maps custom errors to responses.
- `errors/custom-error.js` — Small Error subclass used to carry HTTP status codes.
- `public/` — Static files served by the app.

## Features & design notes

- Demonstrates issuing JSON Web Tokens (JWTs) using `jsonwebtoken`.
- Uses a small custom error class (`CustomAPIError`) and centralized error
  handling middleware for consistent API responses.
- Shows middleware ordering best practices: static files, body parsing,
  routes, 404 handler, then error handler.
- `express-async-errors` is used so thrown errors inside async route handlers
  are automatically forwarded to the error middleware.

## Requirements

- Node.js (tested with Node 12+)
- npm (or yarn)

The project dependencies (from `package.json`) include:

- express
- dotenv
- express-async-errors
- jsonwebtoken
- http-status-codes
- mongoose (installed but not used by the minimal example)

Development dependency:

- nodemon (used by the `start` script for automatic restarts)

## Environment variables

Create a `.env` file in the project root with at least the following key:

```
JWT_SECRET=some-very-secret-string
PORT=3000   # optional; defaults to 3000
```

Choose a long, unguessable value for `JWT_SECRET` in any real deployment.

## Install

Install dependencies with npm:

```bash
npm install
```

## Run

Start the app (the `start` script uses `nodemon`):

```bash
npm start
```

The server listens on `http://localhost:3000` by default (or the port set
in `PORT`). API routes are mounted under `/api/v1`.

## API Endpoints

1) POST /api/v1/login

- Description: Issue a JWT for a (demo) user.
- Body: JSON object with `username` and `password`.
- Response: `{ msg: 'user created', token: '<JWT>' }`

Example:

```bash
curl -X POST http://localhost:3000/api/v1/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"zac","password":"secret"}'
```

2) GET /api/v1/dashboard

- Description: Protected endpoint that requires `Authorization: Bearer <token>`.
- Response: A JSON object containing a message and a random "lucky number".

Example (replace `<TOKEN>` with the token from `/login`):

```bash
curl http://localhost:3000/api/v1/dashboard \
  -H "Authorization: Bearer <TOKEN>"
```

Note: the repository contains an `authenticationMiddleware` in
`middleware/auth.js` that verifies the token and attaches `req.user`.
You can enable protection by applying it to the route, for example:

```js
// routes/main.js
router.route('/dashboard').get(authenticationMiddleware, dashboard);
```

## Static files

Files in the `public/` directory are served statically. If a file path
matches, static middleware will serve it before route handlers are reached.

## Testing & development tips

- Export the Express `app` from `app.js` (if you plan to write unit tests)
  so tests can import the app without starting the real HTTP server.
- Use a tool like `httpie` or Postman for manual testing.

## Security notes

- This example uses a trivial user id generation and no real credential
  verification. Do not use it as-is in production. Replace the demo
  authentication flow with a proper user database and secure password
  handling (bcrypt, argon2, etc.).
- Always keep `JWT_SECRET` secret and rotate it when necessary.

## License

This project is provided as a small learning/example repository.

---

If you want, I can also:

- Add a small test or a `Makefile`/`Procfile` for deployment,
- Export the `app` for unit tests and add a basic Jest/Mocha test,
- Or apply the `authenticationMiddleware` to the dashboard route so the
  route is protected by default. Just tell me which you'd like next.
