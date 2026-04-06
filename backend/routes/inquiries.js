const express = require('express');
const { body, validationResult } = require('express-validator');
const {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  getInquiryStats
} = require('../controllers/inquiryController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/inquiries
// @desc    Create a new property inquiry
// @access   Public
router.post('/', [
  body('property')
    .notEmpty()
    .withMessage('Property ID is required')
    .isMongoId()
    .withMessage('Invalid property ID'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters'),
  body('preferredDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid date'),
  body('preferredTime')
    .optional()
    .isIn(['Morning', 'Afternoon', 'Evening'])
    .withMessage('Invalid preferred time'),
  body('budget')
    .optional()
    .isNumeric()
    .withMessage('Budget must be a number'),
  body('financing')
    .optional()
    .isIn(['Cash', 'Mortgage', 'To be determined'])
    .withMessage('Invalid financing option'),
  body('moveInDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid move-in date'),
  body('source')
    .optional()
    .isIn(['Website', 'Zillow', 'Realtor.com', 'Social Media', 'Referral', 'Advertisement', 'Other'])
    .withMessage('Invalid source'),
  body('urgency')
    .optional()
    .isIn(['Low', 'Medium', 'High', 'Urgent'])
    .withMessage('Invalid urgency level')
], createInquiry);

// @route   GET /api/inquiries
// @desc    Get all inquiries (for agents/admins)
// @access   Private (Agent or Admin only)
router.get('/', protect, getInquiries);

// @route   GET /api/inquiries/:id
// @desc    Get single inquiry by ID
// @access   Private (Agent or Admin only)
router.get('/:id', protect, getInquiryById);

// @route   PUT /api/inquiries/:id/status
// @desc    Update inquiry status
// @access   Private (Agent or Admin only)
router.put('/:id/status', protect, [
  body('status')
    .isIn(['New', 'Contacted', 'Scheduled', 'Completed', 'Closed'])
    .withMessage('Invalid status'),
  body('note')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Note cannot exceed 500 characters')
], updateInquiryStatus);

// @route   GET /api/inquiries/stats
// @desc    Get inquiry statistics
// @access   Private (Agent or Admin only)
router.get('/stats', protect, getInquiryStats);

module.exports = router;
