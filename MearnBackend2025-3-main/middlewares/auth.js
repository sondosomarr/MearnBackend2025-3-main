const jwt = require('jsonwebtoken');
const { promisify } = require('util');

// Authentication Middleware
async function auth(req, res, next) {
    if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'you have not access, please login first' });
    }

    try {
        
        const token = req.headers.authorization.split(' ')[1];

        
        const decoded = await promisify(jwt.verify)(token, process.env.SECRET);

        
        req.id = decoded.id;

        next();
    } catch (err) {
        return res.status(401).json({ message: 'you are not authenticated' });
    }
}

module.exports = auth;
