const Property = require('../models/Property');
const { validationResult } = require('express-validator');

// Get all properties with filtering and pagination
const getProperties = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      page = 1,
      limit = 12,
      search,
      city,
      region,
      category,
      type,
      minPrice,
      maxPrice,
      minBedrooms,
      minBathrooms,
      minSqft,
      featured,
      sortBy = 'publishedAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filters
    const filters = {
      search,
      city,
      region,
      category,
      type,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      minBedrooms: minBedrooms ? Number(minBedrooms) : undefined,
      minBathrooms: minBathrooms ? Number(minBathrooms) : undefined,
      minSqft: minSqft ? Number(minSqft) : undefined,
      featured
    };

    // Get properties
    let query = Property.searchProperties(filters);

    // Apply sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    // Apply pagination
    const skip = (page - 1) * limit;
    
    const [properties, total] = await Promise.all([
      query
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('agent', 'name email phone')
        .lean(),
      Property.countDocuments(query.getQuery())
    ]);

    res.json({
      success: true,
      data: {
        properties,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get featured properties
const getFeaturedProperties = async (req, res) => {
  try {
    const { limit = 6 } = req.query;
    
    const properties = await Property.findFeatured(parseInt(limit))
      .populate('agent', 'name email phone')
      .lean();

    res.json({
      success: true,
      data: {
        properties
      }
    });
  } catch (error) {
    console.error('Get featured properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get search suggestions
const getSearchSuggestions = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 2) {
      return res.json({
        success: true,
        data: {
          suggestions: []
        }
      });
    }

    const suggestions = await Property.aggregate([
      {
        $match: {
          $and: [
            { isActive: true },
            { status: 'Available' },
            {
              $or: [
                { title: { $regex: q, $options: 'i' } },
                { 'location.city': { $regex: q, $options: 'i' } },
                { 'location.region': { $regex: q, $options: 'i' } },
                { category: { $regex: q, $options: 'i' } }
              ]
            }
          ]
        }
      },
      {
        $project: {
          title: 1,
          'location.city': 1,
          'location.region': 1,
          category: 1,
          score: {
            $add: [
              { $cond: [{ $regexMatch: { input: '$title', regex: q, options: 'i' } }, 10, 0] },
              { $cond: [{ $regexMatch: { input: '$location.city', regex: q, options: 'i' } }, 5, 0] },
              { $cond: [{ $regexMatch: { input: '$location.region', regex: q, options: 'i' } }, 3, 0] },
              { $cond: [{ $regexMatch: { input: '$category', regex: q, options: 'i' } }, 2, 0] }
            ]
          }
        }
      },
      { $sort: { score: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        suggestions
      }
    });
  } catch (error) {
    console.error('Search suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get single property by ID
const getPropertyById = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email phone company license')
      .lean();

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    if (!property.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Property is not available'
      });
    }

    // Increment view count
    await Property.findByIdAndUpdate(req.params.id, {
      $inc: { views: 1 }
    });

    res.json({
      success: true,
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Get property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get single property by slug
const getPropertyBySlug = async (req, res) => {
  try {
    const property = await Property.findOne({ slug: req.params.slug })
      .populate('agent', 'name email phone company license')
      .lean();

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    if (!property.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Property is not available'
      });
    }

    // Increment view count
    await Property.findByIdAndUpdate(property._id, {
      $inc: { views: 1 }
    });

    res.json({
      success: true,
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Get property by slug error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get properties near coordinates
const getNearbyProperties = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { lat, lng } = req.params;
    const { radius = 25, limit = 10 } = req.query;

    const properties = await Property.find({
      isActive: true,
      status: 'Available',
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: radius * 1609.34 // Convert miles to meters
        }
      }
    })
    .limit(parseInt(limit))
    .populate('agent', 'name email phone')
    .lean();

    res.json({
      success: true,
      data: {
        properties,
        center: { lat: parseFloat(lat), lng: parseFloat(lng) },
        radius: parseFloat(radius)
      }
    });
  } catch (error) {
    console.error('Get nearby properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get all property categories
const getCategories = async (req, res) => {
  try {
    const categories = await Property.distinct('category');
    
    res.json({
      success: true,
      data: {
        categories
      }
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get all property types
const getTypes = async (req, res) => {
  try {
    const types = await Property.distinct('type');
    
    res.json({
      success: true,
      data: {
        types
      }
    });
  } catch (error) {
    console.error('Get types error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get all available locations
const getLocations = async (req, res) => {
  try {
    const locations = await Property.aggregate([
      { $match: { isActive: true, status: 'Available' } },
      {
        $group: {
          _id: null,
          cities: { $addToSet: '$location.city' },
          regions: { $addToSet: '$location.region' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        cities: locations[0]?.cities || [],
        regions: locations[0]?.regions || []
      }
    });
  } catch (error) {
    console.error('Get locations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  getProperties,
  getFeaturedProperties,
  getSearchSuggestions,
  getPropertyById,
  getPropertyBySlug,
  getNearbyProperties,
  getCategories,
  getTypes,
  getLocations
};
