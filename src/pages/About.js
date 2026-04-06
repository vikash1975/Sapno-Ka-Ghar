import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="flex-grow bg-background text-on-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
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
              About Sapno Ka Ghar
            </h1>
            <p className="text-xl md:text-2xl text-on-surface opacity-90">
              Where Dreams Find Their Home Since 2010
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-lg text-on-surface mb-6 leading-relaxed">
                Founded in 2010, Sapno Ka Ghar began with a simple mission: to help every Indian family find their perfect home. What started as a small office in Mumbai has grown into one of India's most trusted real estate platforms.
              </p>
              <p className="text-lg text-on-surface mb-6 leading-relaxed">
                We believe that a home is more than just four walls—it's where memories are made, dreams are nurtured, and futures are built. Our team of dedicated professionals works tirelessly to make the home-buying journey smooth, transparent, and joyful for millions of families.
              </p>
              <p className="text-lg text-on-surface leading-relaxed">
                Today, we pride ourselves on having helped over 50,000 families find their dream homes across 20+ cities, with a portfolio ranging from affordable apartments to luxury villas.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-surface-container p-6 rounded-lg">
                    <h3 className="text-3xl font-bold text-primary mb-2">50K+</h3>
                    <p className="text-on-surface">Happy Families</p>
                  </div>
                  <div className="bg-surface-container p-6 rounded-lg">
                    <h3 className="text-3xl font-bold text-primary mb-2">20+</h3>
                    <p className="text-on-surface">Cities</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-surface-container p-6 rounded-lg">
                    <h3 className="text-3xl font-bold text-primary mb-2">13+</h3>
                    <p className="text-on-surface">Years</p>
                  </div>
                  <div className="bg-surface-container p-6 rounded-lg">
                    <h3 className="text-3xl font-bold text-primary mb-2">1000+</h3>
                    <p className="text-on-surface">Properties</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Our Values
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🏠',
                title: 'Trust First',
                description: 'We build lasting relationships through transparency, honesty, and integrity in every interaction.'
              },
              {
                icon: '❤️',
                title: 'Customer Care',
                description: 'Your dreams are our priority. We go beyond expectations to make your journey memorable.'
              },
              {
                icon: '🌟',
                title: 'Excellence',
                description: 'From property selection to service delivery, we strive for perfection in everything we do.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-background p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-4">{value.title}</h3>
                <p className="text-on-surface leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Leadership Team
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                name: 'Rajesh Sharma',
                role: 'Founder & CEO',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=150'
              },
              {
                name: 'Priya Patel',
                role: 'COO',
                image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=150'
              },
              {
                name: 'Amit Kumar',
                role: 'CTO',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&w=150'
              },
              {
                name: 'Sneha Reddy',
                role: 'Head of Sales',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=150'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-primary"
                  />
                </div>
                <h3 className="text-xl font-bold text-on-background mb-2">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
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
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl text-on-primary/90 mb-8">
              Join thousands of happy families who found their perfect home with us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/properties"
                className="gilded-button px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform"
              >
                Browse Properties
              </Link>
              <Link 
                to="/contact"
                className="bg-transparent border-2 border-on-primary text-on-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-on-primary hover:text-primary transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
