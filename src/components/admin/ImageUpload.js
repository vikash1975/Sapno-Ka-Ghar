import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageUpload = ({ property, onClose, onSuccess }) => {
  const [images, setImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    if (property) {
      setImages(property.images || []);
    }
  }, [property]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const validFiles = Array.from(files).filter(file => 
      file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024
    );
    
    if (validFiles.length !== files.length) {
      setError('Some files were invalid. Only images under 10MB are allowed.');
    }
    
    setSelectedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      setError('Please select files to upload');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();

      selectedFiles.forEach((file, index) => {
        formData.append('images', file);
        formData.append(`alt[${index}]`, `Property image ${index + 1}`);
        formData.append(`layoutId[${index}]`, `layout-${index + 1}`);
        formData.append(`order[${index}]`, index.toString());
        formData.append(`isMain[${index}]`, index === 0 ? 'true' : 'false');
      });

      const response = await fetch('/api/uploads/property-images', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Upload failed');
      }

      const result = await response.json();
      setImages(prev => [...prev, ...result.data.images]);
      setSelectedFiles([]);
    } catch (error) {
      setError(error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!property) {
      setError('Cannot delete image: No property selected');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/uploads/property/${property._id}/image/${imageId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete image');
      }

      setImages(prev => prev.filter(img => img._id !== imageId));
    } catch (error) {
      setError(error.message);
    }
  };

  const handleSetMainImage = async (imageId) => {
    if (!property) {
      setError('Cannot set main image: No property selected');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/uploads/property/${property._id}/set-main/${imageId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to set main image');
      }

      setImages(prev => prev.map(img => ({
        ...img,
        isMain: img._id === imageId
      })));
    } catch (error) {
      setError(error.message);
    }
  };

  const handleReorderImages = async (draggedIndex, dropIndex) => {
    const reorderedImages = [...images];
    const [draggedImage] = reorderedImages.splice(draggedIndex, 1);
    reorderedImages.splice(dropIndex, 0, draggedImage);

    const imageOrders = reorderedImages.map((img, index) => ({
      imageId: img._id,
      order: index
    }));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/uploads/property/${property._id}/reorder-images`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ imageOrders })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to reorder images');
      }

      setImages(reorderedImages);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative bg-surface rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-surface border-b border-outline/20 px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-on-surface">
                  Image Manager {property && `- ${property.title}`}
                </h2>
                <button
                  onClick={onClose}
                  className="text-on-surface/70 hover:text-on-surface"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-600">{error}</p>
                </div>
              )}

              {/* Upload Area */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Upload New Images</h3>
                <div
                  className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-primary bg-primary/5' 
                      : 'border-outline/30 hover:border-outline/50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-2">
                    <div className="text-4xl">📸</div>
                    <p className="text-lg font-medium text-on-surface">
                      Drag & drop images here
                    </p>
                    <p className="text-sm text-on-surface/70">
                      or click to browse files
                    </p>
                    <p className="text-xs text-on-surface/50">
                      Maximum 10 files, 10MB each
                    </p>
                  </div>
                </div>

                {/* Selected Files */}
                {selectedFiles.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-on-surface">Selected Files:</h4>
                    <div className="space-y-2">
                      {selectedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-surface-container rounded-lg">
                          <div className="flex items-center space-x-2">
                            <span>📄</span>
                            <span className="text-sm">{file.name}</span>
                            <span className="text-xs text-on-surface/50">
                              ({(file.size / 1024 / 1024).toFixed(2)} MB)
                            </span>
                          </div>
                          <button
                            onClick={() => removeFile(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleUpload}
                      disabled={uploading}
                      className="w-full px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container disabled:opacity-50 transition-colors"
                    >
                      {uploading ? 'Uploading...' : `Upload ${selectedFiles.length} image(s)`}
                    </button>
                  </div>
                )}
              </div>

              {/* Existing Images */}
              {images.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-on-surface">
                    Existing Images ({images.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {images.map((image, index) => (
                      <motion.div
                        key={image._id}
                        layout
                        className="relative group"
                      >
                        <div className="aspect-square rounded-lg overflow-hidden bg-surface-container">
                          <img
                            src={image.url}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                          />
                          {image.isMain && (
                            <div className="absolute top-2 left-2 bg-primary text-on-primary px-2 py-1 rounded-full text-xs font-semibold">
                              Main
                            </div>
                          )}
                        </div>
                        
                        {/* Overlay Actions */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center space-x-2">
                          {!image.isMain && (
                            <button
                              onClick={() => handleSetMainImage(image._id)}
                              className="p-2 bg-primary text-on-primary rounded-full hover:bg-primary-container"
                              title="Set as main image"
                            >
                              ⭐
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteImage(image._id)}
                            className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700"
                            title="Delete image"
                          >
                            🗑️
                          </button>
                        </div>

                        {/* Image Info */}
                        <div className="mt-2 text-sm text-on-surface/70">
                          <p>{image.alt}</p>
                          <p>Order: {image.order}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {images.length === 0 && selectedFiles.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🖼️</div>
                  <p className="text-lg text-on-surface">No images uploaded yet</p>
                  <p className="text-sm text-on-surface/70">Upload your first property images above</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-outline/20">
                <button
                  onClick={onClose}
                  className="px-6 py-2 border border-outline/30 rounded-lg hover:bg-surface transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={onSuccess}
                  className="px-6 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default ImageUpload;
