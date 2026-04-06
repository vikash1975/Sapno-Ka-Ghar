import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PropertyCard = ({ property, index }) => {
  const formatPrice = (price) => {
    return price; // Already in Indian format
  };

  return (
    <motion.article 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col space-y-6"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.7 }}
          className="w-full h-full object-cover" 
          src={property.images[0]} 
          alt={property.title}
        />
        
        <div className="absolute top-6 right-6 z-10">
          <button className="w-12 h-12 glass-effect rounded-full flex items-center justify-center text-white hover:text-primary transition-colors duration-300">
            <span className="material-symbols-outlined">
              {property.featured ? 'favorite' : 'favorite_border'}
            </span>
          </button>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 mb-4">
            <span className="text-primary font-label text-[10px] uppercase tracking-widest font-bold">
              {property.featured ? 'Featured' : 'New Listing'}
            </span>
          </div>
        </div>
      </div>
      
      <div className="space-y-3 px-2">
        <div className="flex justify-between items-end">
          <h3 className="text-3xl font-headline text-on-surface">{property.title}</h3>
          <span className="text-2xl font-body font-extrabold text-primary">
            {formatPrice(property.price)}
          </span>
        </div>
        
        <p className="text-white/60 font-body flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">location_on</span>
          {property.location}
        </p>
        
        <div className="flex gap-6 pt-4 border-t border-outline-variant/15">
          <div className="flex flex-col">
            <span className="text-[10px] font-label uppercase tracking-widest text-white/40">Beds</span>
            <span className="text-on-surface font-bold">{property.specs.bedrooms}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-label uppercase tracking-widest text-white/40">Baths</span>
            <span className="text-on-surface font-bold">{property.specs.bathrooms}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-label uppercase tracking-widest text-white/40">Area</span>
            <span className="text-on-surface font-bold">{property.specs.area}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default PropertyCard;
