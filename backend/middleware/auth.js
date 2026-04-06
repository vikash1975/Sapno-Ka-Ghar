const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - require authentication
const protect = async (req, res, next) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from the token
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token is valid but user not found.'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account has been deactivated.'
      });
    }

    // Add user to request object
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({
      success: false,
      message: 'Invalid token.'
    });
  }
};

// Optional authentication - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      
      if (user && user.isActive) {
        req.user = user;
      }
    } catch (error) {
      // Token is invalid but we don't fail the request
      console.log('Optional auth token invalid:', error.message);
    }
  }

  next();
};

// Check if user has specific membership level
const requireMembership = (requiredLevel) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    const membershipLevels = {
      'Standard': 1,
      'Premium': 2,
      'VIP': 3
    };

    const userLevel = membershipLevels[req.user.membershipType] || 0;
    const requiredLevelNum = membershipLevels[requiredLevel] || 0;

    if (userLevel < requiredLevelNum) {
      return res.status(403).json({
        success: false,
        message: `${requiredLevel} membership required for this feature.`
      });
    }

    next();
  };
};

// Check if user has specific role
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    // For now, we'll use membershipType as role
    // In a real app, you might want to add a separate role field
    const userRole = req.user.membershipType;
    
    if (roles.length && !roles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this resource.'
      });
    }

    next();
  };
};

module.exports = {
  protect,
  optionalAuth,
  requireMembership,
  authorize
};
