/**
 * app.js
 * Entry point for the Express application.
 *
 * Responsibilities:
 * - Load environment configuration
 * - Create and configure the Express app
 * - Register middleware (static files, JSON body parser, routes)
 * - Register centralized 404 + error handlers
 * - Start the HTTP server
 *
 * Notes:
 * - Keep `express.json()` before route registration so JSON bodies are parsed.
 * - Static middleware (`express.static`) will serve matching files before routes.
 * - The error handler middleware must use the signature (err, req, res, next)
 *   so Express recognizes it as an error handler.
 */

// Load environment variables from .env into process.env
require('dotenv').config();

// Adds helpful behavior for async route handlers so thrown errors are
// forwarded to the error handler (avoid wrapping every route in try/catch).
require('express-async-errors');

const express = require('express');
const app = express();

// Custom middleware and routers
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
const mainRouter = require('./routes/main');

// Serve static assets from the `public` directory. Files here are served
// before any route handlers (if a file matches the request path).
app.use(express.static('./public'));

// Parse incoming JSON request bodies. This must be registered before routes
// that rely on `req.body`.
app.use(express.json());

// Mount application routes. All routes defined in `routes/main` will be
// available under the /api/v1 path (e.g. GET /api/v1/health).
app.use('/api/v1', mainRouter);

// 404 handler - runs when no route matched the request.
app.use(notFoundMiddleware);

// Centralized error handler - must be last piece of middleware so it can
// catch errors from routes and other middleware.
app.use(errorHandlerMiddleware);

// Port selection with a sensible default.
const port = process.env.PORT || 3000;

/**
 * Start the HTTP server.
 * Note: app.listen is callback-based. The try/catch here will catch
 * synchronous errors thrown while calling listen, but not asynchronous
 * server errors emitted after the listener is created. To catch listen
 * errors reliably, also listen for the 'error' event on the returned server
 * object (omitted here to keep behavior identical to the original file).
 */
const start = async () => {
  try {
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

// Start the server when this file is executed directly.
start();
