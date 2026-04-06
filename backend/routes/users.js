const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getDashboard,
  getProfile,
  updateProfile,
  changePassword,
  updatePreferences,
  addToSearchHistory,
  removeFromSearchHistory,
  getFavorites,
  getUserInquiries,
  deleteAccount
} = require('../controllers/userController');

const router = express.Router();

// @route   GET /api/users/dashboard
// @desc    Get user dashboard data
// @access   Private
router.get('/dashboard', protect, getDashboard);

// @route   GET /api/users/profile
// @desc    Get user profile
// @access   Private
router.get('/profile', protect, getProfile);

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access   Private
router.put('/profile', protect, updateProfile);

// @route   PUT /api/users/change-password
// @desc    Change user password
// @access   Private
router.put('/change-password', protect, changePassword);

// @route   PUT /api/users/preferences
// @desc    Update user preferences
// @access   Private
router.put('/preferences', protect, updatePreferences);

// @route   POST /api/users/search-history
// @desc    Add search to user history
// @access   Private
router.post('/search-history', protect, addToSearchHistory);

// @route   DELETE /api/users/search-history/:searchId
// @desc    Remove search from user history
// @access   Private
router.delete('/search-history/:searchId', protect, removeFromSearchHistory);

// @route   GET /api/users/favorites
// @desc    Get user's favorite properties
// @access   Private
router.get('/favorites', protect, getFavorites);

// @route   GET /api/users/inquiries
// @desc    Get user's inquiries
// @access   Private
router.get('/inquiries', protect, getUserInquiries);

// @route   DELETE /api/users/account
// @desc    Delete user account
// @access   Private
router.delete('/account', protect, deleteAccount);

module.exports = router;
