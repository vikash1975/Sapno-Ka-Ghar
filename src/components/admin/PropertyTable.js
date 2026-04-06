import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PropertyTable = ({ onEdit, onManageImages, onBookProperty }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProperties, setSelectedProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, [currentPage, searchTerm, filterStatus]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const queryParams = new URLSearchParams({
        page: currentPage,
        limit: 10,
        ...(searchTerm && { search: searchTerm }),
        ...(filterStatus !== 'all' && { status: filterStatus })
      });

      const response = await fetch(`/api/admin/properties?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch properties');
      
      const data = await response.json();
      setProperties(data.data.properties);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/properties/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete property');
      
      setProperties(properties.filter(p => p._id !== propertyId));
    } catch (error) {
      alert('Error deleting property: ' + error.message);
    }
  };

  const handleToggleStatus = async (propertyId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/properties/${propertyId}/toggle-status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to toggle status');
      
      setProperties(properties.map(p => 
        p._id === propertyId ? { ...p, isActive: !p.isActive } : p
      ));
    } catch (error) {
      alert('Error toggling status: ' + error.message);
    }
  };

  const handleToggleFeatured = async (propertyId, currentFeatured) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/properties/${propertyId}/toggle-featured`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to toggle featured');
      
      setProperties(properties.map(p => 
        p._id === propertyId ? { ...p, featured: !p.featured } : p
      ));
    } catch (error) {
      alert('Error toggling featured: ' + error.message);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedProperties.length === 0) {
      alert('Please select properties to delete');
      return;
    }

    if (!window.confirm(`Delete ${selectedProperties.length} properties?`)) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/properties/bulk-delete', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ propertyIds: selectedProperties })
      });

      if (!response.ok) throw new Error('Failed to bulk delete');
      
      setProperties(properties.filter(p => !selectedProperties.includes(p._id)));
      setSelectedProperties([]);
    } catch (error) {
      alert('Error bulk deleting: ' + error.message);
    }
  };

  const handleSelectProperty = (propertyId) => {
    setSelectedProperties(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handleSelectAll = () => {
    if (selectedProperties.length === properties.length) {
      setSelectedProperties([]);
    } else {
      setSelectedProperties(properties.map(p => p._id));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-surface-container rounded-lg p-6 border border-outline/20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="Available">Available</option>
            <option value="Sold">Sold</option>
            <option value="Pending">Pending</option>
          </select>
          {selectedProperties.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete Selected ({selectedProperties.length})
            </button>
          )}
        </div>
      </div>

      {/* Properties Table */}
      <div className="bg-surface-container rounded-lg border border-outline/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedProperties.length === properties.length}
                    onChange={handleSelectAll}
                    className="rounded border-outline/30"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-on-surface/70 uppercase tracking-wider">
                  Property
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-on-surface/70 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-on-surface/70 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-on-surface/70 uppercase tracking-wider">
                  Featured
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-on-surface/70 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline/20">
              {properties.map((property) => (
                <motion.tr
                  key={property._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-surface/50"
                >
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedProperties.includes(property._id)}
                      onChange={() => handleSelectProperty(property._id)}
                      className="rounded border-outline/30"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-on-surface">
                        {property.title}
                      </div>
                      <div className="text-sm text-on-surface/70">
                        {property.location.city}, {property.location.region}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-on-surface">
                      ${property.price.toLocaleString()}
                    </div>
                    {property.originalPrice && property.originalPrice > property.price && (
                      <div className="text-sm text-green-600">
                        Save ${(property.originalPrice - property.price).toLocaleString()}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      property.status === 'Available' ? 'bg-green-100 text-green-800' :
                      property.status === 'Sold' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggleFeatured(property._id, property.featured)}
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full transition-colors ${
                        property.featured 
                          ? 'bg-primary text-on-primary' 
                          : 'bg-surface text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {property.featured ? '★' : '☆'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => onEdit(property)}
                        className="text-primary hover:text-primary-container"
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => onManageImages(property)}
                        className="text-primary hover:text-primary-container"
                        title="Manage Images"
                      >
                        🖼️
                      </button>
                      <button
                        onClick={() => onBookProperty(property)}
                        className="text-primary hover:text-primary-container"
                        title="Book Property"
                      >
                        📅
                      </button>
                      <button
                        onClick={() => handleToggleStatus(property._id, property.isActive)}
                        className={`${
                          property.isActive ? 'text-green-600' : 'text-red-600'
                        } hover:opacity-75`}
                        title={property.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {property.isActive ? '👁️' : '🚫'}
                      </button>
                      <button
                        onClick={() => handleDeleteProperty(property._id)}
                        className="text-red-600 hover:text-red-700"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-on-surface/70">
          Showing {properties.length} properties
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border border-outline/30 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-3 py-1">Page {currentPage}</span>
          <button
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="px-3 py-1 border border-outline/30 rounded-lg"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyTable;
