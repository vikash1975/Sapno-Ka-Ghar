const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: [true, 'Property ID is required']
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Buyer ID is required']
  },
  bookingType: {
    type: String,
    enum: ['Site Visit', 'Token Amount', 'Full Payment', 'EMI Booking'],
    default: 'Site Visit'
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
    default: 'Pending'
  },
  amount: {
    type: Number,
    required: function() {
      return this.bookingType !== 'Site Visit';
    }
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Bank Transfer', 'Credit Card', 'Debit Card', 'EMI', 'Loan'],
    required: function() {
      return this.bookingType !== 'Site Visit';
    }
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Partial', 'Completed', 'Failed'],
    default: function() {
      return this.bookingType === 'Site Visit' ? 'Completed' : 'Pending';
    }
  },
  scheduledDate: {
    type: Date,
    required: [true, 'Scheduled date is required']
  },
  scheduledTime: {
    type: String,
    required: [true, 'Scheduled time is required']
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  documents: [{
    type: String, // URLs to uploaded documents
    required: false
  }],
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Agent ID is required']
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  followUpDate: {
    type: Date
  },
  followUpNotes: {
    type: String,
    maxlength: [300, 'Follow-up notes cannot exceed 300 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for formatted amount
bookingSchema.virtual('formattedAmount').get(function() {
  if (!this.amount) return 'N/A';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(this.amount);
});

// Virtual for booking duration
bookingSchema.virtual('bookingDuration').get(function() {
  if (!this.scheduledDate) return null;
  const now = new Date();
  const scheduled = new Date(this.scheduledDate);
  const diffTime = scheduled - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'Overdue';
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return `${diffDays} days`;
});

// Indexes for better performance
bookingSchema.index({ property: 1, status: 1 });
bookingSchema.index({ buyer: 1 });
bookingSchema.index({ agent: 1 });
bookingSchema.index({ scheduledDate: 1 });
bookingSchema.index({ status: 1, priority: 1 });
bookingSchema.index({ createdAt: -1 });

// Pre-save middleware
bookingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to find bookings by property
bookingSchema.statics.findByProperty = function(propertyId, filters = {}) {
  const query = { property: propertyId, ...filters };
  return this.find(query)
    .populate('buyer', 'name email phone')
    .populate('agent', 'name email')
    .populate('property', 'title price location')
    .sort({ scheduledDate: 1 });
};

// Static method to find bookings by buyer
bookingSchema.statics.findByBuyer = function(buyerId, filters = {}) {
  const query = { buyer: buyerId, ...filters };
  return this.find(query)
    .populate('property', 'title price location images')
    .populate('agent', 'name email phone')
    .sort({ createdAt: -1 });
};

// Static method to find agent's bookings
bookingSchema.statics.findByAgent = function(agentId, filters = {}) {
  const query = { agent: agentId, ...filters };
  return this.find(query)
    .populate('buyer', 'name email phone')
    .populate('property', 'title price location')
    .sort({ scheduledDate: 1 });
};

// Static method to get booking statistics
bookingSchema.statics.getStats = async function(filters = {}) {
  const stats = await this.aggregate([
    { $match: filters },
    {
      $group: {
        _id: null,
        totalBookings: { $sum: 1 },
        pendingBookings: { $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] } },
        confirmedBookings: { $sum: { $cond: [{ $eq: ['$status', 'Confirmed'] }, 1, 0] } },
        completedBookings: { $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] } },
        cancelledBookings: { $sum: { $cond: [{ $eq: ['$status', 'Cancelled'] }, 1, 0] } },
        totalRevenue: { $sum: { $cond: [{ $eq: ['$paymentStatus', 'Completed'] }, '$amount', 0] } },
        avgBookingValue: { $avg: { $cond: [{ $eq: ['$paymentStatus', 'Completed'] }, '$amount', null] } }
      }
    }
  ]);

  return stats[0] || {
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    totalRevenue: 0,
    avgBookingValue: 0
  };
};

module.exports = mongoose.model('Booking', bookingSchema);
