import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredContent } from '@/lib/data';

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const item = featuredContent[current];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % featuredContent.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img src={item.bannerImage} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-[15%] left-0 px-6 md:px-12 lg:px-20 max-w-2xl z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-bold text-accent uppercase tracking-wider">{item.category} • {item.year}</span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mt-2 leading-tight">
              {item.title}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mt-3 line-clamp-2">{item.description}</p>
            <div className="flex gap-3 mt-6">
              <Link
                to={`/watch/${item.id}`}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors shadow-glow"
              >
                <Play size={18} /> Watch Now
              </Link>
              <Link
                to={`/watch/${item.id}`}
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-secondary/80 transition-colors"
              >
                <Info size={18} /> More Info
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation dots and arrows */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {featuredContent.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-primary w-6' : 'bg-muted-foreground/40'}`}
          />
        ))}
      </div>

      <button onClick={() => setCurrent(p => (p - 1 + featuredContent.length) % featuredContent.length)} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-background/50 rounded-full text-foreground hover:bg-background/80 transition-colors">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => setCurrent(p => (p + 1) % featuredContent.length)} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-background/50 rounded-full text-foreground hover:bg-background/80 transition-colors">
        <ChevronRight size={20} />
      </button>
    </section>
  );
};

export default HeroSection;
