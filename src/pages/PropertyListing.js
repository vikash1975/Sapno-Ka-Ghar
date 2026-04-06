import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

const PropertyListing = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProperties, setFilteredProperties] = useState(properties);

  useEffect(() => {
    const filtered = properties.filter(property =>
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProperties(filtered);
  }, [searchTerm]);

  return (
    <div className="flex-grow bg-background text-on-background">
      {/* Hero Section */}
      <section className="relative h-[40vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-background/90 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3")'
          }}
        />
        <div className="relative z-20 h-full flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto px-6"
          >
            <h1 className="text-5xl md:text-7xl font-headline text-primary mb-6">
              Find Your Dream Home
            </h1>
            <p className="text-xl md:text-2xl text-on-surface opacity-90">
              Discover luxury properties across India
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Search by location, property type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-6 py-4 bg-surface-container border border-outline/30 rounded-xl focus:outline-none focus:border-primary text-on-background placeholder:text-on-surface/50"
              />
              <button className="gilded-button px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-transform">
                Search Properties
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Available Properties
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'} Found
            </p>
          </motion.div>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 * index }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-primary mb-4">No Properties Found</h3>
              <p className="text-on-surface mb-8">
                Try adjusting your search criteria to find more properties.
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="gilded-button px-6 py-3 rounded-full hover:scale-105 transition-transform"
              >
                Clear Search
              </button>
            </motion.div>
          )}

          {/* Load More Button */}
          {filteredProperties.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center mt-16"
            >
              <button className="bg-surface-container border border-outline/30 px-8 py-4 rounded-xl font-semibold hover:bg-surface-container-high transition-colors">
                Load More Properties
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Why Choose Sapno Ka Ghar?
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🏠',
                title: 'Verified Properties',
                description: 'All properties are verified and authenticated by our expert team'
              },
              {
                icon: '💰',
                title: 'Best Prices',
                description: 'Get the best deals with transparent pricing and no hidden charges'
              },
              {
                icon: '🤝',
                title: 'Expert Support',
                description: 'Dedicated support team to help you throughout the buying process'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-on-surface">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-container">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-headline text-on-primary mb-6">
              Need Help Finding Your Dream Home?
            </h2>
            <p className="text-xl text-on-primary/90 mb-8">
              Our expert team is here to help you find the perfect property
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="gilded-button px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform"
              >
                Call Us Now
              </a>
              <button className="bg-transparent border-2 border-on-primary text-on-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-on-primary hover:text-primary transition-all">
                Schedule Visit
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PropertyListing;
