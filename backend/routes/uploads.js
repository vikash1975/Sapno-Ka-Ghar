const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const {
  uploadPropertyImages,
  uploadSingleImage,
  deletePropertyImage,
  reorderPropertyImages,
  setMainImage,
  getOptimizedImageUrl
} = require('../controllers/uploadController');
const { protect, authorize } = require('../middleware/auth');
const { uploadMultiple, uploadSingle } = require('../utils/cloudinary');

const router = express.Router();

// @route   POST /api/uploads/property-images
// @desc    Upload multiple property images
// @access   Private (Agent/Admin only)
router.post('/property-images', 
  protect,
  authorize('agent', 'admin'),
  uploadMultiple,
  uploadPropertyImages
);

// @route   POST /api/uploads/single-image
// @desc    Upload single property image
// @access   Private (Agent/Admin only)
router.post('/single-image',
  protect,
  authorize('agent', 'admin'),
  uploadSingle,
  uploadSingleImage
);

// @route   DELETE /api/uploads/property/:propertyId/image/:imageId
// @desc    Delete property image
// @access   Private (Agent/Admin only)
router.delete('/property/:propertyId/image/:imageId', [
  protect,
  authorize('agent', 'admin'),
  param('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID'),
  param('imageId')
    .isMongoId()
    .withMessage('Invalid image ID')
], deletePropertyImage);

// @route   PUT /api/uploads/property/:propertyId/reorder-images
// @desc    Reorder property images
// @access   Private (Agent/Admin only)
router.put('/property/:propertyId/reorder-images', [
  protect,
  authorize('agent', 'admin'),
  param('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID'),
  body('imageOrders')
    .isArray()
    .withMessage('Image orders must be an array'),
  body('imageOrders.*.imageId')
    .isMongoId()
    .withMessage('Invalid image ID in orders'),
  body('imageOrders.*.order')
    .isInt({ min: 0 })
    .withMessage('Order must be a non-negative integer')
], reorderPropertyImages);

// @route   PUT /api/uploads/property/:propertyId/set-main/:imageId
// @desc    Set main property image
// @access   Private (Agent/Admin only)
router.put('/property/:propertyId/set-main/:imageId', [
  protect,
  authorize('agent', 'admin'),
  param('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID'),
  param('imageId')
    .isMongoId()
    .withMessage('Invalid image ID')
], setMainImage);

// @route   GET /api/uploads/optimize
// @desc    Get optimized image URL
// @access   Public
router.get('/optimize', [
  query('url')
    .isURL()
    .withMessage('Valid image URL is required'),
  query('width')
    .optional()
    .isInt({ min: 1, max: 4000 })
    .withMessage('Width must be between 1 and 4000'),
  query('height')
    .optional()
    .isInt({ min: 1, max: 4000 })
    .withMessage('Height must be between 1 and 4000'),
  query('quality')
    .optional()
    .isIn(['auto', 'low', 'good', 'better', 'best'])
    .withMessage('Quality must be auto, low, good, better, or best'),
  query('format')
    .optional()
    .isIn(['auto', 'webp', 'avif', 'jpg', 'png'])
    .withMessage('Format must be auto, webp, avif, jpg, or png'),
  query('crop')
    .optional()
    .isIn(['fill', 'fit', 'crop', 'scale', 'thumb'])
    .withMessage('Crop must be fill, fit, crop, scale, or thumb')
], getOptimizedImageUrl);

module.exports = router;
