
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
class CustomAPIError extends Error {
  constructor(message) {
    super(message)
  }
}


// Export the custom error class for use in other modules
module.exports = CustomAPIError
