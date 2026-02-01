const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const validationHandler = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg, errors: errors.array() });
  }
  next();
};

router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }).withMessage('Name too long'),
  ],
  validationHandler,
  async (req, res) => {
    try {
      const { email, password, name } = req.body;
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }
      const user = await User.create({ email, password, name });
      const token = signToken(user._id);
      res.status(201).json({
        success: true,
        token,
        user: { id: user._id, email: user.email, name: user.name, verified: user.verified },
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message || 'Registration failed' });
    }
  }
);

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validationHandler,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      const token = signToken(user._id);
      res.json({
        success: true,
        token,
        user: { id: user._id, email: user.email, name: user.name, verified: user.verified },
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message || 'Login failed' });
    }
  }
);

router.get('/me', protect, async (req, res) => {
  const u = req.user;
  res.json({
    success: true,
    user: { id: u._id, email: u.email, name: u.name, verified: u.verified },
  });
});

module.exports = router;
