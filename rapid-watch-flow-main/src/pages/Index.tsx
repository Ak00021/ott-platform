import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AdBanner from '@/components/AdBanner';
import ContentRow from '@/components/ContentRow';
import Footer from '@/components/Footer';
import { contents, channels } from '@/lib/data';
import { historyStore } from '@/lib/store';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

const Index = () => {
  const freeContent = contents.filter(c => c.isFree);
  const movies = contents.filter(c => c.type === 'movie');
  const series = contents.filter(c => c.type === 'series');

  const history = historyStore.getHistory();
  const continueWatching = historyStore.getContinueWatching();
  const recommendedIds = history.slice(0, 3).map(h => {
    const watched = contents.find(c => c.id === h.contentId);
    return watched?.category;
  }).filter(Boolean);
  const recommended = recommendedIds.length > 0
    ? contents.filter(c => recommendedIds.includes(c.category) && !history.some(h => h.contentId === c.id))
    : contents.slice(0, 6);

  const continueItems = continueWatching
    .map(h => contents.find(c => c.id === h.contentId))
    .filter(Boolean) as typeof contents;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AdBanner />

      {/* Live TV Preview */}
      <section className="py-6 px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground">Live TV</h2>
          <Link to="/live-tv" className="text-sm text-primary hover:text-primary/80 transition-colors">View All →</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {channels.slice(0, 5).map((ch, i) => (
            <Link
              key={ch.id}
              to={`/watch/live-${ch.id}`}
              className="group shrink-0 flex items-center gap-3 bg-card border border-border rounded-xl px-5 py-4 hover:border-primary/50 hover:shadow-glow transition-all"
            >
              <span className="text-3xl">{ch.logo}</span>
              <div>
                <p className="text-sm font-medium text-foreground">{ch.name}</p>
                <p className="text-xs text-muted-foreground">LIVE</p>
              </div>
              <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground rounded-full p-1.5">
                <Play size={12} className="ml-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContentRow title="🔥 Watch Free Now" subtitle="No subscription needed" items={freeContent} />

      {continueItems.length > 0 && (
        <ContentRow title="▶ Continue Watching" items={continueItems} />
      )}

      <ContentRow title="🎯 Recommended For You" items={recommended} />
      <ContentRow title="🎬 Movies" items={movies} />
      <ContentRow title="📺 Web Series" items={series} />

      <Footer />
    </div>
  );
};

export default Index;
