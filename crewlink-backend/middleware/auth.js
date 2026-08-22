const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from the token
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({ error: 'User not found' });
            }

            // Ensure next is a function before calling it
            if (typeof next === 'function') {
                return next();
            }
        }

        return res.status(401).json({ error: 'Not authorized, no token provided' });

    } catch (error) {
        console.error("Auth middleware error:", error);
        return res.status(401).json({ error: 'Not authorized, token failed' });
    }
};

module.exports = { protect };