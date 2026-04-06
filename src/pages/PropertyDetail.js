import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { properties } from '../data/properties';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const foundProperty = properties.find(p => p.id === parseInt(id));
    setProperty(foundProperty);
  }, [id]);

  if (!property) {
    return (
      <div className="flex-grow bg-background text-on-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Property Not Found</h1>
          <p className="text-on-surface mb-8">The property you're looking for doesn't exist.</p>
          <Link to="/properties" className="gilded-button px-6 py-3 rounded-full">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-background text-on-background">
      {/* Hero Image Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-background/90 z-10" />
        <img 
          src={property.images[activeImageIndex]} 
          alt={property.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl font-headline mb-4">{property.title}</h1>
            <p className="text-xl md:text-2xl">{property.location}</p>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {property.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={`w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${
                  activeImageIndex === index ? 'border-primary scale-110' : 'border-outline/30'
                }`}
              >
                <img 
                  src={image} 
                  alt={`${property.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Property Details */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              {/* Overview */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-primary mb-6">Property Overview</h2>
                <p className="text-lg text-on-surface leading-relaxed mb-6">
                  {property.description}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-surface-container p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{property.specs.bedrooms}</div>
                    <div className="text-sm text-on-surface">Bedrooms</div>
                  </div>
                  <div className="bg-surface-container p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{property.specs.bathrooms}</div>
                    <div className="text-sm text-on-surface">Bathrooms</div>
                  </div>
                  <div className="bg-surface-container p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{property.specs.area}</div>
                    <div className="text-sm text-on-surface">Sq Ft</div>
                  </div>
                  <div className="bg-surface-container p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{property.specs.garage}</div>
                    <div className="text-sm text-on-surface">Garage</div>
                  </div>
                </div>
              </motion.div>

              {/* Amenities */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold text-primary mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <span className="text-primary">✓</span>
                      <span className="text-on-surface">{amenity}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Curator's Note */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-surface-container p-8 rounded-xl"
              >
                <h2 className="text-2xl font-bold text-primary mb-4">Curator's Note</h2>
                <p className="text-on-surface italic">"{property.curatorNote}"</p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Price Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="bg-surface-container p-6 rounded-xl sticky top-24"
              >
                <div className="text-3xl font-bold text-primary mb-2">{property.price}</div>
                <div className="text-on-surface mb-6">{property.category}</div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-primary">📍</span>
                    <span className="text-on-surface">{property.location}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-primary">🏠</span>
                    <span className="text-on-surface">{property.type}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-primary">⭐</span>
                    <span className="text-on-surface">Premium Property</span>
                  </div>
                </div>

                <button className="w-full gilded-button py-4 rounded-xl font-semibold hover:scale-105 transition-transform mb-4">
                  Schedule Viewing
                </button>
                <button className="w-full bg-surface-container border border-outline/30 py-4 rounded-xl font-semibold hover:bg-surface-container-high transition-colors">
                  Contact Agent
                </button>
              </motion.div>

              {/* Agent Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="bg-surface-container p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold text-primary mb-4">Property Agent</h3>
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=100"
                    alt="Agent"
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-on-background">Rajesh Sharma</div>
                    <div className="text-sm text-on-surface">Senior Property Consultant</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-primary">📞</span>
                    <span className="text-on-surface">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-primary">✉️</span>
                    <span className="text-on-surface">rajesh@sapnokaghar.com</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Interested in This Property?
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface">
              Get in touch with us to schedule a viewing or get more information
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background p-8 rounded-xl"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-on-surface mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-on-surface mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-on-surface mb-2">Phone Number *</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-on-surface mb-2">Message *</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background resize-none"
                  placeholder="Tell us about your interest in this property..."
                />
              </div>

              <button
                type="submit"
                className="w-full gilded-button py-4 rounded-xl font-semibold hover:scale-105 transition-transform"
              >
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Similar Properties */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Similar Properties
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {properties
              .filter(p => p.id !== property.id && p.category === property.category)
              .slice(0, 3)
              .map((similarProperty, index) => (
                <motion.div
                  key={similarProperty.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="bg-surface-container rounded-xl overflow-hidden hover:shadow-xl transition-shadow">
                    <img 
                      src={similarProperty.images[0]} 
                      alt={similarProperty.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-primary mb-2">{similarProperty.title}</h3>
                      <p className="text-on-surface mb-4">{similarProperty.location}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-primary">{similarProperty.price}</span>
                        <Link 
                          to={`/property/${similarProperty.id}`}
                          className="text-primary hover:underline"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertyDetail;
