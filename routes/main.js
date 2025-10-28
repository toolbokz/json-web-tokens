

// Import Express and create a new router instance
const express = require('express');
const router = express.Router();

// Import controller functions for authentication and protected route
const { login, dashboard } = require('../controllers/main');

// Import authentication middleware for protecting routes
const authenticationMiddleware = require('../middleware/auth');

// Protected dashboard route (GET /dashboard)
// Requires a valid JWT in the Authorization header
// To enable protection, add authenticationMiddleware as the first argument:
// router.route('/dashboard').get(authenticationMiddleware, dashboard);
router.route('/dashboard').get(authenticationMiddleware, dashboard);

// Route for user login (POST /login)
// Expects username and password in the request body
router.route('/login').post(login);

// Export the router to be mounted in app.js
module.exports = router;