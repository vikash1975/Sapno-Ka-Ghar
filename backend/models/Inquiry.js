const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: [true, 'Property reference is required']
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email'
    ]
  },
  phone: {
    type: String,
    trim: true,
    required: [true, 'Phone number is required']
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  preferredDate: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value > new Date();
      },
      message: 'Preferred date must be in the future'
    }
  },
  preferredTime: {
    type: String,
    enum: ['Morning', 'Afternoon', 'Evening']
  },
  budget: {
    type: Number,
    min: [0, 'Budget cannot be negative']
  },
  financing: {
    type: String,
    enum: ['Cash', 'Mortgage', 'To be determined'],
    default: 'To be determined'
  },
  moveInDate: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value > new Date();
      },
      message: 'Move-in date must be in the future'
    }
  },
  source: {
    type: String,
    enum: ['Website', 'Zillow', 'Realtor.com', 'Social Media', 'Referral', 'Advertisement', 'Other'],
    default: 'Website'
  },
  urgency: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Scheduled', 'Completed', 'Closed'],
    default: 'New'
  },
  notes: [{
    content: {
      type: String,
      required: true,
      maxlength: [500, 'Note cannot exceed 500 characters']
    },
    author: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  assignedAgent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  followUpDate: Date,
  ipAddress: String,
  userAgent: String,
  isSpam: {
    type: Boolean,
    default: false
  },
  spamScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for response time
inquirySchema.virtual('responseTime').get(function() {
  if (this.status === 'New') return null;
  
  const firstNote = this.notes.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))[0];
  if (!firstNote) return null;
  
  const diffMs = new Date(firstNote.createdAt) - this.createdAt;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
  return 'Less than 1 hour';
});

// Indexes for better performance
inquirySchema.index({ property: 1 });
inquirySchema.index({ email: 1 });
inquirySchema.index({ status: 1 });
inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ followUpDate: 1 });
inquirySchema.index({ assignedAgent: 1 });

// Pre-save middleware to check for duplicate inquiries
inquirySchema.pre('save', async function(next) {
  if (this.isNew) {
    const existingInquiry = await this.constructor.findOne({
      property: this.property,
      email: this.email,
      createdAt: { 
        $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
      }
    });
    
    if (existingInquiry) {
      // Add note to existing inquiry
      existingInquiry.notes.push({
        content: 'Duplicate inquiry submitted',
        author: 'System'
      });
      await existingInquiry.save();
      
      return next(new Error('You have already inquired about this property within the last 24 hours.'));
    }
  }
  next();
});

// Static method to get inquiry statistics
inquirySchema.statics.getStats = async function(filters = {}) {
  const match = {};
  
  if (filters.startDate && filters.endDate) {
    match.createdAt = {
      $gte: new Date(filters.startDate),
      $lte: new Date(filters.endDate)
    };
  }
  
  const stats = await this.aggregate([
    { $match: match },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        new: { $sum: { $cond: [{ $eq: ['$status', 'New'] }, 1, 0] } },
        contacted: { $sum: { $cond: [{ $eq: ['$status', 'Contacted'] }, 1, 0] } },
        scheduled: { $sum: { $cond: [{ $eq: ['$status', 'Scheduled'] }, 1, 0] } },
        completed: { $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] } },
        avgResponseTime: { $avg: '$responseTime' }
      }
    }
  ]);
  
  return stats[0] || {
    total: 0,
    new: 0,
    contacted: 0,
    scheduled: 0,
    completed: 0,
    avgResponseTime: 0
  };
};

module.exports = mongoose.model('Inquiry', inquirySchema);
