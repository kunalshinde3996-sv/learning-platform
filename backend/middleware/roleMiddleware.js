const { sendError } = require('../utils/apiResponse');

// Usage: roleMiddleware('instructor') or roleMiddleware('instructor', 'student')
// Must run AFTER authMiddleware, since it relies on req.user being set.
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendError(res, 401, 'Not authenticated');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return sendError(
        res,
        403,
        `Access denied: requires role(s) [${allowedRoles.join(', ')}]`
      );
    }

    next();
  };
};

module.exports = roleMiddleware;
