import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PropertyTable from '../components/admin/PropertyTable';
import PropertyForm from '../components/admin/PropertyForm';
import ImageUpload from '../components/admin/ImageUpload';
import BookingTable from '../components/admin/BookingTable';
import BookingForm from '../components/admin/BookingForm';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('properties');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isImageUploadOpen, setIsImageUploadOpen] = useState(false);
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [selectedBookingProperty, setSelectedBookingProperty] = useState(null);
  const { user } = useAuth();

  const tabs = [
    { id: 'properties', label: 'Properties', icon: '🏠' },
    { id: 'add', label: 'Add Property', icon: '➕' },
    { id: 'bookings', label: 'Bookings', icon: '📅' },
    { id: 'new-booking', label: 'New Booking', icon: '📝' },
    { id: 'images', label: 'Image Manager', icon: '🖼️' },
    { id: 'stats', label: 'Statistics', icon: '📊' }
  ];

  const handleEditProperty = (property) => {
    setSelectedProperty(property);
    setIsFormOpen(true);
  };

  const handleManageImages = (property) => {
    setSelectedProperty(property);
    setIsImageUploadOpen(true);
  };

  const handleNewBooking = (property) => {
    setSelectedBookingProperty(property);
    setIsBookingFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedProperty(null);
  };

  const handleCloseImageUpload = () => {
    setIsImageUploadOpen(false);
    setSelectedProperty(null);
  };

  const handleCloseBookingForm = () => {
    setIsBookingFormOpen(false);
    setSelectedBookingProperty(null);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-on-surface">Admin Dashboard</h1>
              <p className="text-on-surface/70 mt-1">Manage properties, images, and content</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-on-surface/70">Logged in as</p>
                <p className="font-semibold text-on-surface">{user?.name}</p>
              </div>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-on-primary font-bold">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-surface border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface hover:text-on-surface/70'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'properties' && (
            <PropertyTable
              onEdit={handleEditProperty}
              onManageImages={handleManageImages}
              onBookProperty={handleNewBooking}
            />
          )}

          {activeTab === 'add' && (
            <PropertyForm
              onClose={handleCloseForm}
              onSuccess={handleCloseForm}
            />
          )}

          {isImageUploadOpen && (
            <ImageUpload
              property={selectedProperty}
              onClose={handleCloseImageUpload}
              onSuccess={handleCloseImageUpload}
            />
          )}

          {isBookingFormOpen && (
            <BookingForm
              property={selectedBookingProperty}
              onClose={handleCloseBookingForm}
              onSuccess={handleCloseBookingForm}
            />
          )}

          {activeTab === 'bookings' && <BookingTable />}

          {activeTab === 'new-booking' && (
            <BookingForm
              property={selectedBookingProperty}
              onClose={handleCloseBookingForm}
              onSuccess={handleCloseBookingForm}
            />
          )}
        </motion.div>
      </div>

      {/* Modals */}
      {isFormOpen && (
        <PropertyForm
          property={selectedProperty}
          onClose={handleCloseForm}
          onSuccess={handleCloseForm}
        />
      )}

      {isImageUploadOpen && (
        <ImageUpload
          property={selectedProperty}
          onClose={handleCloseImageUpload}
          onSuccess={handleCloseImageUpload}
        />
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon, change }) => (
  <div className="bg-surface-container rounded-lg p-6 border border-outline/20">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-on-surface/70">{title}</p>
        <p className="text-2xl font-bold text-on-surface mt-1">{value}</p>
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
    <div className="mt-4">
      <span className={`text-sm font-medium ${
        change.startsWith('+') ? 'text-green-600' : 'text-red-600'
      }`}>
        {change} from last month
      </span>
    </div>
  </div>
);

export default AdminDashboard;
