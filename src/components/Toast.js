import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ message, type, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-primary text-on-primary border border-primary/20';
      case 'error':
        return 'bg-error text-on-error border border-error/20';
      case 'warning':
        return 'bg-surface-container text-on-surface border border-outline/30';
      case 'info':
        return 'bg-secondary-container text-on-secondary-container border border-secondary/20';
      default:
        return 'bg-surface text-on-surface border border-outline/30';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return '';
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'success':
        return 'text-on-primary';
      case 'error':
        return 'text-on-error';
      case 'warning':
        return 'text-primary';
      case 'info':
        return 'text-on-secondary-container';
      default:
        return 'text-on-surface';
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -100, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -100, scale: 0.8 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl ${getToastStyles()} min-w-[300px] max-w-md toast-glass`}
      >
        <div className="flex items-center gap-3">
          <span className={`text-xl font-bold ${getIconColor()}`}>{getIcon()}</span>
          <p className="text-sm font-medium">{message}</p>
        </div>
        <button
          onClick={onClose}
          className={`ml-auto opacity-70 hover:opacity-100 transition-opacity text-lg ${getIconColor()}`}
        >
          ✕
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
