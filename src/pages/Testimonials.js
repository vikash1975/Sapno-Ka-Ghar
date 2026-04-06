import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Testimonials = () => {
  const [filter, setFilter] = useState('all');

  const testimonials = [
    {
      id: 1,
      name: 'Rahul & Priya Sharma',
      location: 'Mumbai',
      property: '3BHK Apartment in Bandra',
      rating: 5,
      text: 'Sapno Ka Ghar made our dream of owning a 3BHK in Mumbai a reality. Their team was professional, supportive, and found us the perfect home within our budget. The entire process was smooth and transparent.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=100',
      date: '2024',
      category: 'buying'
    },
    {
      id: 2,
      name: 'Anita Verma',
      location: 'Delhi',
      property: '2BHK Flat in Dwarka',
      rating: 5,
      text: 'Sold my property through them in just 15 days! Got the best price and smooth documentation. The team handled everything professionally. Highly recommended for anyone looking to sell their property.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=100',
      date: '2024',
      category: 'selling'
    },
    {
      id: 3,
      name: 'Rajesh Kumar',
      location: 'Bangalore',
      property: 'Property Management Services',
      rating: 5,
      text: 'Excellent property management service. They take care of everything while I enjoy my rental income stress-free. Regular updates, proper maintenance, and great tenant management. Best service in Bangalore!',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&w=100',
      date: '2023',
      category: 'management'
    },
    {
      id: 4,
      name: 'Meera & Suresh Patel',
      location: 'Pune',
      property: '4BHK Villa in Koregaon Park',
      rating: 5,
      text: 'Found our dream villa in Pune through Sapno Ka Ghar. The team understood our requirements perfectly and showed us properties that matched exactly what we wanted. Great negotiation skills too!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=100',
      date: '2024',
      category: 'buying'
    },
    {
      id: 5,
      name: 'Amit Singh',
      location: 'Hyderabad',
      property: 'Investment Property',
      rating: 4,
      text: 'Great investment advice from their team. Helped me identify profitable properties and guided me through the entire investment process. ROI has been excellent. Thank you team Sapno Ka Ghar!',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=100',
      date: '2023',
      category: 'investment'
    },
    {
      id: 6,
      name: 'Kavita Reddy',
      location: 'Chennai',
      property: '2BHK in Adyar',
      rating: 5,
      text: 'Amazing service! As a first-time homebuyer, I was nervous but their team guided me through every step. From property search to loan approval to registration - everything was handled perfectly.',
      image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&w=100',
      date: '2024',
      category: 'buying'
    },
    {
      id: 7,
      name: 'Vikram Malhotra',
      location: 'Gurgaon',
      property: 'Commercial Office Space',
      rating: 5,
      text: 'Found the perfect office space for my startup. Great location, excellent price, and smooth documentation. Their commercial property team is very knowledgeable and professional.',
      image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&w=100',
      date: '2023',
      category: 'commercial'
    },
    {
      id: 8,
      name: 'Neha & Rohan Sharma',
      location: 'Noida',
      property: '3BHK in Sector 62',
      rating: 5,
      text: 'Wonderful experience buying our first home. The team was patient, showed us multiple options, and helped us find the perfect place within our budget. Highly recommend their services!',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&w=100',
      date: '2024',
      category: 'buying'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Reviews' },
    { value: 'buying', label: 'Property Buying' },
    { value: 'selling', label: 'Property Selling' },
    { value: 'management', label: 'Property Management' },
    { value: 'investment', label: 'Investment' },
    { value: 'commercial', label: 'Commercial' }
  ];

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === filter);

  const stats = [
    { number: '50,000+', label: 'Happy Customers' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '13+', label: 'Years of Trust' },
    { number: '20+', label: 'Cities' }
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
              Customer Stories
            </h1>
            <p className="text-xl md:text-2xl text-on-surface opacity-90">
              Real Experiences from Happy Homeowners
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</h3>
                <p className="text-on-surface">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setFilter(category.value)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  filter === category.value
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-surface-container p-6 rounded-xl hover:shadow-xl transition-all"
              >
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span 
                      key={star} 
                      className={`text-xl ${star <= testimonial.rating ? 'text-primary' : 'text-outline/30'}`}
                    >
                      ⭐
                    </span>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-on-surface mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Customer Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-primary">{testimonial.name}</h4>
                      <p className="text-on-surface text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-on-surface/70">{testimonial.date}</p>
                    <p className="text-xs text-primary font-medium">{testimonial.property}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Video Testimonials
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface max-w-3xl mx-auto">
              Hear directly from our customers about their experience with Sapno Ka Ghar
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: item * 0.2 }}
                className="bg-background rounded-xl overflow-hidden shadow-lg"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">▶️</div>
                    <p className="text-on-surface">Customer Story {item}</p>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-primary mb-2">Happy Customer {item}</h4>
                  <p className="text-on-surface text-sm">Watch their journey with Sapno Ka Ghar</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Awards & Recognition
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '🏆', title: 'Best Real Estate Portal', year: '2023' },
              { icon: '⭐', title: 'Customer Choice Award', year: '2022' },
              { icon: '🎯', title: 'Excellence in Service', year: '2023' },
              { icon: '💎', title: 'Trusted Brand Award', year: '2024' }
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center bg-surface-container p-6 rounded-xl"
              >
                <div className="text-5xl mb-4">{award.icon}</div>
                <h3 className="font-semibold text-primary mb-2">{award.title}</h3>
                <p className="text-on-surface">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
              Join Our Happy Community
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-lg text-on-surface max-w-3xl mx-auto">
              Become part of thousands of families who found their dream home with us
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-background p-8 rounded-xl text-center"
            >
              <div className="text-6xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-primary mb-4">Download Our App</h3>
              <p className="text-on-surface mb-6">Browse properties on the go with our mobile app</p>
              <div className="flex justify-center space-x-4">
                <button className="bg-surface-container px-4 py-2 rounded-lg text-sm">App Store</button>
                <button className="bg-surface-container px-4 py-2 rounded-lg text-sm">Play Store</button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-background p-8 rounded-xl text-center"
            >
              <div className="text-6xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-primary mb-4">Newsletter</h3>
              <p className="text-on-surface mb-6">Get latest property updates and exclusive offers</p>
              <div className="flex justify-center">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-surface-container px-4 py-2 rounded-l-lg text-on-background outline-none"
                />
                <button className="gilded-button px-4 py-2 rounded-r-lg">Subscribe</button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-background p-8 rounded-xl text-center"
            >
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-primary mb-4">Community</h3>
              <p className="text-on-surface mb-6">Join our community of 50,000+ happy homeowners</p>
              <div className="flex justify-center space-x-4">
                {['FB', 'IG', 'TW', 'LI'].map((social) => (
                  <button
                    key={social}
                    className="w-10 h-10 bg-surface-container rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors text-sm"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </motion.div>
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
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-on-primary/90 mb-8">
              Join thousands of happy families who found their perfect home with us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/properties"
                className="gilded-button px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform"
              >
                Find Your Dream Home
              </Link>
              <Link 
                to="/contact"
                className="bg-transparent border-2 border-on-primary text-on-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-on-primary hover:text-primary transition-all"
              >
                Share Your Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
