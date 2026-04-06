import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', to: '/about' },
        { name: 'Our Services', to: '/services' },
        { name: 'Testimonials', to: '/testimonials' },
        { name: 'Careers', to: '/careers' },
        { name: 'Contact Us', to: '/contact' }
      ]
    },
    {
      title: 'Properties',
      links: [
        { name: 'Buy Property', to: '/properties?purpose=buy' },
        { name: 'Sell Property', to: '/properties?purpose=sell' },
        { name: 'Rent Property', to: '/properties?purpose=rent' },
        { name: 'Commercial', to: '/properties?type=commercial' },
        { name: 'New Projects', to: '/properties?new=true' }
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Property Management', to: '/services#management' },
        { name: 'Investment Advisory', to: '/services#investment' },
        { name: 'Legal Assistance', to: '/services#legal' },
        { name: 'Home Loans', to: '/services#loans' },
        { name: 'Valuation', to: '/services#valuation' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', to: '/help' },
        { name: 'FAQ', to: '/faq' },
        { name: 'Privacy Policy', to: '/privacy' },
        { name: 'Terms & Conditions', to: '/terms' },
        { name: 'Sitemap', to: '/sitemap' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' }
  ];

  const contactInfo = [
    { icon: '📞', text: '+91 98765 43210' },
    { icon: '✉️', text: 'info@sapnokaghar.com' },
    { icon: '🏢', text: '123, Marine Drive, Mumbai' },
    { icon: '⏰', text: 'Mon-Sat: 9AM-7PM' }
  ];

  return (
    <footer className="bg-surface text-on-surface">
      {/* Main Footer */}
      <div className="bg-surface-container">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <Link to="/" className="inline-block mb-6">
                <h2 className="text-3xl font-headline text-primary">Sapno Ka Ghar</h2>
                <p className="text-sm text-on-surface/70">Where Dreams Find Their Home</p>
              </Link>
              
              <p className="text-on-surface mb-6 leading-relaxed">
                India's most trusted real estate platform, helping families find their perfect homes since 2010. 
                With 50,000+ happy customers and 20+ cities, we make your dream home a reality.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-primary">{info.icon}</span>
                    <span className="text-on-surface">{info.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-primary mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        to={link.to}
                        className="text-on-surface hover:text-primary transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-surface border-t border-outline/20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-4 md:mb-0"
            >
              <p className="text-on-surface/70">
                © {currentYear} Sapno Ka Ghar. All rights reserved. Made with ❤️ in India
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center space-x-6"
            >
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-surface-container rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
                    title={social.name}
                  >
                    <span className="text-primary">{social.icon}</span>
                  </a>
                ))}
              </div>

              {/* App Download Buttons */}
              <div className="flex space-x-3 ml-6">
                <button className="bg-surface-container px-3 py-2 rounded-lg hover:bg-surface-container-high transition-colors">
                  <span className="text-xs">📱 App Store</span>
                </button>
                <button className="bg-surface-container px-3 py-2 rounded-lg hover:bg-surface-container-high transition-colors">
                  <span className="text-xs">🤖 Play Store</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 pt-8 border-t border-outline/20"
          >
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-container rounded-lg flex items-center justify-center">
                  <span className="text-on-primary font-bold text-sm">S</span>
                </div>
                <h3 className="font-headline text-xl font-bold text-primary">Sapno Ka Ghar</h3>
              </div>
              <p className="text-on-surface mb-6 max-w-md">
                India's Most Trusted Real Estate Company - 13+ Years of Trust and 50,000+ Happy Families
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8">
                <div className="flex items-center space-x-2">
                  <span className="text-primary">🔒</span>
                  <span className="text-sm text-on-surface/70">Secure Payments</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">✓</span>
                  <span className="text-sm text-on-surface/70">Verified Listings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">🏆</span>
                  <span className="text-sm text-on-surface/70">Award Winning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">⭐</span>
                  <span className="text-sm text-on-surface/70">4.9/5 Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">🌐</span>
                  <span className="text-sm text-on-surface/70">ISO Certified</span>
                </div>
                <span className="text-primary">⭐</span>
                <span className="text-sm text-on-surface/70">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-primary">🌐</span>
                <span className="text-sm text-on-surface/70">ISO Certified</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
          title="Chat on WhatsApp"
        >
          <span className="text-2xl">💬</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
