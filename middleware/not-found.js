
/**
 * notFound
 *
 * Express middleware for handling 404 Not Found errors.
 * Called when no route matches the incoming request.
 * Responds with a 404 status and a simple message.
 */
const notFound = (req, res) => res.status(404).send('Route does not exist')


// Export the 404 handler for use in app.js
module.exports = notFound
