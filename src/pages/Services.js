import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: '🏠',
      title: 'Property Buying',
      description: 'Expert guidance through every step of your home buying journey',
      features: ['Property Search', 'Site Visits', 'Negotiation', 'Legal Help'],
      price: '2% Commission'
    },
    {
      icon: '💰',
      title: 'Property Selling',
      description: 'Maximum value for your property with our extensive network',
      features: ['Free Valuation', 'Marketing', 'Buyer Screening', 'Documentation'],
      price: '2% Commission'
    },
    {
      icon: '🔍',
      title: 'Property Management',
      description: 'Complete management solutions for your investment properties',
      features: ['Tenant Screening', 'Rent Collection', 'Maintenance', 'Legal Support'],
      price: 'Starting ₹5,000/month'
    },
    {
      icon: '🏢',
      title: 'Commercial Real Estate',
      description: 'Office spaces, retail spaces, and commercial properties',
      features: ['Location Analysis', 'Space Planning', 'Lease Negotiation', 'ROI Analysis'],
      price: 'Custom Pricing'
    },
    {
      icon: '🏗️',
      title: 'New Construction',
      description: 'Build your dream home with our trusted construction partners',
      features: ['Architecture', 'Construction', 'Quality Control', 'Handover Support'],
      price: 'Project-based'
    },
    {
      icon: '📊',
      title: 'Investment Advisory',
      description: 'Expert advice for real estate investment decisions',
      features: ['Market Analysis', 'ROI Projections', 'Risk Assessment', 'Portfolio Management'],
      price: 'Starting ₹10,000'
    }
  ];

  const process = [
    { step: 1, title: 'Consultation', description: 'Understanding your requirements and preferences' },
    { step: 2, title: 'Property Search', description: 'Finding the perfect match from our extensive database' },
    { step: 3, title: 'Site Visits', description: 'Personalized tours of shortlisted properties' },
    { step: 4, title: 'Negotiation', description: 'Getting the best deal for you' },
    { step: 5, title: 'Documentation', description: 'Smooth and transparent paperwork process' },
    { step: 6, title: 'Handover', description: 'Celebrating your new home together' }
  ];

  return (
    <div className="flex-grow bg-background text-on-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] overflow-hidden">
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
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-on-surface opacity-90">
              Complete Real Estate Solutions Under One Roof
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              What We Offer
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface max-w-3xl mx-auto">
              From finding your dream home to managing your investment portfolio, we offer comprehensive real estate services tailored to your needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-surface-container rounded-xl p-8 hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-on-surface mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-on-surface">
                      <span className="text-primary mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-outline/20 pt-4">
                  <p className="text-primary font-semibold">{service.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Our Process
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface max-w-3xl mx-auto">
              A transparent and efficient process designed to make your real estate journey smooth and hassle-free.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-on-primary mx-auto">
                    {item.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-outline/30 -translate-x-8" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-on-surface">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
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

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                '13+ years of trusted experience',
                '50,000+ happy families served',
                '20+ cities across India',
                '1000+ verified properties',
                'Transparent pricing with no hidden charges',
                'Expert legal and financial guidance'
              ].map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary">✓</span>
                  </div>
                  <p className="text-lg text-on-surface">{point}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-surface-container p-8 rounded-xl"
            >
              <h3 className="text-2xl font-bold text-primary mb-6">Get Started Today</h3>
              <p className="text-on-surface mb-6">
                Ready to begin your real estate journey? Our expert team is here to help you every step of the way.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-primary">📞</span>
                  <span className="text-on-surface">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-primary">✉️</span>
                  <span className="text-on-surface">info@sapnokaghar.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-primary">🏢</span>
                  <span className="text-on-surface">Available in 20+ cities</span>
                </div>
              </div>
              <Link 
                to="/contact"
                className="gilded-button inline-block mt-8 px-6 py-3 rounded-full text-center hover:scale-105 transition-transform"
              >
                Contact Us Now
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Happy Customers
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rahul & Priya Sharma',
                text: 'Sapno Ka Ghar made our dream of owning a 3BHK in Mumbai a reality. Their team was professional and supportive throughout.',
                location: 'Mumbai'
              },
              {
                name: 'Anita Verma',
                text: 'Sold my property through them in just 15 days! Got the best price and smooth documentation. Highly recommended!',
                location: 'Delhi'
              },
              {
                name: 'Rajesh Kumar',
                text: 'Excellent property management service. They take care of everything while I enjoy my rental income stress-free.',
                location: 'Bangalore'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-background p-6 rounded-xl shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-primary text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-on-surface mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-primary">{testimonial.name}</p>
                  <p className="text-on-surface text-sm">{testimonial.location}</p>
                </div>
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
              Let's Find Your Perfect Home
            </h2>
            <p className="text-xl text-on-primary/90 mb-8">
              Get in touch with our experts today and take the first step towards your dream home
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
                Get Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
