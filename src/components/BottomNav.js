import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BottomNav = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  
  // Don't show bottom nav on auth pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }
  
  return (
    <nav className="fixed bottom-8 w-full flex justify-center z-50 hidden md:block">
      <div className="glass-effect w-[90%] max-w-md rounded-full px-6 py-3 flex justify-between items-center shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-outline-variant/15">
        <Link to="/" className="text-white/50 p-3 hover:text-white transition-colors">
          <span className="material-symbols-outlined">home</span>
        </Link>
        
        {isAuthenticated ? (
          <>
            <Link to="/properties" className="bg-primary text-background rounded-full p-3 transition-transform duration-500 scale-110">
              <span className="material-symbols-outlined">search</span>
            </Link>
            <button className="text-white/50 p-3 hover:text-white transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <div className="text-white/50 p-3 hover:text-white transition-colors">
              <span className="material-symbols-outlined">person</span>
            </div>
          </>
        ) : (
          <>
            <Link to="/properties" className="text-white/50 p-3 hover:text-white transition-colors">
              <span className="material-symbols-outlined">search</span>
            </Link>
            <Link to="/login" className="text-white/50 p-3 hover:text-white transition-colors">
              <span className="material-symbols-outlined">login</span>
            </Link>
            <Link to="/register" className="bg-primary text-background rounded-full p-3 transition-transform duration-500 scale-110">
              <span className="material-symbols-outlined">person_add</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default BottomNav;
