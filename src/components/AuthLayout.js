import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxCx0NiUALOmjxWFF203NjACxuAGaZOq-EwHoWuPCKojy3ZG-ATy5j_FmM98eO5s-h6oogoIXOdUpX57uspSlluPAEl5aL4v8cr917yglZlpIMf8T4Q0yMWs74q2mJjVgCfwNm0_AArHuRAtG9eY8sgxMdRM6icDHlda_Q1bnm9LuBdg8cFs9D0ePbOEF-t0Zo7sKugap2WEscNk3uMiFvrS4GFI_FO0iKNwFnPcqsk2vJlgO1wR5V0gX_QMNJIEV5idxC1GC39Y"
            alt="Luxury Property"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background/80 to-background"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl font-headline text-primary font-bold tracking-tighter mb-6"
          >
            SAPNO KA GHAR
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-on-surface max-w-md leading-relaxed mb-8"
          >
            Curated architectural masterpieces for the discerning collector
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">check_circle</span>
              <span>Exclusive property access</span>
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">check_circle</span>
              <span>Personalized recommendations</span>
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">check_circle</span>
              <span>VIP viewing appointments</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side - Auth Form */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16"
      >
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-4xl font-headline text-primary font-bold tracking-tighter mb-4">
              SAPNO KA GHAR
            </h1>
            <p className="text-on-surface-variant">
              {subtitle}
            </p>
          </div>

          {/* Back to Home */}
          <Link 
            to="/"
            className="hidden lg:flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-8"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="text-sm">Back to Home</span>
          </Link>

          {/* Auth Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-headline text-on-surface mb-2">
              {title}
            </h2>
            <p className="text-on-surface-variant mb-8">
              {subtitle}
            </p>
            
            {children}
          </motion.div>

          {/* Mobile Branding */}
          <div className="lg:hidden mt-12 text-center">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="text-sm">Exclusive properties</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="text-sm">VIP service</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthLayout;
