import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();
  return (
    <main className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 scale-105">
        <img 
          alt="Sapno Ka Ghar - Dream Home" 
          className="w-full h-screen object-cover brightness-[0.4]" 
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&w=1600"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>
      
      {/* Content Layer */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-4"
        >
          <span className="font-label text-primary text-[10px] tracking-[0.3rem] uppercase font-bold opacity-80 block mb-6">
            SAPNO KA GHAR - ESTD 2012
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-headline text-5xl md:text-8xl lg:text-9xl mb-8 tracking-tighter text-on-surface leading-[0.9] text-glow"
        >
          {isAuthenticated ? (
            <>
              Welcome Back, <br/>
              <span className="italic font-normal">{user?.name}</span>
            </>
          ) : (
            <>
              Find Your <br/>
              <span className="italic font-normal">Dream Home</span>
            </>
          )}
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="flex flex-col items-center gap-10"
        >
          <p className="font-body text-lg md:text-xl text-on-surface-variant/80 max-w-xl mx-auto font-light leading-relaxed">
            {isAuthenticated 
              ? `Welcome back ${user?.name}! Ready to find your perfect property?`
              : "India's Most Trusted Real Estate Company - Promise to Bring Your Dream Home to Reality"
            }
          </p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {isAuthenticated ? (
              <>
                <Link 
                  to="/properties"
                  className="gilded-button px-12 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-2xl"
                >
                  Browse Properties
                </Link>
                <Link 
                  to="/profile"
                  className="bg-surface/80 backdrop-blur-sm border border-outline/30 px-12 py-4 rounded-full text-lg font-semibold text-on-surface hover:bg-surface hover:scale-105 transition-all"
                >
                  My Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link 
                  to="/properties"
                  className="gilded-button px-12 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-2xl"
                >
                  Find Homes
                </Link>
                <Link 
                  to="/about"
                  className="bg-surface/80 backdrop-blur-sm border border-outline/30 px-12 py-4 rounded-full text-lg font-semibold text-on-surface hover:bg-surface hover:scale-105 transition-all"
                >
                  About Us
                </Link>
              </>
            )}
          </motion.div>

          {/* Auth Section - Only show for non-authenticated users */}
          {!isAuthenticated && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 1.0 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6"
            >
              <Link 
                to="/login"
                className="bg-surface/80 backdrop-blur-sm border border-outline/30 px-8 py-3 rounded-full text-base font-medium text-on-surface hover:bg-surface hover:scale-105 transition-all"
              >
                Sign In
              </Link>
              <Link 
                to="/register"
                className="gilded-button px-8 py-3 rounded-full text-base font-medium hover:scale-105 transition-transform shadow-xl"
              >
                Register
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-on-surface/60 text-sm font-body">Scroll Down</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
};

export default LandingPage;
