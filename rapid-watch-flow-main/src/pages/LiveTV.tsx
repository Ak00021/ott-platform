// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import ChannelCard from '@/components/ChannelCard';
// import { channels } from '@/lib/data';

// const LiveTV = () => {
//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
//       <div className="pt-24 px-6 md:px-12 lg:px-20">
//         <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">Live TV</h1>
//         <p className="text-muted-foreground mb-8">Watch your favorite channels for free</p>
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
//           {channels.map((ch, i) => (
//             <ChannelCard key={ch.id} channel={ch} index={i} />
//           ))}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default LiveTV;
import { useState } from "react";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChannelCard from '@/components/ChannelCard';
import { channels } from '@/lib/data';

const LiveTV = () => {
  const [selectedChannel, setSelectedChannel] = useState(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 px-6 md:px-12 lg:px-20">

        {/* 🎬 VIDEO PLAYER (Only show after click) */}
        {selectedChannel && (
          <div className="mb-8">
            <iframe
              className="w-full h-[400px] rounded-xl"
              src={selectedChannel.streamUrl}
              title={selectedChannel.name}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        )}

        <h1 className="text-3xl font-bold mb-2">Live TV</h1>

        <p className="text-muted-foreground mb-6">
          {selectedChannel
            ? `Now Playing: ${selectedChannel.name}`
            : "👉 Select a channel to start watching"}
        </p>

        {/* 📺 CHANNEL LIST */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {channels.map((ch, i) => (
            <div
              key={ch.id}
              onClick={() => {
                setSelectedChannel(ch);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="cursor-pointer"
            >
              <ChannelCard channel={ch} index={i} />
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default LiveTV;