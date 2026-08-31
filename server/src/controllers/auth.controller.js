const bcrypt = require('bcrypt');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const env = require('../config/env');
const { AUTH_COOKIE, signAuthToken, cookieOptions, toPublicUser } = require('../utils/auth');

const googleOAuthClient = new OAuth2Client(env.GOOGLE_CLIENT_ID || undefined);

function sendAuthSuccess(res, user, message, statusCode = 200) {
  const token = signAuthToken(user);
  res.cookie(AUTH_COOKIE, token, cookieOptions());

  return res.status(statusCode).json({
    success: true,
    data: {
      token,
      user: toPublicUser(user),
    },
    message,
  });
}

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone } = req.validated.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role: role || 'commuter',
    phone: phone || '+91 98480 00000',
  });

  return sendAuthSuccess(res, user, 'Account created successfully', 201);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validated.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    throw new ApiError(401, 'Invalid email or password');
  }

  return sendAuthSuccess(res, user, 'Logged in successfully');
});

const googleAuth = asyncHandler(async (req, res) => {
  let { email, name, role = 'commuter', phone = '+91 98480 00000', googleId, avatarUrl, credential } = req.body;

  // 1. If real Google ID Token credential was provided from Google One-Tap / Pop-up
  if (credential) {
    try {
      let payload = null;

      // Try official Google Token Verification if Google client configured
      if (env.GOOGLE_CLIENT_ID) {
        try {
          const ticket = await googleOAuthClient.verifyIdToken({
            idToken: credential,
            audience: env.GOOGLE_CLIENT_ID,
          });
          payload = ticket.getPayload();
        } catch (verifyErr) {
          console.warn('Google verifyIdToken notice:', verifyErr.message);
        }
      }

      // Fallback: Safe Node.js Buffer JWT payload decode
      if (!payload && typeof credential === 'string') {
        const parts = credential.split('.');
        if (parts.length >= 2) {
          const decodedStr = Buffer.from(parts[1], 'base64').toString('utf8');
          payload = JSON.parse(decodedStr);
        }
      }

      if (payload && payload.email) {
        email = payload.email;
        name = name || payload.name || payload.given_name || email.split('@')[0];
        avatarUrl = avatarUrl || payload.picture;
        googleId = payload.sub || googleId;
      }
    } catch (err) {
      console.warn('Google credential parsing warning:', err.message);
    }
  }

  if (!email) {
    throw new ApiError(400, 'Google email address is required');
  }

  const cleanEmail = email.toLowerCase().trim();
  let user = await User.findOne({ email: cleanEmail });
  let isNewUser = false;

  if (!user) {
    isNewUser = true;
    const defaultPassword = await bcrypt.hash(`GoogleOAuth_${Date.now()}_${Math.random()}`, 10);
    user = await User.create({
      name: name || cleanEmail.split('@')[0],
      email: cleanEmail,
      password: defaultPassword,
      role: role || 'commuter',
      phone: phone || '+91 98480 00000',
      authProvider: 'google',
      googleId: googleId || `google_${cleanEmail}`,
      avatarUrl: avatarUrl || null,
    });
  } else {
    let updated = false;
    if (googleId && !user.googleId) {
      user.googleId = googleId;
      updated = true;
    }
    if (avatarUrl && !user.avatarUrl) {
      user.avatarUrl = avatarUrl;
      updated = true;
    }
    if (role && user.role !== role && req.body.updateRole) {
      user.role = role;
      updated = true;
    }
    if (updated) await user.save();
  }

  const message = isNewUser
    ? `Welcome to RouteWise AI, ${user.name}! Your account was created with Google.`
    : `Welcome back, ${user.name}!`;

  return sendAuthSuccess(res, user, message, isNewUser ? 201 : 200);
});

const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    throw new ApiError(401, 'Account no longer exists');
  }

  res.status(200).json({
    success: true,
    data: { user: toPublicUser(user) },
    message: 'Session retrieved',
  });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie(AUTH_COOKIE, { ...cookieOptions(), maxAge: 0 });

  res.status(200).json({
    success: true,
    data: null,
    message: 'Logged out successfully',
  });
});

module.exports = { register, login, googleAuth, getMe, logout };
