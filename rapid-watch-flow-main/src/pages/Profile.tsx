import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoCard from '@/components/VideoCard';
import { authStore, historyStore } from '@/lib/store';
import { contents } from '@/lib/data';
import { LogOut, User as UserIcon } from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const user = authStore.getUser();

  useEffect(() => {
    if (!authStore.isLoggedIn()) navigate('/login');
  }, [navigate]);

  const history = historyStore.getHistory();
  const watchedContent = history
    .map(h => contents.find(c => c.id === h.contentId))
    .filter(Boolean) as typeof contents;

  const handleLogout = () => {
    authStore.logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Profile Header */}
          <div className="bg-card border border-border rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
              <UserIcon size={32} className="text-primary" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-heading font-bold text-foreground">{user.name}</h1>
              <p className="text-muted-foreground text-sm">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-lg text-sm hover:bg-destructive/20 transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>

          {/* Watch History */}
          <div className="mt-10">
            <h2 className="text-xl font-heading font-bold text-foreground mb-4">Watch History</h2>
            {watchedContent.length === 0 ? (
              <p className="text-muted-foreground text-sm">No watch history yet. Start watching something!</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {watchedContent.map((c, i) => (
                  <div key={c.id} className="w-full">
                    <VideoCard content={c} index={i} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
