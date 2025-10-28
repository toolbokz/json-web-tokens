// Import custom error class for standardized API errors
const { UnauthenticatedError } = require('../errors');

// Import jsonwebtoken library for JWT creation and verification
const jwt = require('jsonwebtoken')

const authenticationMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check for presence and correct format of Bearer token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new UnauthenticatedError('No token provided');
    }
    // Extract the token from the header
    const token = authHeader.split(' ')[1];
    try {
        // Verify the token using the secret; throws if invalid/expired
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { id, username } = decoded;
        // Attach user info to request object for downstream use
        req.user = { id, username };
        next(); // Proceed to the next middleware or route handler
    } catch (error) {
        // If verification fails, respond with 401 Unauthorized
        throw new UnauthenticatedError('Not authorized to access this route');
    }
};

// Export the authentication middleware for use in route protection
module.exports = authenticationMiddleware;
