import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PropertyForm = ({ property, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    originalPrice: '',
    status: 'Available',
    category: 'Contemporary',
    type: 'House',
    featured: false,
    isActive: true,
    location: {
      address: '',
      city: '',
      region: '',
      postalCode: '',
      coordinates: {
        lat: '',
        lng: ''
      }
    },
    specs: {
      bedrooms: '',
      bathrooms: '',
      sqft: '',
      yearBuilt: '',
      parking: '',
      stories: ''
    },
    agent: {
      name: '',
      email: '',
      phone: '',
      company: '',
      license: ''
    },
    amenities: [],
    features: []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [amenityInput, setAmenityInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');

  useEffect(() => {
    if (property) {
      setFormData({
        ...property,
        amenities: property.amenities || [],
        features: property.features || []
      });
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleAddAmenity = () => {
    if (amenityInput.trim() && !formData.amenities.includes(amenityInput.trim())) {
      setFormData(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenityInput.trim()]
      }));
      setAmenityInput('');
    }
  };

  const handleRemoveAmenity = (index) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index)
    }));
  };

  const handleAddFeature = () => {
    if (featureInput.trim() && !formData.features.includes(featureInput.trim())) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, featureInput.trim()]
      }));
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (index) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const url = property 
        ? `/api/admin/properties/${property._id}`
        : '/api/admin/properties';
      
      const method = property ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
          specs: {
            ...formData.specs,
            bedrooms: parseInt(formData.specs.bedrooms),
            bathrooms: parseInt(formData.specs.bathrooms),
            sqft: parseInt(formData.specs.sqft),
            yearBuilt: formData.specs.yearBuilt ? parseInt(formData.specs.yearBuilt) : undefined,
            parking: formData.specs.parking ? parseInt(formData.specs.parking) : undefined,
            stories: formData.specs.stories ? parseInt(formData.specs.stories) : undefined
          },
          location: {
            ...formData.location,
            coordinates: {
              lat: parseFloat(formData.location.coordinates.lat),
              lng: parseFloat(formData.location.coordinates.lng)
            }
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save property');
      }

      onSuccess();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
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
            className="relative bg-surface rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-surface border-b border-outline/20 px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-on-surface">
                  {property ? 'Edit Property' : 'Add New Property'}
                </h2>
                <button
                  onClick={onClose}
                  className="text-on-surface/70 hover:text-on-surface"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-600">{error}</p>
                </div>
              )}

              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Property Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Price *
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      min="0"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Original Price
                    </label>
                    <input
                      type="number"
                      name="originalPrice"
                      value={formData.originalPrice}
                      onChange={handleChange}
                      min="0"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="Available">Available</option>
                      <option value="Pending">Pending</option>
                      <option value="Sold">Sold</option>
                      <option value="Off Market">Off Market</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="Modernist">Modernist</option>
                      <option value="Brutalist">Brutalist</option>
                      <option value="Classic">Classic</option>
                      <option value="Contemporary">Contemporary</option>
                      <option value="Mediterranean">Mediterranean</option>
                      <option value="Minimalist">Minimalist</option>
                      <option value="Industrial">Industrial</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Type
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="House">House</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Penthouse">Penthouse</option>
                      <option value="Villa">Villa</option>
                      <option value="Estate">Estate</option>
                      <option value="Condo">Condo</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Loft">Loft</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Location</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Address *
                    </label>
                    <input
                      type="text"
                      name="location.address"
                      value={formData.location.address}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      name="location.city"
                      value={formData.location.city}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Region *
                    </label>
                    <input
                      type="text"
                      name="location.region"
                      value={formData.location.region}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      name="location.postalCode"
                      value={formData.location.postalCode}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Latitude *
                    </label>
                    <input
                      type="number"
                      name="location.coordinates.lat"
                      value={formData.location.coordinates.lat}
                      onChange={handleChange}
                      required
                      step="any"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Longitude *
                    </label>
                    <input
                      type="number"
                      name="location.coordinates.lng"
                      value={formData.location.coordinates.lng}
                      onChange={handleChange}
                      required
                      step="any"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Specifications</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Bedrooms *
                    </label>
                    <input
                      type="number"
                      name="specs.bedrooms"
                      value={formData.specs.bedrooms}
                      onChange={handleChange}
                      required
                      min="0"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Bathrooms *
                    </label>
                    <input
                      type="number"
                      name="specs.bathrooms"
                      value={formData.specs.bathrooms}
                      onChange={handleChange}
                      required
                      min="0"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Square Feet *
                    </label>
                    <input
                      type="number"
                      name="specs.sqft"
                      value={formData.specs.sqft}
                      onChange={handleChange}
                      required
                      min="0"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Year Built
                    </label>
                    <input
                      type="number"
                      name="specs.yearBuilt"
                      value={formData.specs.yearBuilt}
                      onChange={handleChange}
                      min="1800"
                      max={new Date().getFullYear() + 1}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Parking Spaces
                    </label>
                    <input
                      type="number"
                      name="specs.parking"
                      value={formData.specs.parking}
                      onChange={handleChange}
                      min="0"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Stories
                    </label>
                    <input
                      type="number"
                      name="specs.stories"
                      value={formData.specs.stories}
                      onChange={handleChange}
                      min="1"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Agent Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Agent Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Agent Name *
                    </label>
                    <input
                      type="text"
                      name="agent.name"
                      value={formData.agent.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Agent Email *
                    </label>
                    <input
                      type="email"
                      name="agent.email"
                      value={formData.agent.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Agent Phone *
                    </label>
                    <input
                      type="tel"
                      name="agent.phone"
                      value={formData.agent.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Company
                    </label>
                    <input
                      type="text"
                      name="agent.company"
                      value={formData.agent.company}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Amenities and Features */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Amenities</h3>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={amenityInput}
                    onChange={(e) => setAmenityInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddAmenity())}
                    placeholder="Add amenity"
                    className="flex-1 px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={handleAddAmenity}
                    className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-surface-container text-on-surface"
                    >
                      {amenity}
                      <button
                        type="button"
                        onClick={() => handleRemoveAmenity(index)}
                        className="ml-2 text-on-surface/70 hover:text-on-surface"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-on-surface">Features</h3>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                    placeholder="Add feature"
                    className="flex-1 px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.features.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-surface-container text-on-surface"
                    >
                      {feature}
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(index)}
                        className="ml-2 text-on-surface/70 hover:text-on-surface"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Options */}
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Featured Property
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Active
                </label>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-outline/20">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 border border-outline/30 rounded-lg hover:bg-surface transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container disabled:opacity-50 transition-colors"
                >
                  {loading ? 'Saving...' : (property ? 'Update Property' : 'Create Property')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default PropertyForm;
