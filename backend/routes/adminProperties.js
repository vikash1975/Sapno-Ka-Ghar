const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const {
  createProperty,
  updateProperty,
  deleteProperty,
  getAllProperties,
  getPropertyStats,
  togglePropertyStatus,
  toggleFeaturedStatus,
  bulkUpdateProperties,
  bulkDeleteProperties
} = require('../controllers/adminPropertyController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All admin routes require authentication and admin/agent role
router.use(protect);
router.use(authorize('admin', 'agent'));

// @route   POST /api/admin/properties
// @desc    Create new property
// @access   Private (Admin/Agent only)
router.post('/', [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),
  body('price')
    .isNumeric()
    .withMessage('Price must be a number')
    .isFloat({ min: 0 })
    .withMessage('Price cannot be negative'),
  body('location.address')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Address is required'),
  body('location.city')
    .trim()
    .isLength({ min: 1 })
    .withMessage('City is required'),
  body('location.region')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Region is required'),
  body('location.postalCode')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Postal code is required'),
  body('location.coordinates.lat')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Invalid latitude'),
  body('location.coordinates.lng')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Invalid longitude'),
  body('specs.bedrooms')
    .isInt({ min: 0 })
    .withMessage('Bedrooms must be a non-negative integer'),
  body('specs.bathrooms')
    .isInt({ min: 0 })
    .withMessage('Bathrooms must be a non-negative integer'),
  body('specs.sqft')
    .isInt({ min: 0 })
    .withMessage('Square footage must be a non-negative integer'),
  body('category')
    .isIn(['Modernist', 'Brutalist', 'Classic', 'Contemporary', 'Mediterranean', 'Minimalist', 'Industrial'])
    .withMessage('Invalid property category'),
  body('type')
    .isIn(['House', 'Apartment', 'Penthouse', 'Villa', 'Estate', 'Condo', 'Townhouse', 'Loft'])
    .withMessage('Invalid property type'),
  body('agent.name')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Agent name is required'),
  body('agent.email')
    .isEmail()
    .withMessage('Valid agent email is required'),
  body('agent.phone')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Agent phone is required')
], createProperty);

// @route   GET /api/admin/properties
// @desc    Get all properties (admin view)
// @access   Private (Admin/Agent only)
router.get('/', [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('minPrice')
    .optional()
    .isNumeric()
    .withMessage('Min price must be a number'),
  query('maxPrice')
    .optional()
    .isNumeric()
    .withMessage('Max price must be a number'),
  query('featured')
    .optional()
    .isBoolean()
    .withMessage('Featured must be a boolean'),
  query('isActive')
    .optional()
    .isBoolean()
    .withMessage('Is active must be a boolean')
], getAllProperties);

// @route   GET /api/admin/properties/stats
// @desc    Get property statistics
// @access   Private (Admin only)
router.get('/stats', authorize('admin'), getPropertyStats);

// @route   PUT /api/admin/properties/:id
// @desc    Update property
// @access   Private (Admin/Agent only)
router.put('/:id', [
  param('id')
    .isMongoId()
    .withMessage('Invalid property ID'),
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),
  body('price')
    .optional()
    .isNumeric()
    .withMessage('Price must be a number')
    .isFloat({ min: 0 })
    .withMessage('Price cannot be negative'),
  body('specs.bedrooms')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Bedrooms must be a non-negative integer'),
  body('specs.bathrooms')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Bathrooms must be a non-negative integer'),
  body('specs.sqft')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Square footage must be a non-negative integer')
], updateProperty);

// @route   DELETE /api/admin/properties/:id
// @desc    Delete property
// @access   Private (Admin only)
router.delete('/:id', [
  param('id')
    .isMongoId()
    .withMessage('Invalid property ID')
], authorize('admin'), deleteProperty);

// @route   PUT /api/admin/properties/:id/toggle-status
// @desc    Toggle property active status
// @access   Private (Admin only)
router.put('/:id/toggle-status', [
  param('id')
    .isMongoId()
    .withMessage('Invalid property ID')
], authorize('admin'), togglePropertyStatus);

// @route   PUT /api/admin/properties/:id/toggle-featured
// @desc    Toggle property featured status
// @access   Private (Admin only)
router.put('/:id/toggle-featured', [
  param('id')
    .isMongoId()
    .withMessage('Invalid property ID')
], authorize('admin'), toggleFeaturedStatus);

// @route   PUT /api/admin/properties/bulk-update
// @desc    Bulk update properties
// @access   Private (Admin only)
router.put('/bulk-update', [
  body('propertyIds')
    .isArray({ min: 1 })
    .withMessage('Property IDs must be a non-empty array'),
  body('propertyIds.*')
    .isMongoId()
    .withMessage('Invalid property ID in array'),
  body('updateData')
    .isObject()
    .withMessage('Update data must be an object')
], authorize('admin'), bulkUpdateProperties);

// @route   DELETE /api/admin/properties/bulk-delete
// @desc    Bulk delete properties
// @access   Private (Admin only)
router.delete('/bulk-delete', [
  body('propertyIds')
    .isArray({ min: 1 })
    .withMessage('Property IDs must be a non-empty array'),
  body('propertyIds.*')
    .isMongoId()
    .withMessage('Invalid property ID in array')
], authorize('admin'), bulkDeleteProperties);

module.exports = router;
