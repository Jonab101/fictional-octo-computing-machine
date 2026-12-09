import AuthSession from '../models/AuthSession.js';
import User from '../models/User.js';
import { verifyAccessToken } from '../utils/authTokens.js';
import { toSafeUserProfile } from '../utils/userResponse.js';

function unauthorized(res) {
  return res.status(401).json({
    success: false,
    message: 'Authentication required',
    errors: [],
  });
}

export async function authenticate(req, res, next) {
  const authorization = req.get('authorization') || '';
  const match = /^Bearer\s+(.+)$/i.exec(authorization);
  if (!match) return unauthorized(res);

  let payload;
  try {
    payload = verifyAccessToken(match[1]);
  } catch {
    return unauthorized(res);
  }

  if (!payload || typeof payload.sub !== 'string' || typeof payload.sid !== 'string') {
    return unauthorized(res);
  }

  try {
    const session = await AuthSession.findOne({
      _id: payload.sid,
      user: payload.sub,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    }).select('_id').lean();
    if (!session) return unauthorized(res);

    const user = await User.findById(payload.sub)
      .select('_id accountType firstName lastName email phoneNumber profileImage createdAt role accountStatus')
      .lean();

    if (!user || user.accountStatus !== 'ACTIVE') {
      await AuthSession.updateOne({ _id: payload.sid, revokedAt: null }, {
        $set: { revokedAt: new Date(), revokedReason: 'ACCOUNT_DISABLED' },
      });
      return unauthorized(res);
    }

    req.auth = Object.freeze({ userId: user._id.toString(), role: user.role });
    req.safeUser = toSafeUserProfile(user);
    return next();
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Authentication is temporarily unavailable',
      errors: [],
    });
  }
}
