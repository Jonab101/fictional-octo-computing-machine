import { logger } from '../config/logger.js';

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 600
    ? error.status
    : 500;

  logger[status >= 500 ? 'error' : 'warn']({
    err: error,
    method: req.method,
    path: req.originalUrl,
  }, 'Request failed');

  res.status(status).json({
    success: false,
    message: status >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : error.message || 'Internal server error',
    errors: error.errors ?? [],
  });
}
