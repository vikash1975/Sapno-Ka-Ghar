const Property = require('../models/Property');
const { validationResult } = require('express-validator');
const { deleteImage } = require('../utils/cloudinary');

// Create new property
const createProperty = async (req, res) => {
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

    const propertyData = req.body;

    // Create property
    const property = await Property.create(propertyData);

    // Populate agent info
    await property.populate('agent', 'name email phone company license');

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Create property error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating property',
      error: error.message
    });
  }
};

// Update property
const updateProperty = async (req, res) => {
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

    const { id } = req.params;
    const updateData = req.body;

    const property = await Property.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('agent', 'name email phone company license');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    res.json({
      success: true,
      message: 'Property updated successfully',
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Update property error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating property',
      error: error.message
    });
  }
};

// Delete property
const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Delete all associated images from Cloudinary
    if (property.images && property.images.length > 0) {
      const deletePromises = property.images.map(async (image) => {
        if (image.publicId) {
          return deleteImage(image.publicId);
        }
        return Promise.resolve();
      });

      await Promise.all(deletePromises);
    }

    // Delete property from database
    await Property.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    console.error('Delete property error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting property',
      error: error.message
    });
  }
};

// Get all properties (admin view - includes inactive)
const getAllProperties = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      search,
      city,
      region,
      category,
      type,
      status,
      featured,
      isActive,
      sortBy = 'publishedAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filters
    let query = {};

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Location filters
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (region) query['location.region'] = new RegExp(region, 'i');
    if (category) query.category = category;
    if (type) query.type = type;
    if (status) query.status = status;
    if (featured !== undefined) query.featured = featured === 'true';
    if (isActive !== undefined) query.isActive = isActive === 'true';

    // Apply sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Apply pagination
    const skip = (page - 1) * limit;

    const [properties, total] = await Promise.all([
      Property.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('agent', 'name email phone company')
        .lean(),
      Property.countDocuments(query)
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
    console.error('Get all properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching properties',
      error: error.message
    });
  }
};

// Get property statistics
const getPropertyStats = async (req, res) => {
  try {
    const stats = await Promise.all([
      Property.countDocuments(),
      Property.countDocuments({ status: 'Available' }),
      Property.countDocuments({ status: 'Sold' }),
      Property.countDocuments({ status: 'Pending' }),
      Property.countDocuments({ featured: true }),
      Property.countDocuments({ isActive: false }),
      Property.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Property.aggregate([
        { $group: { _id: '$type', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Property.aggregate([
        { $group: { _id: null, avgPrice: { $avg: '$price' }, minPrice: { $min: '$price' }, maxPrice: { $max: '$price' } } }
      ])
    ]);

    const [
      total,
      available,
      sold,
      pending,
      featured,
      inactive,
      categoryStats,
      typeStats,
      priceStats
    ] = stats;

    res.json({
      success: true,
      data: {
        overview: {
          total,
          available,
          sold,
          pending,
          featured,
          inactive
        },
        categories: categoryStats,
        types: typeStats,
        pricing: priceStats[0] || { avgPrice: 0, minPrice: 0, maxPrice: 0 }
      }
    });
  } catch (error) {
    console.error('Get property stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching property statistics',
      error: error.message
    });
  }
};

// Toggle property status (active/inactive)
const togglePropertyStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    property.isActive = !property.isActive;
    await property.save();

    res.json({
      success: true,
      message: `Property ${property.isActive ? 'activated' : 'deactivated'} successfully`,
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Toggle property status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error toggling property status',
      error: error.message
    });
  }
};

// Toggle featured status
const toggleFeaturedStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    property.featured = !property.featured;
    await property.save();

    res.json({
      success: true,
      message: `Property ${property.featured ? 'added to' : 'removed from'} featured list`,
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Toggle featured status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error toggling featured status',
      error: error.message
    });
  }
};

// Bulk update properties
const bulkUpdateProperties = async (req, res) => {
  try {
    const { propertyIds, updateData } = req.body;

    if (!propertyIds || !Array.isArray(propertyIds) || propertyIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Property IDs array is required'
      });
    }

    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Update data is required'
      });
    }

    const result = await Property.updateMany(
      { _id: { $in: propertyIds } },
      updateData,
      { runValidators: true }
    );

    res.json({
      success: true,
      message: `Updated ${result.modifiedCount} properties successfully`,
      data: {
        matched: result.matchedCount,
        modified: result.modifiedCount
      }
    });
  } catch (error) {
    console.error('Bulk update properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Error bulk updating properties',
      error: error.message
    });
  }
};

// Bulk delete properties
const bulkDeleteProperties = async (req, res) => {
  try {
    const { propertyIds } = req.body;

    if (!propertyIds || !Array.isArray(propertyIds) || propertyIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Property IDs array is required'
      });
    }

    // Get all properties to delete their images
    const properties = await Property.find({ _id: { $in: propertyIds } });

    // Delete all associated images from Cloudinary
    const deleteImagePromises = [];
    properties.forEach(property => {
      if (property.images && property.images.length > 0) {
        property.images.forEach(image => {
          if (image.publicId) {
            deleteImagePromises.push(deleteImage(image.publicId));
          }
        });
      }
    });

    await Promise.all(deleteImagePromises);

    // Delete properties from database
    const result = await Property.deleteMany({ _id: { $in: propertyIds } });

    res.json({
      success: true,
      message: `Deleted ${result.deletedCount} properties successfully`,
      data: {
        deleted: result.deletedCount
      }
    });
  } catch (error) {
    console.error('Bulk delete properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Error bulk deleting properties',
      error: error.message
    });
  }
};

module.exports = {
  createProperty,
  updateProperty,
  deleteProperty,
  getAllProperties,
  getPropertyStats,
  togglePropertyStatus,
  toggleFeaturedStatus,
  bulkUpdateProperties,
  bulkDeleteProperties
};
