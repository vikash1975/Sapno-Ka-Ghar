const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false // Don't include password in queries by default
  },
  avatar: {
    type: String,
    default: function() {
      // Generate avatar URL from name if not provided
      const initials = this.name ? this.name.split(' ').map(n => n[0]).join('') : 'U';
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(this.name || 'User')}&background=f2ca50&color=131313&size=128`;
    }
  },
  phone: {
    type: String,
    trim: true
  },
  membershipType: {
    type: String,
    enum: ['Standard', 'Premium', 'VIP'],
    default: 'Standard'
  },
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      newProperties: { type: Boolean, default: true },
      priceDrops: { type: Boolean, default: true }
    },
    searchHistory: [{
      location: String,
      priceRange: {
        min: Number,
        max: Number
      },
      propertyType: String,
      searchedAt: { type: Date, default: Date.now }
    }],
    favorites: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property'
    }]
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  },
  emailVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return this.name;
});

// Index for better search performance
userSchema.index({ email: 1 });
userSchema.index({ 'preferences.favorites': 1 });

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next();
  
  try {
    // Hash password with cost of 12
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Instance method to check password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Instance method to get JWT token
userSchema.methods.getSignedJwtToken = function() {
  const jwt = require('jsonwebtoken');
  return jwt.sign(
    { 
      id: this._id,
      email: this.email,
      membershipType: this.membershipType
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Static method to find user by credentials for login
userSchema.statics.findByCredentials = async function(email, password) {
  const user = await this.findOne({ email }).select('+password');
  
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  const isMatch = await user.comparePassword(password);
  
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }
  
  // Update last login
  user.lastLogin = Date.now();
  await user.save();
  
  return user;
};

module.exports = mongoose.model('User', userSchema);
