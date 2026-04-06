const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');
const { validationResult } = require('express-validator');

// Create a new property inquiry
const createInquiry = async (req, res) => {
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
      property,
      name,
      email,
      phone,
      message,
      preferredDate,
      preferredTime,
      budget,
      financing,
      moveInDate,
      source,
      urgency
    } = req.body;

    // Check if property exists and is available
    const propertyDoc = await Property.findById(property);
    if (!propertyDoc) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    if (propertyDoc.status !== 'Available') {
      return res.status(400).json({
        success: false,
        message: 'Property is not available for inquiries'
      });
    }

    // Get client info for spam detection
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    // Create inquiry
    const inquiry = await Inquiry.create({
      property,
      name,
      email,
      phone,
      message,
      preferredDate: preferredDate ? new Date(preferredDate) : undefined,
      preferredTime,
      budget: budget ? Number(budget) : undefined,
      financing,
      moveInDate: moveInDate ? new Date(moveInDate) : undefined,
      source,
      urgency,
      ipAddress,
      userAgent
    });

    // Update property inquiry count
    await Property.findByIdAndUpdate(property, {
      $inc: { inquiries: 1 }
    });

    // TODO: Send notification emails to agent and client
    // await sendInquiryNotifications(inquiry, propertyDoc);

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: {
        inquiry: {
          id: inquiry._id,
          name: inquiry.name,
          email: inquiry.email,
          property: propertyDoc.title,
          status: inquiry.status,
          createdAt: inquiry.createdAt
        }
      }
    });
  } catch (error) {
    console.error('Create inquiry error:', error);
    
    if (error.message === 'You have already inquired about this property within the last 24 hours.') {
      return res.status(429).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get all inquiries (for agents/admins)
const getInquiries = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      property,
      startDate,
      endDate,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Check if user is authorized to view inquiries
    if (!['Premium', 'VIP'].includes(req.user.membershipType)) {
      return res.status(403).json({
        success: false,
        message: 'Premium or VIP membership required to view inquiries'
      });
    }

    // Build filters
    const filters = {};
    
    if (status) filters.status = status;
    if (property) filters.property = property;
    
    if (startDate && endDate) {
      filters.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    // Apply pagination
    const skip = (page - 1) * limit;
    
    // Build sort
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const [inquiries, total] = await Promise.all([
      Inquiry.find(filters)
        .populate('property', 'title price images')
        .populate('assignedAgent', 'name email')
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Inquiry.countDocuments(filters)
    ]);

    res.json({
      success: true,
      data: {
        inquiries,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get inquiries error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get single inquiry by ID
const getInquiryById = async (req, res) => {
  try {
    // Check if user is authorized
    if (!['Premium', 'VIP'].includes(req.user.membershipType)) {
      return res.status(403).json({
        success: false,
        message: 'Premium or VIP membership required to view inquiries'
      });
    }

    const inquiry = await Inquiry.findById(req.params.id)
      .populate('property', 'title price images location')
      .populate('assignedAgent', 'name email phone')
      .lean();

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    res.json({
      success: true,
      data: {
        inquiry
      }
    });
  } catch (error) {
    console.error('Get inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Update inquiry status
const updateInquiryStatus = async (req, res) => {
  try {
    // Check if user is authorized
    if (!['Premium', 'VIP'].includes(req.user.membershipType)) {
      return res.status(403).json({
        success: false,
        message: 'Premium or VIP membership required to update inquiries'
      });
    }

    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { status, note } = req.body;
    
    const inquiry = await Inquiry.findById(req.params.id);
    
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    // Update inquiry
    inquiry.status = status;
    inquiry.assignedAgent = req.user._id;
    
    if (note) {
      inquiry.notes.push({
        content: note,
        author: req.user.name,
        createdAt: new Date()
      });
    }

    if (status === 'Scheduled') {
      inquiry.followUpDate = new Date();
    }

    await inquiry.save();

    res.json({
      success: true,
      message: 'Inquiry status updated successfully',
      data: {
        inquiry: {
          id: inquiry._id,
          status: inquiry.status,
          assignedAgent: req.user.name,
          notes: inquiry.notes,
          updatedAt: inquiry.updatedAt
        }
      }
    });
  } catch (error) {
    console.error('Update inquiry status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get inquiry statistics
const getInquiryStats = async (req, res) => {
  try {
    // Check if user is authorized
    if (!['Premium', 'VIP'].includes(req.user.membershipType)) {
      return res.status(403).json({
        success: false,
        message: 'Premium or VIP membership required to view statistics'
      });
    }

    const { startDate, endDate } = req.query;
    
    const stats = await Inquiry.getStats({ startDate, endDate });

    res.json({
      success: true,
      data: {
        stats
      }
    });
  } catch (error) {
    console.error('Get inquiry stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  getInquiryStats
};
