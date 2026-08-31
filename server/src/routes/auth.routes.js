const express = require('express');
const { register, login, googleAuth, getMe, logout } = require('../controllers/auth.controller');
const { registerSchema, loginSchema } = require('../utils/validators/authValidator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimits');

const router = express.Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/google', authLimiter, googleAuth);
router.get('/me', protect, getMe);
router.post('/logout', logout);

module.exports = router;
