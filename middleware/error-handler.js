
// Import the custom error class for standardized API errors
const { CustomAPIError } = require('../errors')
const { StatusCodes } = require('http-status-codes');
/**
 * errorHandlerMiddleware
 *
 * Express error-handling middleware. Catches errors thrown in routes or other middleware.
 *
 * - If the error is an instance of CustomAPIError, respond with its status code and message.
 * - Otherwise, respond with a generic 500 Internal Server Error message.
 *
 * Must be registered after all other middleware and routes.
 */
const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    // Custom errors: use the status code and message from the error
    return res.status(err.statusCode).json({ msg: err.message })
  }
  // Fallback for unhandled errors: generic 500 response
  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Something went wrong try again later')
}


// Export the error handler for use in app.js
module.exports = errorHandlerMiddleware
