import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { adBanners } from '@/lib/data';

const AdBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % adBanners.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="px-6 md:px-12 lg:px-20 py-4">
      <div className="relative h-20 md:h-28 rounded-lg overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={adBanners[current].id}
            src={adBanners[current].image}
            alt={adBanners[current].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent flex items-center px-6">
          <p className="text-foreground font-heading font-bold text-sm md:text-lg">{adBanners[current].alt}</p>
        </div>
      </div>
    </div>
  );
};

export default AdBanner;
