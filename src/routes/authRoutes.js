import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  login,
  logout,
  logoutAll,
  refresh,
  forgotPassword,
  register,
  resendVerification,
  resetPassword,
  verifyEmail,
} from '../controllers/authController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { trustedOrigin } from '../middleware/trustedOrigin.js';

const router = Router();
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  return next();
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts; try again later', errors: [] },
});
const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many refresh attempts; try again later', errors: [] },
});
const verifyEmailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many verification attempts; try again later', errors: [] },
});
const resendVerificationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many resend attempts; try again later', errors: [] },
});
const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many password recovery requests; try again later', errors: [] },
});
const resetPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many password reset attempts; try again later', errors: [] },
});

router.post('/register', register);
router.post('/verify-email', verifyEmailLimiter, verifyEmail);
router.post('/resend-verification', trustedOrigin, resendVerificationLimiter, resendVerification);
router.post('/forgot-password', trustedOrigin, forgotPasswordLimiter, forgotPassword);
router.post('/reset-password', trustedOrigin, resetPasswordLimiter, resetPassword);
router.post('/login', trustedOrigin, loginLimiter, login);
router.post('/refresh', trustedOrigin, refreshLimiter, refresh);
router.post('/logout', trustedOrigin, logout);
router.post('/logout-all', trustedOrigin, authenticate, logoutAll);

export default router;
