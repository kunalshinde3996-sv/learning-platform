const { sendError } = require('../utils/apiResponse');

// 404 handler for unmatched routes
const notFound = (req, res, next) => {
  sendError(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
};

// Centralized error handler. Any `next(error)` call, or a thrown error
// inside an async route wrapped with a try/catch, ends up here.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose invalid ObjectId
  if (err.name === 'CastError') {
    return sendError(res, 400, `Invalid ${err.path}: ${err.value}`);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return sendError(res, 400, messages.join(', '));
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return sendError(res, 409, `Duplicate value for field: ${field}`);
  }

  const statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
  sendError(res, statusCode, err.message || 'Server error');
};

module.exports = { notFound, errorHandler };
