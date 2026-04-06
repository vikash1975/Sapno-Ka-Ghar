const express = require('express');
const { body, validationResult } = require('express-validator');
const {
  sendWelcomeEmail,
  sendInquiryEmail,
  sendPriceDropEmail,
  sendNewPropertyEmail,
  sendPasswordResetEmail,
  sendCustomEmailHandler,
  sendBulkEmails,
  verifyEmailConfiguration
} = require('../controllers/emailController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/emails/welcome
// @desc    Send welcome email
// @access   Private (Admin only)
router.post('/welcome', [
  protect,
  authorize('admin'),
  body('userId')
    .isMongoId()
    .withMessage('Invalid user ID')
], sendWelcomeEmail);

// @route   POST /api/emails/inquiry
// @desc    Send inquiry confirmation email
// @access   Private (Admin/Agent only)
router.post('/inquiry', [
  protect,
  authorize('admin', 'agent'),
  body('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
  body('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID')
], sendInquiryEmail);

// @route   POST /api/emails/price-drop
// @desc    Send price drop alert email
// @access   Private (Admin only)
router.post('/price-drop', [
  protect,
  authorize('admin'),
  body('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
  body('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID'),
  body('oldPrice')
    .isNumeric()
    .withMessage('Old price must be a number'),
  body('newPrice')
    .isNumeric()
    .withMessage('New price must be a number')
], sendPriceDropEmail);

// @route   POST /api/emails/new-property
// @desc    Send new property alert email
// @access   Private (Admin only)
router.post('/new-property', [
  protect,
  authorize('admin'),
  body('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
  body('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID')
], sendNewPropertyEmail);

// @route   POST /api/emails/password-reset
// @desc    Send password reset email
// @access   Public
router.post('/password-reset', [
  body('email')
    .isEmail()
    .withMessage('Valid email is required'),
  body('resetToken')
    .isLength({ min: 20 })
    .withMessage('Valid reset token is required')
], sendPasswordResetEmail);

// @route   POST /api/emails/custom
// @desc    Send custom email
// @access   Private (Admin only)
router.post('/custom', [
  protect,
  authorize('admin'),
  body('to')
    .isEmail()
    .withMessage('Valid recipient email is required'),
  body('subject')
    .isLength({ min: 1, max: 100 })
    .withMessage('Subject must be between 1 and 100 characters'),
  body('html')
    .isLength({ min: 1 })
    .withMessage('HTML content is required')
], sendCustomEmailHandler);

// @route   POST /api/emails/bulk
// @desc    Send bulk emails
// @access   Private (Admin only)
router.post('/bulk', [
  protect,
  authorize('admin'),
  body('template')
    .isIn(['welcome', 'inquiry', 'priceDrop', 'newProperty', 'passwordReset'])
    .withMessage('Invalid email template'),
  body('userIds')
    .isArray({ min: 1 })
    .withMessage('User IDs must be a non-empty array'),
  body('userIds.*')
    .isMongoId()
    .withMessage('Invalid user ID in array')
], sendBulkEmails);

// @route   GET /api/emails/verify-config
// @desc    Verify email configuration
// @access   Private (Admin only)
router.get('/verify-config', [
  protect,
  authorize('admin')
], verifyEmailConfiguration);

module.exports = router;
