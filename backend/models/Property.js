const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Property description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  curatorNote: {
    type: String,
    maxlength: [500, 'Curator note cannot exceed 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Property price is required'],
    min: [0, 'Price cannot be negative']
  },
  originalPrice: {
    type: Number,
    min: [0, 'Original price cannot be negative']
  },
  location: {
    address: {
      type: String,
      required: [true, 'Address is required']
    },
    city: {
      type: String,
      required: [true, 'City is required']
    },
    region: {
      type: String,
      required: [true, 'Region/State is required']
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      default: 'United States'
    },
    postalCode: {
      type: String,
      required: [true, 'Postal code is required']
    },
    coordinates: {
      lat: {
        type: Number,
        required: true,
        min: -90,
        max: 90
      },
      lng: {
        type: Number,
        required: true,
        min: -180,
        max: 180
      }
    },
    neighborhood: String,
    area: String
  },
  specs: {
    bedrooms: {
      type: Number,
      required: [true, 'Number of bedrooms is required'],
      min: [0, 'Bedrooms cannot be negative']
    },
    bathrooms: {
      type: Number,
      required: [true, 'Number of bathrooms is required'],
      min: [0, 'Bathrooms cannot be negative']
    },
    sqft: {
      type: Number,
      required: [true, 'Square footage is required'],
      min: [0, 'Square footage cannot be negative']
    },
    lotSize: {
      type: Number,
      min: [0, 'Lot size cannot be negative']
    },
    yearBuilt: {
      type: Number,
      min: [1800, 'Year built must be after 1800'],
      max: [new Date().getFullYear() + 1, 'Year built cannot be in the future']
    },
    parking: {
      type: Number,
      min: [0, 'Parking spaces cannot be negative']
    },
    stories: {
      type: Number,
      min: [1, 'Stories must be at least 1']
    }
  },
  category: {
    type: String,
    required: [true, 'Property category is required'],
    enum: ['Modernist', 'Brutalist', 'Classic', 'Contemporary', 'Mediterranean', 'Minimalist', 'Industrial']
  },
  type: {
    type: String,
    required: [true, 'Property type is required'],
    enum: ['House', 'Apartment', 'Penthouse', 'Villa', 'Estate', 'Condo', 'Townhouse', 'Loft']
  },
  status: {
    type: String,
    enum: ['Available', 'Pending', 'Sold', 'Off Market', 'Coming Soon'],
    default: 'Available'
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      required: true
    },
    layoutId: {
      type: String,
      required: true
    },
    isMain: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  }],
  amenities: [{
    type: String,
    trim: true
  }],
  features: [{
    type: String,
    trim: true
  }],
  nearby: [{
    name: String,
    distance: Number, // in miles
    type: {
      type: String,
      enum: ['School', 'Hospital', 'Shopping', 'Restaurant', 'Park', 'Transport', 'Gym', 'Beach', 'Golf']
    }
  }],
  agent: {
    name: {
      type: String,
      required: [true, 'Agent name is required']
    },
    email: {
      type: String,
      required: [true, 'Agent email is required']
    },
    phone: {
      type: String,
      required: [true, 'Agent phone is required']
    },
    company: String,
    license: String
  },
  featured: {
    type: Boolean,
    default: false
  },
  priority: {
    type: Number,
    default: 0,
    min: 0,
    max: 10
  },
  views: {
    type: Number,
    default: 0
  },
  favorites: {
    type: Number,
    default: 0
  },
  inquiries: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  publishedAt: {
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

// Create slug from title before saving
propertySchema.pre('save', function(next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      + '-' + Date.now();
  }
  this.updatedAt = Date.now();
  next();
});

// Virtual for price per square foot
propertySchema.virtual('pricePerSqft').get(function() {
  return this.sqft > 0 ? Math.round(this.price / this.sqft) : 0;
});

// Virtual for formatted price
propertySchema.virtual('formattedPrice').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(this.price);
});

// Virtual for discount percentage
propertySchema.virtual('discountPercentage').get(function() {
  if (!this.originalPrice || this.originalPrice <= this.price) return 0;
  return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
});

// Indexes for better performance
propertySchema.index({ title: 'text', description: 'text' });
propertySchema.index({ 'location.city': 1 });
propertySchema.index({ 'location.region': 1 });
propertySchema.index({ price: 1 });
propertySchema.index({ category: 1 });
propertySchema.index({ type: 1 });
propertySchema.index({ status: 1 });
propertySchema.index({ featured: 1, priority: -1 });
propertySchema.index({ views: -1 });
propertySchema.index({ favorites: -1 });
propertySchema.index({ publishedAt: -1 });
propertySchema.index({ slug: 1 }, { unique: true });

// Geospatial index for location-based queries
propertySchema.index({ 'location.coordinates': '2dsphere' });

// Static method to find featured properties
propertySchema.statics.findFeatured = function(limit = 6) {
  return this.find({ 
    featured: true, 
    status: 'Available', 
    isActive: true 
  })
  .sort({ priority: -1, views: -1 })
  .limit(limit);
};

// Static method to search properties
propertySchema.statics.searchProperties = function(filters = {}) {
  let query = { isActive: true };
  
  // Text search
  if (filters.search) {
    query.$text = { $search: filters.search };
  }
  
  // Location filters
  if (filters.city) query['location.city'] = new RegExp(filters.city, 'i');
  if (filters.region) query['location.region'] = new RegExp(filters.region, 'i');
  if (filters.category) query.category = filters.category;
  if (filters.type) query.type = filters.type;
  if (filters.status) query.status = filters.status;
  
  // Price range
  if (filters.minPrice || filters.maxPrice) {
    query.price = {};
    if (filters.minPrice) query.price.$gte = filters.minPrice;
    if (filters.maxPrice) query.price.$lte = filters.maxPrice;
  }
  
  // Specs filters
  if (filters.minBedrooms) query['specs.bedrooms'] = { $gte: filters.minBedrooms };
  if (filters.minBathrooms) query['specs.bathrooms'] = { $gte: filters.minBathrooms };
  if (filters.minSqft) query['specs.sqft'] = { $gte: filters.minSqft };
  
  // Featured filter
  if (filters.featured) query.featured = filters.featured === 'true';
  
  return this.find(query);
};

module.exports = mongoose.model('Property', propertySchema);
