# LUXE Real Estate Backend API

A comprehensive MERN backend for the LUXE luxury real estate platform, featuring authentication, property management, and inquiry handling.

## 🚀 Features

- **Authentication System** - JWT-based auth with user management
- **Property Management** - CRUD operations with advanced filtering
- **Inquiry System** - Property inquiry handling with notifications
- **User Dashboard** - Personalized user experience
- **Search & Filter** - Advanced property search capabilities
- **Geospatial Queries** - Location-based property search
- **File Upload Ready** - Cloudinary integration prepared
- **Rate Limiting** - API protection and security
- **Data Validation** - Comprehensive input validation

## 📁 Project Structure

```
backend/
├── models/                 # MongoDB Models
│   ├── User.js            # User schema with authentication
│   ├── Property.js        # Property schema with features
│   └── Inquiry.js         # Inquiry schema with tracking
├── routes/                 # API Routes
│   ├── auth.js            # Authentication endpoints
│   ├── properties.js      # Property CRUD & search
│   ├── inquiries.js       # Inquiry management
│   └── users.js           # User dashboard & profile
├── middleware/             # Custom Middleware
│   └── auth.js           # Authentication & authorization
├── scripts/               # Utility Scripts
│   └── seed.js           # Database seeding script
├── .env.example           # Environment variables template
├── package.json           # Dependencies & scripts
└── server.js              # Express server setup
```

## 🛠 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security headers
- **express-rate-limit** - Rate limiting
- **morgan** - HTTP request logger

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /me` - Get current user
- `PUT /profile` - Update profile
- `PUT /preferences` - Update preferences
- `POST /favorites` - Add to favorites
- `DELETE /favorites/:id` - Remove from favorites
- `POST /logout` - User logout

### Properties (`/api/properties`)
- `GET /` - Get all properties with filtering
- `GET /featured` - Get featured properties
- `GET /search/suggestions` - Search suggestions
- `GET /:id` - Get single property by ID
- `GET /slug/:slug` - Get property by slug
- `GET /nearby/:lat/:lng` - Nearby properties
- `GET /categories` - Get all categories
- `GET /types` - Get all property types
- `GET /locations` - Get available locations

### Inquiries (`/api/inquiries`)
- `POST /` - Create new inquiry
- `GET /` - Get all inquiries (agents only)
- `GET /:id` - Get single inquiry
- `PUT /:id/status` - Update inquiry status
- `GET /stats` - Inquiry statistics

### Users (`/api/users`)
- `GET /dashboard` - User dashboard data
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `PUT /preferences` - Update preferences
- `POST /search-history` - Add search to history
- `DELETE /search-history/:id` - Remove search from history
- `GET /favorites` - Get user favorites
- `GET /inquiries` - Get user inquiries
- `DELETE /account` - Delete user account

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
MONGODB_URI=mongodb://localhost:27017/luxe_real_estate
JWT_SECRET=your_super_secret_jwt_key_here
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup
```bash
# Start MongoDB service
mongod

# Seed database with sample data
npm run seed
```

### 4. Start Server
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

## 🗄️ Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  avatar: String,
  phone: String,
  membershipType: ['Standard', 'Premium', 'VIP'],
  preferences: {
    notifications: Object,
    searchHistory: Array,
    favorites: Array
  },
  lastLogin: Date,
  isActive: Boolean,
  emailVerified: Boolean
}
```

### Property Model
```javascript
{
  title: String,
  slug: String (unique),
  description: String,
  curatorNote: String,
  price: Number,
  originalPrice: Number,
  location: {
    address: String,
    city: String,
    region: String,
    coordinates: { lat: Number, lng: Number }
  },
  specs: {
    bedrooms: Number,
    bathrooms: Number,
    sqft: Number,
    lotSize: Number,
    yearBuilt: Number
  },
  category: ['Modernist', 'Brutalist', 'Classic', 'Contemporary'],
  type: ['House', 'Apartment', 'Penthouse', 'Villa'],
  status: ['Available', 'Pending', 'Sold', 'Off Market'],
  images: Array,
  amenities: Array,
  features: Array,
  agent: Object,
  featured: Boolean,
  views: Number,
  favorites: Number
}
```

### Inquiry Model
```javascript
{
  property: ObjectId (ref: Property),
  name: String,
  email: String,
  phone: String,
  message: String,
  preferredDate: Date,
  preferredTime: ['Morning', 'Afternoon', 'Evening'],
  budget: Number,
  financing: ['Cash', 'Mortgage', 'To be determined'],
  status: ['New', 'Contacted', 'Scheduled', 'Completed'],
  notes: Array,
  assignedAgent: ObjectId (ref: User),
  ipAddress: String,
  userAgent: String
}
```

## 🔍 Query Examples

### Advanced Property Search
```javascript
GET /api/properties?
  city=Los Angeles&
  category=Modernist&
  minPrice=5000000&
  maxPrice=15000000&
  minBedrooms=3&
  minSqft=2000&
  featured=true&
  sortBy=price&
  sortOrder=asc&
  page=1&
  limit=12
```

### Geospatial Search
```javascript
GET /api/properties/nearby/34.0522/-118.2437?
  radius=25&
  limit=10
```

### Authentication Headers
```javascript
Authorization: Bearer <jwt_token>
```

## 🛡️ Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcrypt with salt rounds
- **Rate Limiting** - Prevent API abuse
- **Input Validation** - Comprehensive validation
- **CORS Configuration** - Cross-origin security
- **Helmet Headers** - Security headers
- **SQL Injection Prevention** - Mongoose ODM protection

## 📊 Response Format

### Success Response
```javascript
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```javascript
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors if applicable
}
```

### Pagination Response
```javascript
{
  "success": true,
  "data": {
    "items": [],
    "pagination": {
      "current": 1,
      "pages": 5,
      "total": 48,
      "limit": 12
    }
  }
}
```

## 🔧 Development

### Environment Variables
```bash
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/luxe_real_estate

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

# Email (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🧪 Testing

### Seed Database
```bash
npm run seed
```

This will create:
- 6 sample properties with full details
- 1 admin user (admin@luxe.com / admin123)

### Health Check
```bash
GET /api/health
```

## 📝 API Documentation

For detailed API documentation, see the inline comments in each route file or use tools like Postman to test endpoints.

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Configure production database
3. Set secure `JWT_SECRET`
4. Configure CORS for production domain
5. Use process manager (PM2 recommended)

### PM2 Configuration
```json
{
  "name": "luxe-backend",
  "script": "server.js",
  "instances": "max",
  "exec_mode": "cluster",
  "env": {
    "NODE_ENV": "production",
    "PORT": 5000
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make your changes
4. Add tests if applicable
5. Submit pull request

## 📄 License

This project is licensed under the MIT License.
