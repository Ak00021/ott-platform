// import { Link } from 'react-router-dom';
// import { Play } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { Channel } from '@/lib/types';

// interface ChannelCardProps {
//   channel: Channel;
//   index?: number;
// }

// const ChannelCard = ({ channel, index = 0 }: ChannelCardProps) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.9 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ delay: index * 0.05, duration: 0.3 }}
//     >
//       <Link
//         to={`/watch/live-${channel.id}`}
//         className="group flex flex-col items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-glow"
//       >
//         <div className="text-4xl">{channel.logo}</div>
//         <h3 className="text-sm font-medium text-foreground text-center">{channel.name}</h3>
//         <span className="text-[10px] text-muted-foreground">{channel.language}</span>
//         <div className="opacity-0 group-hover:opacity-100 transition-opacity">
//           <div className="bg-primary text-primary-foreground rounded-full p-1.5">
//             <Play size={12} className="ml-0.5" />
//           </div>
//         </div>
//       </Link>
//     </motion.div>
//   );
// };

// export default ChannelCard;
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { Channel } from '@/lib/types';

interface ChannelCardProps {
  channel: Channel;
  index?: number;
}

const ChannelCard = ({ channel, index = 0 }: ChannelCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link
        to={`/watch/live-${channel.id}`}
        className="group flex flex-col items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-glow"
      >
        
        {/* ✅ LOGO FIX */}
        <div className="h-12 flex items-center justify-center">
          {typeof channel.logo === "string" && channel.logo.includes(".") ? (
            <img
              src={channel.logo}
              alt={channel.name}
              className="h-16 object-contain"
            />
          ) : (
            <div className="text-4xl">{channel.logo}</div>
          )}
        </div>

        {/* Channel Name */}
        <h3 className="text-sm font-medium text-foreground text-center">
          {channel.name}
        </h3>

        {/* Language */}
        <span className="text-[10px] text-muted-foreground">
          {channel.language}
        </span>

        {/* Hover Play Button */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-primary text-primary-foreground rounded-full p-1.5">
            <Play size={12} className="ml-0.5" />
          </div>
        </div>

      </Link>
    </motion.div>
  );
};

export default ChannelCard;