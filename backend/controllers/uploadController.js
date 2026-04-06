const { 
  cloudinary, 
  deleteImage, 
  extractPublicId, 
  getOptimizedUrl 
} = require('../utils/cloudinary');
const Property = require('../models/Property');

// Upload property images
const uploadPropertyImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No images uploaded'
      });
    }

    // Process uploaded images
    const uploadedImages = req.files.map((file, index) => ({
      url: file.path,
      alt: req.body.alt?.[index] || `Property image ${index + 1}`,
      layoutId: req.body.layoutId?.[index] || `layout-${index + 1}`,
      isMain: req.body.isMain?.[index] === 'true' || index === 0,
      order: parseInt(req.body.order?.[index]) || index,
      publicId: file.filename // Cloudinary public ID
    }));

    res.json({
      success: true,
      message: 'Images uploaded successfully',
      data: {
        images: uploadedImages
      }
    });
  } catch (error) {
    console.error('Upload images error:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading images',
      error: error.message
    });
  }
};

// Upload single property image
const uploadSingleImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image uploaded'
      });
    }

    const uploadedImage = {
      url: req.file.path,
      alt: req.body.alt || 'Property image',
      layoutId: req.body.layoutId || 'layout-main',
      isMain: req.body.isMain === 'true',
      order: parseInt(req.body.order) || 0,
      publicId: req.file.filename
    };

    res.json({
      success: true,
      message: 'Image uploaded successfully',
      data: {
        image: uploadedImage
      }
    });
  } catch (error) {
    console.error('Upload single image error:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading image',
      error: error.message
    });
  }
};

// Delete property image
const deletePropertyImage = async (req, res) => {
  try {
    const { propertyId, imageId } = req.params;

    // Find the property
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Find the image to delete
    const imageToDelete = property.images.id(imageId);
    if (!imageToDelete) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    // Delete from Cloudinary
    if (imageToDelete.publicId) {
      await deleteImage(imageToDelete.publicId);
    } else {
      // Extract public ID from URL if not stored
      const publicId = extractPublicId(imageToDelete.url);
      if (publicId) {
        await deleteImage(publicId);
      }
    }

    // Remove from property images array
    property.images.pull(imageId);
    await property.save();

    res.json({
      success: true,
      message: 'Image deleted successfully'
    });
  } catch (error) {
    console.error('Delete image error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting image',
      error: error.message
    });
  }
};

// Reorder property images
const reorderPropertyImages = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const { imageOrders } = req.body; // Array of { imageId, order }

    if (!Array.isArray(imageOrders)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid image orders format'
      });
    }

    // Find the property
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Update image orders
    imageOrders.forEach(({ imageId, order }) => {
      const image = property.images.id(imageId);
      if (image) {
        image.order = order;
      }
    });

    await property.save();

    res.json({
      success: true,
      message: 'Images reordered successfully',
      data: {
        images: property.images
      }
    });
  } catch (error) {
    console.error('Reorder images error:', error);
    res.status(500).json({
      success: false,
      message: 'Error reordering images',
      error: error.message
    });
  }
};

// Set main image
const setMainImage = async (req, res) => {
  try {
    const { propertyId, imageId } = req.params;

    // Find the property
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Reset all images to non-main
    property.images.forEach(image => {
      image.isMain = false;
    });

    // Set the new main image
    const mainImage = property.images.id(imageId);
    if (!mainImage) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    mainImage.isMain = true;
    await property.save();

    res.json({
      success: true,
      message: 'Main image set successfully',
      data: {
        image: mainImage
      }
    });
  } catch (error) {
    console.error('Set main image error:', error);
    res.status(500).json({
      success: false,
      message: 'Error setting main image',
      error: error.message
    });
  }
};

// Get optimized image URL
const getOptimizedImageUrl = (req, res) => {
  try {
    const { url } = req.query;
    const { width, height, quality, format, crop } = req.query;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: 'Image URL is required'
      });
    }

    const optimizedUrl = getOptimizedUrl(url, {
      width: width ? parseInt(width) : undefined,
      height: height ? parseInt(height) : undefined,
      quality,
      format,
      crop
    });

    res.json({
      success: true,
      data: {
        originalUrl: url,
        optimizedUrl
      }
    });
  } catch (error) {
    console.error('Get optimized image URL error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting optimized image URL',
      error: error.message
    });
  }
};

module.exports = {
  uploadPropertyImages,
  uploadSingleImage,
  deletePropertyImage,
  reorderPropertyImages,
  setMainImage,
  getOptimizedImageUrl
};
