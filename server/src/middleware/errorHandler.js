import { sendError } from '../utils/response.js';

export const errorHandler = (err, req, res, next) => {
  // Safe server logging
  console.error(`[Error] ${req.method} ${req.originalUrl}:`, err.message || err);

  // Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    return sendError(res, `Resource not found with id ${err.value}`, 404);
  }

  // Mongoose Duplicate Key Error (code 11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return sendError(res, `A record with this ${field} already exists`, 409);
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(val => val.message);
    return sendError(res, 'Validation Error', 400, errors);
  }

  // Zod Validation Error
  if (err.name === 'ZodError') {
    const messages = err.errors?.map(e => `${e.path.join('.')}: ${e.message}`) || ['Invalid payload'];
    return sendError(res, 'Request validation failed', 400, messages);
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 'Invalid token, authorization denied', 401);
  }
  if (err.name === 'TokenExpiredError') {
    return sendError(res, 'Token has expired, please log in again', 401);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return sendError(res, message, statusCode, process.env.NODE_ENV === 'development' ? err.stack : null);
};
