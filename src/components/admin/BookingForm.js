import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BookingForm = ({ property, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    property: property?._id || '',
    bookingType: 'Site Visit',
    amount: '',
    paymentMethod: 'Cash',
    scheduledDate: '',
    scheduledTime: '10:00',
    priority: 'Medium',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    if (!property) {
      fetchProperties();
    }
    if (property) {
      setFormData(prev => ({
        ...prev,
        property: property._id,
        amount: property.price * 0.1 // 10% token amount
      }));
    }
  }, [property]);

  const fetchProperties = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/properties?status=Available', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProperties(data.data.properties);
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          amount: formData.bookingType === 'Site Visit' ? 0 : parseFloat(formData.amount)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create booking');
      }

      onSuccess();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const bookingTypes = [
    { value: 'Site Visit', label: 'Site Visit', description: 'Schedule a property visit' },
    { value: 'Token Amount', label: 'Token Amount', description: 'Pay token amount to block property' },
    { value: 'Full Payment', label: 'Full Payment', description: 'Complete property purchase' },
    { value: 'EMI Booking', label: 'EMI Booking', description: 'Book with EMI option' }
  ];

  const paymentMethods = [
    'Cash', 'Bank Transfer', 'Credit Card', 'Debit Card', 'EMI', 'Loan'
  ];

  const priorities = [
    { value: 'Low', label: 'Low', color: 'bg-gray-100 text-gray-800' },
    { value: 'Medium', label: 'Medium', color: 'bg-blue-100 text-blue-800' },
    { value: 'High', label: 'High', color: 'bg-orange-100 text-orange-800' },
    { value: 'Urgent', label: 'Urgent', color: 'bg-red-100 text-red-800' }
  ];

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
            className="relative bg-surface rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-surface border-b border-outline/20 px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-on-surface">
                  {property ? 'Book Property' : 'Create New Booking'}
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

              {/* Property Selection */}
              {!property && (
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">
                    Select Property *
                  </label>
                  <select
                    name="property"
                    value={formData.property}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Choose a property</option>
                    {properties.map((prop) => (
                      <option key={prop._id} value={prop._id}>
                        {prop.title} - {prop.location.city} (${prop.price.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Booking Type */}
              <div>
                <label className="block text-sm font-medium text-on-surface mb-3">
                  Booking Type *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {bookingTypes.map((type) => (
                    <label
                      key={type.value}
                      className={`relative border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.bookingType === type.value
                          ? 'border-primary bg-primary/5'
                          : 'border-outline/30 hover:border-outline/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="bookingType"
                        value={type.value}
                        checked={formData.bookingType === type.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div>
                        <div className="font-medium text-on-surface">{type.label}</div>
                        <div className="text-sm text-on-surface/70">{type.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amount and Payment Method */}
              {formData.bookingType !== 'Site Visit' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Amount (₹) *
                    </label>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      min="0"
                      step="1000"
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter amount"
                    />
                    {property && (
                      <p className="text-xs text-on-surface/50 mt-1">
                        Property price: ₹{property.price.toLocaleString()}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">
                      Payment Method *
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      {paymentMethods.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Schedule */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">
                    Scheduled Date *
                  </label>
                  <input
                    type="date"
                    name="scheduledDate"
                    value={formData.scheduledDate}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">
                    Scheduled Time *
                  </label>
                  <input
                    type="time"
                    name="scheduledTime"
                    value={formData.scheduledTime}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-on-surface mb-3">
                  Priority Level
                </label>
                <div className="flex flex-wrap gap-2">
                  {priorities.map((priority) => (
                    <label
                      key={priority.value}
                      className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                        formData.priority === priority.value
                          ? priority.color
                          : 'bg-surface text-on-surface border border-outline/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={priority.value}
                        checked={formData.priority === priority.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      {priority.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Any special requirements or notes..."
                />
                <p className="text-xs text-on-surface/50 mt-1">
                  {formData.notes.length}/500 characters
                </p>
              </div>

              {/* Summary */}
              {property && (
                <div className="bg-surface-container rounded-lg p-4 border border-outline/20">
                  <h3 className="font-semibold text-on-surface mb-2">Booking Summary</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-on-surface/70">Property:</span>
                      <span className="font-medium">{property.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface/70">Location:</span>
                      <span>{property.location.city}, {property.location.region}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface/70">Booking Type:</span>
                      <span>{formData.bookingType}</span>
                    </div>
                    {formData.bookingType !== 'Site Visit' && (
                      <div className="flex justify-between">
                        <span className="text-on-surface/70">Amount:</span>
                        <span className="font-medium">₹{parseFloat(formData.amount || 0).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-on-surface/70">Scheduled:</span>
                      <span>{formData.scheduledDate} at {formData.scheduledTime}</span>
                    </div>
                  </div>
                </div>
              )}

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
                  {loading ? 'Creating...' : 'Create Booking'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default BookingForm;
