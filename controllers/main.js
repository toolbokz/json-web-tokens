
// Import custom error class for standardized API errors
const { BadRequest } = require('../errors');

// Import jsonwebtoken library for JWT creation and verification
const jwt = require('jsonwebtoken')


/**
 * login
 * Authenticates a user and returns a signed JWT if credentials are provided.
 * (No real authentication logic here—just a demo for JWT creation.)
 *
 * Expects: { username, password } in req.body
 * Returns: { msg, token } on success
 */
const login = async (req, res) => {
    // Destructure username and password from request body
    const { username, password } = req.body;
    // Simple validation: both fields required
    if (!username || !password) {
        throw new BadRequest('Please provide email and password');
    }
    // Generate a fake user ID (for demo purposes only)
    const id = new Date().getDate();
    // Create a JWT containing the user id and username, signed with secret
    const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
        expiresIn: '30d' // Token expires in 30 days
    });
    // Respond with the token
    res.status(200).json({ msg: 'user created', token });
}


/**
 * dashboard
 * Protected route that requires a valid JWT in the Authorization header.
 * Returns a random "lucky number" if access is granted.
 *
 * Expects: Authorization: Bearer <token>
 * Returns: { msg, secret } on success
 */
const dashboard = async (req, res) => {
    console.log(req.user)
    // Generate a random number to simulate protected data
    const luckyNumber = Math.floor(Math.random() * 100)
    res.status(200).json({ msg: `Hello ${req.user.username}`, secret: `Here is your authorized data, your lucky number is ${luckyNumber}` })
}


// Export the route handler functions for use in route definitions
module.exports = {
    login,
    dashboard
}