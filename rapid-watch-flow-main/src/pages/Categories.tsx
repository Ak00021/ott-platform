import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoCard from '@/components/VideoCard';
import { contents } from '@/lib/data';

const filters = ['All', 'Bollywood', 'Hollywood', 'South Indian', 'Anime'];
const typeFilters = ['All', 'Movies', 'Web Series'];

const Categories = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeType, setActiveType] = useState('All');

  const filtered = useMemo(() => {
    return contents.filter(c => {
      const matchesSearch = !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'All' || c.category === activeFilter;
      const matchesType = activeType === 'All' || (activeType === 'Movies' && c.type === 'movie') || (activeType === 'Web Series' && c.type === 'series');
      return matchesSearch && matchesFilter && matchesType;
    });
  }, [activeFilter, activeType, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 lg:px-20">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">Categories</h1>
        {searchQuery && <p className="text-muted-foreground mb-4">Results for "{searchQuery}"</p>}

        {/* Type Filter */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {typeFilters.map(f => (
            <button
              key={f}
              onClick={() => setActiveType(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeType === f ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Genre Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeFilter === f ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No content found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((c, i) => (
              <div key={c.id} className="w-full">
                <VideoCard content={c} index={i} />
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Categories;
