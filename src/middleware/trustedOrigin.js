import { AUTH_CONFIG } from '../config/authConfig.js';

/** Protect cookie-based auth operations against cross-site browser requests. */
export function trustedOrigin(req, res, next) {
  const origin = req.get('origin');
  if (!origin || AUTH_CONFIG.allowedOrigins.includes(origin)) return next();

  return res.status(403).json({
    success: false,
    message: 'Request origin is not allowed',
    errors: [],
  });
}
