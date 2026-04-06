const User = require('../models/User');
const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');

// Get user dashboard data
const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .lean();

    // Get user's favorite properties
    const favoriteProperties = await Property.find({
      '_id': { $in: user.preferences.favorites },
      isActive: true,
      status: 'Available'
    })
    .select('title price images location slug')
    .lean();

    // Get user's recent search history (last 5)
    const recentSearches = user.preferences.searchHistory
      .sort((a, b) => new Date(b.searchedAt) - new Date(a.searchedAt))
      .slice(0, 5);

    // Get user's inquiries
    const userInquiries = await Inquiry.find({ email: user.email })
      .populate('property', 'title price images')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          membershipType: user.membershipType,
          preferences: user.preferences,
          createdAt: user.createdAt,
          lastLogin: user.lastLogin
        },
        favoriteProperties,
        recentSearches,
        recentInquiries: userInquiries,
        stats: {
          totalFavorites: user.preferences.favorites.length,
          totalInquiries: userInquiries.length,
          totalSearches: user.preferences.searchHistory.length
        }
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .lean();

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          phone: user.phone,
          membershipType: user.membershipType,
          preferences: user.preferences,
          lastLogin: user.lastLogin,
          emailVerified: user.emailVerified,
          createdAt: user.createdAt
        }
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone, membershipType, preferences } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;
    if (membershipType) updateData.membershipType = membershipType;
    if (preferences) updateData.preferences = preferences;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: { user }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
};

// Change password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const bcrypt = require('bcryptjs');

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    await User.findByIdAndUpdate(req.user.id, {
      password: hashedPassword
    });

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({
      success: false,
      message: 'Error changing password',
      error: error.message
    });
  }
};

// Update user preferences
const updatePreferences = async (req, res) => {
  try {
    const { preferences } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { 'preferences': preferences } },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Preferences updated successfully',
      data: {
        preferences: user.preferences
      }
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Add search to user history
const addToSearchHistory = async (req, res) => {
  try {
    const { location, priceRange, propertyType } = req.body;
    
    const searchEntry = {
      location,
      priceRange,
      propertyType,
      searchedAt: new Date()
    };

    const user = await User.findById(req.user.id);
    
    // Add to search history (keep last 20 searches)
    user.preferences.searchHistory.unshift(searchEntry);
    user.preferences.searchHistory = user.preferences.searchHistory.slice(0, 20);
    
    await user.save();

    res.json({
      success: true,
      message: 'Search added to history',
      data: {
        searchHistory: user.preferences.searchHistory
      }
    });
  } catch (error) {
    console.error('Add search history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Remove search from user history
const removeFromSearchHistory = async (req, res) => {
  try {
    const { searchId } = req.params;
    
    const user = await User.findById(req.user.id);
    
    // Remove search from history
    user.preferences.searchHistory = user.preferences.searchHistory.filter(
      (search, index) => index.toString() !== searchId
    );
    
    await user.save();

    res.json({
      success: true,
      message: 'Search removed from history',
      data: {
        searchHistory: user.preferences.searchHistory
      }
    });
  } catch (error) {
    console.error('Remove search history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get user's favorite properties
const getFavorites = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    
    const user = await User.findById(req.user.id).lean();
    const favoriteIds = user.preferences.favorites;
    
    const skip = (page - 1) * limit;
    
    const [properties, total] = await Promise.all([
      Property.find({
        '_id': { $in: favoriteIds },
        isActive: true,
        status: 'Available'
      })
      .select('title price images location slug specs category')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean(),
      Property.countDocuments({
        '_id': { $in: favoriteIds },
        isActive: true,
        status: 'Available'
      })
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
    console.error('Get favorites error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get user's inquiries
const getUserInquiries = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const skip = (page - 1) * limit;
    
    const [inquiries, total] = await Promise.all([
      Inquiry.find({ email: req.user.email })
      .populate('property', 'title price images slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean(),
      Inquiry.countDocuments({ email: req.user.email })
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
    console.error('Get user inquiries error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Delete user account
const deleteAccount = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  getDashboard,
  getProfile,
  updateProfile,
  changePassword,
  updatePreferences,
  addToSearchHistory,
  removeFromSearchHistory,
  getFavorites,
  getUserInquiries,
  deleteAccount
};
