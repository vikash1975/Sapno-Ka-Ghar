const Booking = require('../models/Booking');
const Property = require('../models/Property');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// Create new booking
const createBooking = async (req, res) => {
  try {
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
      bookingType,
      amount,
      paymentMethod,
      scheduledDate,
      scheduledTime,
      notes,
      priority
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
        message: 'Property is not available for booking'
      });
    }

    // Create booking
    const booking = await Booking.create({
      property,
      buyer: req.user.id,
      agent: propertyDoc.agent._id || req.user.id,
      bookingType,
      amount,
      paymentMethod,
      scheduledDate,
      scheduledTime,
      notes,
      priority
    });

    // Populate related data
    await booking.populate([
      { path: 'buyer', select: 'name email phone' },
      { path: 'agent', select: 'name email phone' },
      { path: 'property', select: 'title price location images' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
};

// Get all bookings (admin view)
const getAllBookings = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      bookingType,
      priority,
      propertyId,
      agentId,
      buyerId,
      sortBy = 'scheduledDate',
      sortOrder = 'asc',
      startDate,
      endDate
    } = req.query;

    // Build filters
    let query = {};
    
    if (status) query.status = status;
    if (bookingType) query.bookingType = bookingType;
    if (priority) query.priority = priority;
    if (propertyId) query.property = propertyId;
    if (agentId) query.agent = agentId;
    if (buyerId) query.buyer = buyerId;
    
    if (startDate || endDate) {
      query.scheduledDate = {};
      if (startDate) query.scheduledDate.$gte = new Date(startDate);
      if (endDate) query.scheduledDate.$lte = new Date(endDate);
    }

    // Apply sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Apply pagination
    const skip = (page - 1) * limit;

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('buyer', 'name email phone')
        .populate('agent', 'name email phone')
        .populate('property', 'title price location images')
        .lean(),
      Booking.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: {
        bookings,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
};

// Get booking by ID
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('buyer', 'name email phone address')
      .populate('agent', 'name email phone company')
      .populate('property', 'title price location images specifications');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: { booking }
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
};

// Update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { status, notes, followUpDate, followUpNotes } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        status,
        notes,
        followUpDate,
        followUpNotes,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    ).populate('buyer agent property');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // If booking is confirmed, update property status if needed
    if (status === 'Completed' && booking.bookingType !== 'Site Visit') {
      await Property.findByIdAndUpdate(booking.property._id, {
        status: 'Sold',
        soldAt: new Date()
      });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating booking status',
      error: error.message
    });
  }
};

// Update payment status
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus, amount, paymentMethod } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        paymentStatus,
        amount: amount || undefined,
        paymentMethod: paymentMethod || undefined,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    ).populate('buyer agent property');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating payment status',
      error: error.message
    });
  }
};

// Get booking statistics
const getBookingStats = async (req, res) => {
  try {
    const {
      startDate,
      endDate,
      agentId,
      propertyId
    } = req.query;

    let filters = {};
    
    if (startDate || endDate) {
      filters.createdAt = {};
      if (startDate) filters.createdAt.$gte = new Date(startDate);
      if (endDate) filters.createdAt.$lte = new Date(endDate);
    }
    
    if (agentId) filters.agent = agentId;
    if (propertyId) filters.property = propertyId;

    const stats = await Booking.getStats(filters);

    // Additional stats
    const [
      recentBookings,
      upcomingBookings,
      bookingsByType,
      bookingsByStatus,
      topProperties,
      topAgents
    ] = await Promise.all([
      Booking.find(filters)
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('buyer', 'name')
        .populate('property', 'title')
        .lean(),
      
      Booking.find({
        ...filters,
        status: { $in: ['Pending', 'Confirmed'] },
        scheduledDate: { $gte: new Date() }
      })
      .sort({ scheduledDate: 1 })
      .limit(10)
      .populate('buyer', 'name')
      .populate('property', 'title')
      .lean(),
      
      Booking.aggregate([
        { $match: filters },
        { $group: { _id: '$bookingType', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      
      Booking.aggregate([
        { $match: filters },
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      
      Booking.aggregate([
        { $match: filters },
        { $group: { _id: '$property', count: { $sum: 1 }, totalAmount: { $sum: '$amount' } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
        { $lookup: { from: 'properties', localField: '_id', foreignField: '_id', as: 'property' } },
        { $unwind: '$property' }
      ]),
      
      Booking.aggregate([
        { $match: filters },
        { $group: { _id: '$agent', count: { $sum: 1 }, totalAmount: { $sum: '$amount' } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
        { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'agent' } },
        { $unwind: '$agent' }
      ])
    ]);

    res.json({
      success: true,
      data: {
        overview: stats,
        recentBookings,
        upcomingBookings,
        bookingsByType,
        bookingsByStatus,
        topProperties,
        topAgents
      }
    });
  } catch (error) {
    console.error('Get booking stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching booking statistics',
      error: error.message
    });
  }
};

// Get user's bookings
const getUserBookings = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    let query = { buyer: req.user.id };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('property', 'title price location images')
      .populate('agent', 'name email phone')
      .lean();

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: {
        bookings,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user bookings',
      error: error.message
    });
  }
};

// Delete booking
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking deleted successfully'
    });
  } catch (error) {
    console.error('Delete booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting booking',
      error: error.message
    });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  updatePaymentStatus,
  getBookingStats,
  getUserBookings,
  deleteBooking
};
