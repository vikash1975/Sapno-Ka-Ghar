const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false // Allow self-signed certificates
    }
  });
};

// Email templates
const emailTemplates = {
  welcome: (userName) => ({
    subject: 'Welcome to Sapno Ka Ghar - Your Dream Home Awaits!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">🏠 Welcome to Sapno Ka Ghar</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Your Dream Home Awaits!</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Thank you for joining Sapno Ka Ghar! We're excited to help you find your perfect home. 
            Our platform offers a curated selection of premium properties that match your lifestyle and preferences.
          </p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #667eea; margin-top: 0;">What's Next?</h3>
            <ul style="color: #666; line-height: 1.8;">
              <li>🔍 Browse our exclusive property collection</li>
              <li>💾 Save your favorite properties</li>
              <li>🔔 Set up price drop alerts</li>
              <li>📞 Connect with our expert agents</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/properties" 
               style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                      color: white; padding: 12px 30px; text-decoration: none; 
                      border-radius: 25px; font-weight: bold; display: inline-block;">
              Explore Properties
            </a>
          </div>
          
          <p style="color: #999; font-size: 12px; text-align: center; margin-top: 30px;">
            If you didn't create this account, please ignore this email.
          </p>
        </div>
      </div>
    `
  }),

  inquiry: (userName, propertyName, agentName) => ({
    subject: `Inquiry Received for ${propertyName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">📧 Property Inquiry</h1>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Thank you for your interest in <strong>${propertyName}</strong>. 
            Your inquiry has been successfully received and ${agentName} will get back to you shortly.
          </p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #667eea; margin-top: 0;">What Happens Next?</h3>
            <ul style="color: #666; line-height: 1.8;">
              <li>📞 Our agent will contact you within 24 hours</li>
              <li>🏠 Schedule a property viewing at your convenience</li>
              <li>📋 Get detailed information about the property</li>
              <li>💰 Discuss pricing and financing options</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/properties" 
               style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                      color: white; padding: 12px 30px; text-decoration: none; 
                      border-radius: 25px; font-weight: bold; display: inline-block;">
              Browse More Properties
            </a>
          </div>
        </div>
      </div>
    `
  }),

  priceDrop: (userName, propertyName, oldPrice, newPrice) => ({
    subject: `Price Drop Alert: ${propertyName} - Save ${oldPrice - newPrice}!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">🔥 Price Drop Alert!</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Your Dream Property is Now More Affordable</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Great news! The property you saved has dropped in price:
          </p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #ff6b6b;">
            <h3 style="color: #333; margin-top: 0;">${propertyName}</h3>
            <div style="display: flex; justify-content: space-between; align-items: center; margin: 15px 0;">
              <div>
                <span style="color: #999; text-decoration: line-through; font-size: 14px;">$${oldPrice.toLocaleString()}</span>
              </div>
              <div style="text-align: right;">
                <div style="color: #ff6b6b; font-size: 24px; font-weight: bold;">$${newPrice.toLocaleString()}</div>
                <div style="color: #ff6b6b; font-size: 14px;">Save $${(oldPrice - newPrice).toLocaleString()}</div>
              </div>
            </div>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/properties" 
               style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); 
                      color: white; padding: 12px 30px; text-decoration: none; 
                      border-radius: 25px; font-weight: bold; display: inline-block;">
              View Property Now
            </a>
          </div>
          
          <p style="color: #999; font-size: 12px; text-align: center;">
            This offer won't last long. Act fast before someone else grabs this deal!
          </p>
        </div>
      </div>
    `
  }),

  newProperty: (userName, propertyName, propertyType, location) => ({
    subject: `New Property Alert: ${propertyName} in ${location}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">🏡 New Property Listed!</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Just Added to Our Collection</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            A new property matching your preferences has just been listed:
          </p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #667eea;">
            <h3 style="color: #333; margin-top: 0;">${propertyName}</h3>
            <div style="color: #666; margin: 10px 0;">
              <strong>Type:</strong> ${propertyType}<br>
              <strong>Location:</strong> ${location}
            </div>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/properties" 
               style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                      color: white; padding: 12px 30px; text-decoration: none; 
                      border-radius: 25px; font-weight: bold; display: inline-block;">
              View New Property
            </a>
          </div>
          
          <p style="color: #999; font-size: 12px; text-align: center;">
            Be the first to explore this property before it's gone!
          </p>
        </div>
      </div>
    `
  }),

  passwordReset: (userName, resetToken) => ({
    subject: 'Password Reset Request - Sapno Ka Ghar',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">🔐 Password Reset</h1>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            You requested to reset your password. Click the button below to set a new password:
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}" 
               style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                      color: white; padding: 12px 30px; text-decoration: none; 
                      border-radius: 25px; font-weight: bold; display: inline-block;">
              Reset Password
            </a>
          </div>
          
          <p style="color: #999; font-size: 12px; text-align: center;">
            This link will expire in 1 hour. If you didn't request this, please ignore this email.
          </p>
        </div>
      </div>
    `
  })
};

// Send email function
const sendEmail = async (to, template, data = {}) => {
  try {
    const transporter = createTransporter();
    const emailContent = emailTemplates[template](...Object.values(data));
    
    const mailOptions = {
      from: `"Sapno Ka Ghar" <${process.env.EMAIL_USER}>`,
      to,
      ...emailContent
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    
    return {
      success: true,
      messageId: info.messageId
    };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

// Send email with custom template
const sendCustomEmail = async (to, subject, html, text = '') => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Sapno Ka Ghar" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Custom email sent successfully:', info.messageId);
    
    return {
      success: true,
      messageId: info.messageId
    };
  } catch (error) {
    console.error('Custom email sending error:', error);
    throw new Error(`Failed to send custom email: ${error.message}`);
  }
};

// Verify email configuration
const verifyEmailConfig = async () => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('Email configuration verified successfully');
    return true;
  } catch (error) {
    console.error('Email configuration verification failed:', error);
    return false;
  }
};

module.exports = {
  sendEmail,
  sendCustomEmail,
  verifyEmailConfig,
  emailTemplates
};
