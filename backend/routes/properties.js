const express = require('express');
const { query, param, validationResult } = require('express-validator');
const {
  getProperties,
  getFeaturedProperties,
  getSearchSuggestions,
  getPropertyById,
  getPropertyBySlug,
  getNearbyProperties,
  getCategories,
  getTypes,
  getLocations
} = require('../controllers/propertyController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/properties
// @desc    Get all properties with filtering and pagination
// @access   Public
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
  query('minBedrooms')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Min bedrooms must be a non-negative integer'),
  query('minBathrooms')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Min bathrooms must be a non-negative integer'),
  query('minSqft')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Min square footage must be a non-negative integer')
], getProperties);

// @route   GET /api/properties/featured
// @desc    Get featured properties
// @access   Public
router.get('/featured', getFeaturedProperties);

// @route   GET /api/properties/search/suggestions
// @desc    Get search suggestions
// @access   Public
router.get('/search/suggestions', getSearchSuggestions);

// @route   GET /api/properties/:id
// @desc    Get single property by ID
// @access   Public
router.get('/:id', [
  param('id')
    .isMongoId()
    .withMessage('Invalid property ID')
], getPropertyById);

// @route   GET /api/properties/slug/:slug
// @desc    Get single property by slug
// @access   Public
router.get('/slug/:slug', getPropertyBySlug);

// @route   GET /api/properties/nearby/:lat/:lng
// @desc    Get properties near coordinates
// @access   Public
router.get('/nearby/:lat/:lng', [
  param('lat')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Invalid latitude'),
  param('lng')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Invalid longitude'),
  query('radius')
    .optional()
    .isFloat({ min: 1, max: 100 })
    .withMessage('Radius must be between 1 and 100 miles')
], getNearbyProperties);

// @route   GET /api/properties/categories
// @desc    Get all property categories
// @access   Public
router.get('/categories', getCategories);

// @route   GET /api/properties/types
// @desc    Get all property types
// @access   Public
router.get('/types', getTypes);

// @route   GET /api/properties/locations
// @desc    Get all available locations (cities and regions)
// @access   Public
router.get('/locations', getLocations);

module.exports = router;
