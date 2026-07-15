const jwt = require('jsonwebtoken');
const { sendError } = require('../utils/apiResponse');

// Verifies the Bearer token from the Authorization header and attaches
// the decoded payload ({ userId, role }) to req.user.
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendError(res, 401, 'No token provided, authorization denied');
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { userId: decoded.userId, role: decoded.role };
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return sendError(res, 401, 'Token has expired, please log in again');
    }
    return sendError(res, 401, 'Invalid token');
  }
};

module.exports = authMiddleware;
