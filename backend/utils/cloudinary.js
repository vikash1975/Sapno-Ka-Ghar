const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure Cloudinary storage for multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'sapno-ka-ghar/properties',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'avif'],
    public_id: (req, file) => {
      const timestamp = Date.now();
      const originalName = file.originalname.split('.')[0];
      return `${originalName}-${timestamp}`;
    }
  }
});

// Image upload middleware
const upload = require('multer')({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 10 // Maximum 10 files at once
  },
  fileFilter: (req, file, cb) => {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, WebP, and AVIF images are allowed.'), false);
    }
  }
});

// Helper function to upload single image
const uploadSingle = upload.single('image');

// Helper function to upload multiple images
const uploadMultiple = upload.array('images', 10);

// Helper function to delete image from Cloudinary
const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting image from Cloudinary:', error);
    throw error;
  }
};

// Helper function to extract public ID from Cloudinary URL
const extractPublicId = (url) => {
  try {
    const matches = url.match(/\/upload\/v\d+\/(.+?\.\w+)$/);
    if (matches && matches[1]) {
      return matches[1].split('.')[0];
    }
    return null;
  } catch (error) {
    console.error('Error extracting public ID from URL:', error);
    return null;
  }
};

// Helper function to optimize image URL
const getOptimizedUrl = (url, options = {}) => {
  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill'
  } = options;

  try {
    const matches = url.match(/\/upload\/(v\d+\/(.+))/);
    if (matches) {
      const transformation = `w_${width},h_${height},q_${quality},f_${format},c_${crop}`.replace(/w_(undefined|h_undefined|q_undefined|f_undefined|c_undefined,?)/g, '');
      return url.replace(/\/upload\/v\d+/, `/upload/${transformation}/v${matches[1].split('/')[0]}`);
    }
    return url;
  } catch (error) {
    console.error('Error optimizing image URL:', error);
    return url;
  }
};

module.exports = {
  cloudinary,
  uploadSingle,
  uploadMultiple,
  deleteImage,
  extractPublicId,
  getOptimizedUrl
};
