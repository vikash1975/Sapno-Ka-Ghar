import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitStatus('Thank you for contacting us! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  const offices = [
    {
      city: 'Mumbai',
      address: '123, Marine Drive, Bandra West, Mumbai - 400050',
      phone: '+91 98765 43210',
      email: 'mumbai@sapnokaghar.com',
      hours: '9:00 AM - 7:00 PM'
    },
    {
      city: 'Delhi',
      address: '456, Connaught Place, New Delhi - 110001',
      phone: '+91 98765 43211',
      email: 'delhi@sapnokaghar.com',
      hours: '9:00 AM - 7:00 PM'
    },
    {
      city: 'Bangalore',
      address: '789, MG Road, Bangalore - 560001',
      phone: '+91 98765 43212',
      email: 'bangalore@sapnokaghar.com',
      hours: '9:00 AM - 7:00 PM'
    },
    {
      city: 'Pune',
      address: '321, Koregaon Park, Pune - 411001',
      phone: '+91 98765 43213',
      email: 'pune@sapnokaghar.com',
      hours: '9:00 AM - 7:00 PM'
    }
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
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-on-surface opacity-90">
              Get in Touch - We're Here to Help
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: '📞',
                title: 'Call Us',
                info: '+91 98765 43210',
                subinfo: 'Mon-Sat: 9AM-7PM'
              },
              {
                icon: '✉️',
                title: 'Email Us',
                info: 'info@sapnokaghar.com',
                subinfo: '24/7 Support'
              },
              {
                icon: '🏢',
                title: 'Visit Us',
                info: '20+ Offices',
                subinfo: 'Across India'
              },
              {
                icon: '💬',
                title: 'WhatsApp',
                info: '+91 98765 43210',
                subinfo: 'Instant Reply'
              }
            ].map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-surface-container p-6 rounded-xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{info.icon}</div>
                <h3 className="font-semibold text-primary mb-2">{info.title}</h3>
                <p className="text-on-surface font-medium">{info.info}</p>
                <p className="text-on-surface/70 text-sm">{info.subinfo}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Send us a Message</h2>
              
              {submitStatus && (
                <div className="bg-primary/20 border border-primary p-4 rounded-lg mb-6">
                  <p className="text-primary">{submitStatus}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-on-surface mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-on-surface mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-on-surface mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-on-surface mb-2">Service Interested In</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background"
                  >
                    <option value="">Select a service</option>
                    <option value="buying">Property Buying</option>
                    <option value="selling">Property Selling</option>
                    <option value="renting">Property Renting</option>
                    <option value="management">Property Management</option>
                    <option value="investment">Investment Advisory</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-on-surface mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-surface-container border border-outline/30 rounded-lg focus:outline-none focus:border-primary text-on-background resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gilded-button py-4 rounded-lg text-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* Map and Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="bg-surface-container rounded-xl overflow-hidden h-96">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/20">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <p className="text-on-surface">Interactive Map</p>
                    <p className="text-on-surface/70 text-sm">20+ Office Locations</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-surface-container p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-primary mb-6">Need Quick Help?</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="font-semibold">WhatsApp Support</p>
                      <p className="text-on-surface">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">⏰</span>
                    <div>
                      <p className="font-semibold">Working Hours</p>
                      <p className="text-on-surface">Mon-Sat: 9:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">🌐</span>
                    <div>
                      <p className="font-semibold">Website</p>
                      <p className="text-primary">www.sapnokaghar.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-surface-container p-6 rounded-xl">
                <h3 className="text-xl font-bold text-primary mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {['Facebook', 'Instagram', 'Twitter', 'LinkedIn', 'YouTube'].map((social) => (
                    <button
                      key={social}
                      className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary/30 transition-colors"
                    >
                      <span className="text-primary text-sm">{social[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Our Office Locations
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface max-w-3xl mx-auto">
              Visit us at any of our conveniently located offices across India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-background p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-bold text-primary mb-4">{office.city}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <span className="text-primary mt-1">📍</span>
                    <p className="text-on-surface">{office.address}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">📞</span>
                    <p className="text-on-surface">{office.phone}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">✉️</span>
                    <p className="text-on-surface">{office.email}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">⏰</span>
                    <p className="text-on-surface">{office.hours}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'How do I start the process of buying a property?',
                a: 'Simply contact us through our website, call us, or visit our nearest office. Our experts will guide you through the entire process.'
              },
              {
                q: 'What are your service charges?',
                a: 'Our standard commission is 2% for buying and selling services. Other services have customized pricing based on your requirements.'
              },
              {
                q: 'Do you provide home loan assistance?',
                a: 'Yes, we have partnerships with leading banks and can help you get the best home loan deals with competitive interest rates.'
              },
              {
                q: 'How long does it take to sell a property?',
                a: 'On average, it takes 15-30 days to sell a property through our network, depending on location, price, and market conditions.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-surface-container p-6 rounded-xl"
              >
                <h3 className="text-lg font-semibold text-primary mb-3">{faq.q}</h3>
                <p className="text-on-surface">{faq.a}</p>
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
              Our expert team is just a call away to help you find the perfect property
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/properties"
                className="gilded-button px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform"
              >
                Browse Properties
              </Link>
              <a 
                href="tel:+919876543210"
                className="bg-transparent border-2 border-on-primary text-on-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-on-primary hover:text-primary transition-all"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
