const express = require('express');
const { body, validationResult } = require('express-validator');
const {
  register,
  login,
  getMe,
  updateProfile,
  updatePreferences,
  addToFavorites,
  removeFromFavorites,
  logout
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access   Public
router.post('/register', [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and number'),
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number')
], register);

// @route   POST /api/auth/login
// @desc    Login user
// @access   Public
router.post('/login', [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
], login);

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access   Private
router.get('/me', protect, getMe);

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access   Private
router.put('/profile', protect, [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number')
], updateProfile);

// @route   PUT /api/auth/preferences
// @desc    Update user preferences
// @access   Private
router.put('/preferences', protect, updatePreferences);

// @route   POST /api/auth/favorites
// @desc    Add property to favorites
// @access   Private
router.post('/favorites', protect, [
  body('propertyId')
    .notEmpty()
    .withMessage('Property ID is required')
    .isMongoId()
    .withMessage('Invalid property ID')
], addToFavorites);

// @route   DELETE /api/auth/favorites/:propertyId
// @desc    Remove property from favorites
// @access   Private
router.delete('/favorites/:propertyId', protect, removeFromFavorites);

// @route   POST /api/auth/logout
// @desc    Logout user (client-side token removal)
// @access   Private
router.post('/logout', protect, logout);

module.exports = router;
