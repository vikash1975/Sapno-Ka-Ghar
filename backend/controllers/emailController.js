const { sendEmail, sendCustomEmail, verifyEmailConfig } = require('../utils/emailService');
const User = require('../models/User');
const Property = require('../models/Property');

// Send welcome email
const sendWelcomeEmail = async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await sendEmail(user.email, 'welcome', [user.name]);
    
    res.json({
      success: true,
      message: 'Welcome email sent successfully'
    });
  } catch (error) {
    console.error('Send welcome email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending welcome email',
      error: error.message
    });
  }
};

// Send inquiry confirmation email
const sendInquiryEmail = async (req, res) => {
  try {
    const { userId, propertyId, agentId } = req.body;
    
    if (!userId || !propertyId) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Property ID are required'
      });
    }

    const [user, property] = await Promise.all([
      User.findById(userId),
      Property.findById(propertyId)
    ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    await sendEmail(user.email, 'inquiry', [
      user.name,
      property.title,
      property.agent.name
    ]);
    
    res.json({
      success: true,
      message: 'Inquiry confirmation email sent successfully'
    });
  } catch (error) {
    console.error('Send inquiry email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending inquiry email',
      error: error.message
    });
  }
};

// Send price drop alert email
const sendPriceDropEmail = async (req, res) => {
  try {
    const { userId, propertyId, oldPrice, newPrice } = req.body;
    
    if (!userId || !propertyId) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Property ID are required'
      });
    }

    const [user, property] = await Promise.all([
      User.findById(userId),
      Property.findById(propertyId)
    ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    await sendEmail(user.email, 'priceDrop', [
      user.name,
      property.title,
      oldPrice,
      newPrice
    ]);
    
    res.json({
      success: true,
      message: 'Price drop alert email sent successfully'
    });
  } catch (error) {
    console.error('Send price drop email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending price drop email',
      error: error.message
    });
  }
};

// Send new property alert email
const sendNewPropertyEmail = async (req, res) => {
  try {
    const { userId, propertyId } = req.body;
    
    if (!userId || !propertyId) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Property ID are required'
      });
    }

    const [user, property] = await Promise.all([
      User.findById(userId),
      Property.findById(propertyId)
    ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    await sendEmail(user.email, 'newProperty', [
      user.name,
      property.title,
      property.type,
      `${property.location.city}, ${property.location.region}`
    ]);
    
    res.json({
      success: true,
      message: 'New property alert email sent successfully'
    });
  } catch (error) {
    console.error('Send new property email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending new property email',
      error: error.message
    });
  }
};

// Send password reset email
const sendPasswordResetEmail = async (req, res) => {
  try {
    const { email, resetToken } = req.body;
    
    if (!email || !resetToken) {
      return res.status(400).json({
        success: false,
        message: 'Email and reset token are required'
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await sendEmail(email, 'passwordReset', [user.name, resetToken]);
    
    res.json({
      success: true,
      message: 'Password reset email sent successfully'
    });
  } catch (error) {
    console.error('Send password reset email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending password reset email',
      error: error.message
    });
  }
};

// Send custom email
const sendCustomEmailHandler = async (req, res) => {
  try {
    const { to, subject, html, text } = req.body;
    
    if (!to || !subject || !html) {
      return res.status(400).json({
        success: false,
        message: 'To, subject, and html are required'
      });
    }

    await sendCustomEmail(to, subject, html, text);
    
    res.json({
      success: true,
      message: 'Custom email sent successfully'
    });
  } catch (error) {
    console.error('Send custom email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending custom email',
      error: error.message
    });
  }
};

// Send bulk emails (for notifications)
const sendBulkEmails = async (req, res) => {
  try {
    const { template, data, userIds } = req.body;
    
    if (!template || !userIds || !Array.isArray(userIds)) {
      return res.status(400).json({
        success: false,
        message: 'Template and userIds array are required'
      });
    }

    const users = await User.find({ _id: { $in: userIds } });
    const emailPromises = users.map(user => 
      sendEmail(user.email, template, [user.name, ...(Array.isArray(data) ? data : [data])]
      ).catch(error => ({ error: error.message, email: user.email }))
    );

    const results = await Promise.all(emailPromises);
    const successful = results.filter(r => !r.error).length;
    const failed = results.filter(r => r.error);

    res.json({
      success: true,
      message: `Bulk email campaign completed`,
      data: {
        total: users.length,
        successful,
        failed: failed.length,
        errors: failed
      }
    });
  } catch (error) {
    console.error('Send bulk emails error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending bulk emails',
      error: error.message
    });
  }
};

// Verify email configuration
const verifyEmailConfiguration = async (req, res) => {
  try {
    const isVerified = await verifyEmailConfig();
    
    res.json({
      success: true,
      data: {
        isConfigured: isVerified,
        emailHost: process.env.EMAIL_HOST,
        emailPort: process.env.EMAIL_PORT,
        emailUser: process.env.EMAIL_USER ? '***' + process.env.EMAIL_USER.slice(-4) : null
      }
    });
  } catch (error) {
    console.error('Verify email configuration error:', error);
    res.status(500).json({
      success: false,
      message: 'Error verifying email configuration',
      error: error.message
    });
  }
};

module.exports = {
  sendWelcomeEmail,
  sendInquiryEmail,
  sendPriceDropEmail,
  sendNewPropertyEmail,
  sendPasswordResetEmail,
  sendCustomEmailHandler,
  sendBulkEmails,
  verifyEmailConfiguration
};
