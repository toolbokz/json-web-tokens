
/**
 * CustomAPIError
 *
 * Extends the built-in Error class to include an HTTP status code.
 * Used throughout the app to throw errors with a specific status code
 * (e.g., 400 for Bad Request, 401 for Unauthorized, etc.).
 *
 * Example usage:
 *   throw new CustomAPIError('Not authorized', 401)
 */
const CustomAPIError = require('./custom-error');
const { StatusCodes } = require('http-status-codes');
class BadRequest extends CustomAPIError {
    constructor(message) {
        super(message)
        // Attach the HTTP status code to the error instance
        this.statusCode = StatusCodes.BAD_REQUEST
    }
}


// Export the custom error class for use in other modules
module.exports = BadRequest
