import { Link } from 'react-router-dom';
import { Content } from '@/lib/types';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface VideoCardProps {
  content: Content;
  index?: number;
}

const VideoCard = ({ content, index = 0 }: VideoCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group relative shrink-0 w-[200px] sm:w-[240px] lg:w-[280px]"
    >
      <Link to={`/watch/${content.id}`}>
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-card">
          <img
            src={content.thumbnail}
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-primary/90 rounded-full p-3">
              <Play size={20} className="text-primary-foreground ml-0.5" />
            </div>
          </div>
          {content.isFree && (
            <span className="absolute top-2 left-2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded">
              FREE
            </span>
          )}
          <span className="absolute bottom-2 right-2 bg-background/80 text-foreground text-[10px] px-1.5 py-0.5 rounded">
            {content.duration}
          </span>
        </div>
        <div className="mt-2 px-1">
          <h3 className="text-sm font-medium text-foreground truncate">{content.title}</h3>
          <p className="text-xs text-muted-foreground">{content.category} • {content.year}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default VideoCard;
