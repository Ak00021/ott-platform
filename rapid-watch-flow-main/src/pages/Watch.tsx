import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Maximize, Settings } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContentRow from '@/components/ContentRow';
import { contents, channels } from '@/lib/data';
import { historyStore } from '@/lib/store';

const qualityOptions = ['Auto', '480p', '720p', '1080p'];
const languageOptions = ['Hindi', 'English', 'Tamil', 'Japanese', 'Malayalam'];

const Watch = () => {
  const { id } = useParams<{ id: string }>();
  const [quality, setQuality] = useState('Auto');
  const [language, setLanguage] = useState('English');
  const [showSettings, setShowSettings] = useState(false);

  const isLive = id?.startsWith('live-');
  const channelId = isLive ? id?.replace('live-', '') : null;
  const channel = channelId ? channels.find(c => c.id === channelId) : null;
  const content = !isLive ? contents.find(c => c.id === id) : null;

  const title = channel?.name || content?.title || 'Unknown';
  const streamUrl = channel?.streamUrl || content?.streamUrl || '';

  useEffect(() => {
    if (content) {
      historyStore.addToHistory(content.id, Math.floor(Math.random() * 70) + 10);
    }
  }, [content]);

  const related = content
    ? contents.filter(c => c.id !== content.id && c.category === content.category).slice(0, 6)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        {/* Player */}
        <div className="relative bg-card aspect-video max-h-[75vh] w-full">
          {streamUrl ? (
            <iframe
              src={`https://player.castr.com/live_player?source=${encodeURIComponent(streamUrl)}`}
              className="w-full h-full"
              allowFullScreen
              allow="autoplay; fullscreen"
              title={title}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-muted-foreground">Stream unavailable</p>
            </div>
          )}

          {/* Overlay Controls */}
          <div className="absolute top-4 left-4 z-10">
            <Link to={isLive ? '/live-tv' : '/'} className="flex items-center gap-2 bg-background/70 backdrop-blur-sm text-foreground px-3 py-2 rounded-lg text-sm hover:bg-background/90 transition-colors">
              <ArrowLeft size={16} /> Back
            </Link>
          </div>

          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="bg-background/70 backdrop-blur-sm text-foreground p-2 rounded-lg hover:bg-background/90 transition-colors"
            >
              <Settings size={16} />
            </button>
            <button
              onClick={() => document.documentElement.requestFullscreen?.()}
              className="bg-background/70 backdrop-blur-sm text-foreground p-2 rounded-lg hover:bg-background/90 transition-colors"
            >
              <Maximize size={16} />
            </button>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="absolute top-14 right-4 z-20 bg-card border border-border rounded-xl p-4 min-w-[200px] shadow-card">
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-2 font-medium">Quality</p>
                <div className="flex flex-wrap gap-1.5">
                  {qualityOptions.map(q => (
                    <button
                      key={q}
                      onClick={() => setQuality(q)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${quality === q ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2 font-medium">Language</p>
                <div className="flex flex-wrap gap-1.5">
                  {languageOptions.map(l => (
                    <button
                      key={l}
                      onClick={() => setLanguage(l)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${language === l ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content Info */}
        <div className="px-6 md:px-12 lg:px-20 py-6">
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{title}</h1>
          {content && (
            <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span>{content.year}</span>
              <span>•</span>
              <span>{content.duration}</span>
              <span>•</span>
              <span>{content.rating}</span>
              <span>•</span>
              <span>{content.language}</span>
            </div>
          )}
          {content && <p className="mt-4 text-muted-foreground max-w-3xl">{content.description}</p>}
          {channel && (
            <p className="mt-2 text-muted-foreground">
              {channel.category} • {channel.language} • Live Stream
            </p>
          )}
        </div>

        {related.length > 0 && (
          <ContentRow title="More Like This" items={related} />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Watch;
