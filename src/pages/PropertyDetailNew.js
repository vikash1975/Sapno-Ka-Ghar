import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const PropertyDetailNew = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [bookingData, setBookingData] = useState({
    bookingType: 'Site Visit',
    scheduledDate: '',
    scheduledTime: '10:00',
    amount: '',
    notes: ''
  });

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await fetch(`/api/properties/${id}`);
      if (!response.ok) throw new Error('Property not found');
      
      const data = await response.json();
      setProperty(data.data.property);
      
      // Check if property is in favorites
      if (user && user.preferences.favorites) {
        setIsFavorite(user.preferences.favorites.includes(id));
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          property: id,
          ...bookingData,
          amount: bookingData.bookingType === 'Site Visit' ? 0 : parseFloat(bookingData.amount)
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Booking failed');
      }

      alert('Booking created successfully!');
      setShowBookingForm(false);
      setBookingData({
        bookingType: 'Site Visit',
        scheduledDate: '',
        scheduledTime: '10:00',
        amount: '',
        notes: ''
      });
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const method = isFavorite ? 'DELETE' : 'POST';
      const url = isFavorite 
        ? `/api/users/favorites/${id}`
        : '/api/users/favorites';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        ...(method === 'POST' && { body: JSON.stringify({ propertyId: id }) })
      });

      if (response.ok) {
        setIsFavorite(!isFavorite);
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
    }
  };

  const handleInquiry = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          property: id,
          message: `I'm interested in this property. Please provide more information.`,
          name: user.name,
          email: user.email,
          phone: user.phone
        })
      });

      if (response.ok) {
        alert('Inquiry sent successfully!');
      }
    } catch (error) {
      alert('Error sending inquiry: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-on-surface mb-2">Property Not Found</h2>
          <p className="text-on-surface/70">{error || 'The property you are looking for does not exist.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Property Images */}
          <div className="lg:col-span-2">
            <div className="bg-surface-container rounded-xl shadow-lg overflow-hidden border border-outline/20">
              {/* Main Image */}
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src={property.images?.[0]?.url || '/api/placeholder/800/450'}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Image Gallery */}
              {property.images && property.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-4">
                  {property.images.slice(1, 5).map((image, index) => (
                    <img
                      key={index}
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Property Details */}
            <div className="bg-surface-container rounded-xl shadow-lg p-6 border border-outline/20 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold text-on-surface">{property.title}</h1>
                <button
                  onClick={handleFavoriteToggle}
                  className="text-2xl hover:scale-110 transition-transform"
                >
                  {isFavorite ? '❤️' : '🤍'}
                </button>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-3xl font-bold text-primary">
                    ${property.price.toLocaleString()}
                  </div>
                  {property.originalPrice && property.originalPrice > property.price && (
                    <div className="text-sm text-green-600">
                      Save ${(property.originalPrice - property.price).toLocaleString()}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                    property.status === 'Available' ? 'bg-green-100 text-green-800' :
                    property.status === 'Sold' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {property.status}
                  </span>
                </div>
              </div>

              {/* Specifications */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-on-surface">{property.specs.bedrooms}</div>
                  <div className="text-sm text-on-surface/70">Bedrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-on-surface">{property.specs.bathrooms}</div>
                  <div className="text-sm text-on-surface/70">Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-on-surface">{property.specs.sqft}</div>
                  <div className="text-sm text-on-surface/70">Sq. Ft.</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-on-surface">{property.specs.parking || 0}</div>
                  <div className="text-sm text-on-surface/70">Parking</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-on-surface mb-2">Description</h3>
                <p className="text-on-surface/70 leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-on-surface mb-2">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((amenity, index) => (
                      <span
                        key={index}
                        className="inline-flex px-3 py-1 text-sm bg-surface text-on-surface rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-on-surface mb-2">Location</h3>
                <div className="text-on-surface/70">
                  <p>{property.location.address}</p>
                  <p>{property.location.city}, {property.location.region}</p>
                  <p>{property.location.postalCode}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="flex-1 bg-primary text-on-primary px-6 py-3 rounded-lg hover:bg-primary-container transition-colors font-semibold"
                >
                  Book Property
                </button>
                <button
                  onClick={handleInquiry}
                  className="flex-1 bg-surface text-on-surface border border-outline/30 px-6 py-3 rounded-lg hover:bg-surface-container transition-colors font-semibold"
                >
                  Send Inquiry
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Information */}
            <div className="bg-surface-container rounded-xl shadow-lg p-6 border border-outline/20">
              <h3 className="text-lg font-semibold text-on-surface mb-4">Property Agent</h3>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-on-primary font-bold text-2xl">
                    {property.agent.name.charAt(0)}
                  </span>
                </div>
                <div className="font-semibold text-on-surface">{property.agent.name}</div>
                <div className="text-sm text-on-surface/70">{property.agent.company}</div>
                <div className="text-sm text-on-surface/70 mt-2">
                  <p>{property.agent.email}</p>
                  <p>{property.agent.phone}</p>
                </div>
              </div>
            </div>

            {/* Property Features */}
            <div className="bg-surface-container rounded-xl shadow-lg p-6 border border-outline/20">
              <h3 className="text-lg font-semibold text-on-surface mb-4">Property Features</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-on-surface/70">Type</span>
                  <span className="font-medium text-on-surface">{property.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface/70">Category</span>
                  <span className="font-medium text-on-surface">{property.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface/70">Year Built</span>
                  <span className="font-medium text-on-surface">{property.specs.yearBuilt || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface/70">Stories</span>
                  <span className="font-medium text-on-surface">{property.specs.stories || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50" onClick={() => setShowBookingForm(false)} />
            <div className="relative bg-surface rounded-xl shadow-2xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-on-surface mb-4">Book Property</h2>
              
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Booking Type</label>
                  <select
                    value={bookingData.bookingType}
                    onChange={(e) => setBookingData({...bookingData, bookingType: e.target.value})}
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="Site Visit">Site Visit</option>
                    <option value="Token Amount">Token Amount</option>
                    <option value="Full Payment">Full Payment</option>
                    <option value="EMI Booking">EMI Booking</option>
                  </select>
                </div>

                {bookingData.bookingType !== 'Site Visit' && (
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">Amount ($)</label>
                    <input
                      type="number"
                      value={bookingData.amount}
                      onChange={(e) => setBookingData({...bookingData, amount: e.target.value})}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter amount"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">Date</label>
                    <input
                      type="date"
                      value={bookingData.scheduledDate}
                      onChange={(e) => setBookingData({...bookingData, scheduledDate: e.target.value})}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1">Time</label>
                    <input
                      type="time"
                      value={bookingData.scheduledTime}
                      onChange={(e) => setBookingData({...bookingData, scheduledTime: e.target.value})}
                      className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Notes</label>
                  <textarea
                    value={bookingData.notes}
                    onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows={3}
                    placeholder="Any special requirements..."
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="flex-1 px-4 py-2 border border-outline/30 rounded-lg hover:bg-surface transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-on-primary px-4 py-2 rounded-lg hover:bg-primary-container transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetailNew;
