const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  updatePaymentStatus,
  getBookingStats,
  getUserBookings,
  deleteBooking
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create new booking
// @access   Private
router.post('/', [
  protect,
  body('property')
    .isMongoId()
    .withMessage('Valid property ID is required'),
  body('bookingType')
    .isIn(['Site Visit', 'Token Amount', 'Full Payment', 'EMI Booking'])
    .withMessage('Invalid booking type'),
  body('amount')
    .optional()
    .isNumeric()
    .withMessage('Amount must be a number')
    .isFloat({ min: 0 })
    .withMessage('Amount cannot be negative'),
  body('paymentMethod')
    .optional()
    .isIn(['Cash', 'Bank Transfer', 'Credit Card', 'Debit Card', 'EMI', 'Loan'])
    .withMessage('Invalid payment method'),
  body('scheduledDate')
    .isISO8601()
    .withMessage('Valid scheduled date is required'),
  body('scheduledTime')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Valid time format is HH:MM'),
  body('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High', 'Urgent'])
    .withMessage('Invalid priority level'),
  body('notes')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], createBooking);

// @route   GET /api/bookings
// @desc    Get all bookings (admin view)
// @access   Private (Admin/Agent only)
router.get('/', [
  protect,
  authorize('admin', 'agent'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('status')
    .optional()
    .isIn(['Pending', 'Confirmed', 'Cancelled', 'Completed'])
    .withMessage('Invalid status'),
  query('bookingType')
    .optional()
    .isIn(['Site Visit', 'Token Amount', 'Full Payment', 'EMI Booking'])
    .withMessage('Invalid booking type'),
  query('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High', 'Urgent'])
    .withMessage('Invalid priority level'),
  query('sortBy')
    .optional()
    .isIn(['scheduledDate', 'createdAt', 'amount', 'priority'])
    .withMessage('Invalid sort field'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Sort order must be asc or desc')
], getAllBookings);

// @route   GET /api/bookings/my
// @desc    Get user's bookings
// @access   Private
router.get('/my', [
  protect,
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50'),
  query('status')
    .optional()
    .isIn(['Pending', 'Confirmed', 'Cancelled', 'Completed'])
    .withMessage('Invalid status')
], getUserBookings);

// @route   GET /api/bookings/stats
// @desc    Get booking statistics
// @access   Private (Admin/Agent only)
router.get('/stats', [
  protect,
  authorize('admin', 'agent'),
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Valid start date is required'),
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('Valid end date is required')
], getBookingStats);

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access   Private
router.get('/:id', [
  protect,
  param('id')
    .isMongoId()
    .withMessage('Invalid booking ID')
], getBookingById);

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access   Private (Admin/Agent only)
router.put('/:id/status', [
  protect,
  authorize('admin', 'agent'),
  param('id')
    .isMongoId()
    .withMessage('Invalid booking ID'),
  body('status')
    .isIn(['Pending', 'Confirmed', 'Cancelled', 'Completed'])
    .withMessage('Invalid status'),
  body('followUpDate')
    .optional()
    .isISO8601()
    .withMessage('Valid follow-up date is required'),
  body('followUpNotes')
    .optional()
    .isLength({ max: 300 })
    .withMessage('Follow-up notes cannot exceed 300 characters'),
  body('notes')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], updateBookingStatus);

// @route   PUT /api/bookings/:id/payment
// @desc    Update payment status
// @access   Private (Admin/Agent only)
router.put('/:id/payment', [
  protect,
  authorize('admin', 'agent'),
  param('id')
    .isMongoId()
    .withMessage('Invalid booking ID'),
  body('paymentStatus')
    .isIn(['Pending', 'Partial', 'Completed', 'Failed'])
    .withMessage('Invalid payment status'),
  body('amount')
    .optional()
    .isNumeric()
    .withMessage('Amount must be a number')
    .isFloat({ min: 0 })
    .withMessage('Amount cannot be negative'),
  body('paymentMethod')
    .optional()
    .isIn(['Cash', 'Bank Transfer', 'Credit Card', 'Debit Card', 'EMI', 'Loan'])
    .withMessage('Invalid payment method')
], updatePaymentStatus);

// @route   DELETE /api/bookings/:id
// @desc    Delete booking
// @access   Private (Admin only)
router.delete('/:id', [
  protect,
  authorize('admin'),
  param('id')
    .isMongoId()
    .withMessage('Invalid booking ID')
], deleteBooking);

module.exports = router;
