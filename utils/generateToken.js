const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    const secret = process.env.JWT_SECRET;
    
    if (!secret) {
        throw new Error('JWT_SECRET is not defined in environment variables. Please create a .env file with JWT_SECRET.');
    }
    
    return jwt.sign({ id }, secret, {
        expiresIn: process.env.JWT_EXPIRE || '30d'
    });
};

module.exports = generateToken;
