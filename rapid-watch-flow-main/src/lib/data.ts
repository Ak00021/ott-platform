import { Channel, Content } from './types';
import newsLogo from '@/assests/ott-image/xpress-time-food.jpeg';
import newsLogos from '@/assests/ott-image/xpress-tv-bhakti.jpeg';
import newslo from '@/assests/ott-image/xpress-tv-movies.jpeg';

export const channels: Channel[] = [
  { id: 'ch1', name: 'Xpress food', logo: newsLogo, streamUrl:   "https://www.youtube.com/embed/VIDEO_ID", category: 'News', language: 'English', isFree: true },
  { id: 'ch2', name: 'Xpress-tv-bhakti', logo: newsLogos, streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Sports', language: 'English', isFree: true },
  { id: 'ch3', name: 'Xpress Music', logo: newslo, streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Music', language: 'Hindi', isFree: true },
  { id: 'ch4', name: 'Xpress Kids', logo: '🧒', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Kids', language: 'English', isFree: true },
  { id: 'ch5', name: 'Bollywood Hits', logo: '🎬', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Entertainment', language: 'Hindi', isFree: true },
  { id: 'ch6', name: 'Hollywood Classic', logo: '🎥', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Entertainment', language: 'English', isFree: true },
  { id: 'ch7', name: 'Anime World', logo: '🎌', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Anime', language: 'Japanese', isFree: true },
  { id: 'ch8', name: 'Documentary+', logo: '🌍', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', category: 'Documentary', language: 'English', isFree: true },
];

const thumbnails = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1518676590747-1e3dcf5a4e32?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1460881680858-30d872d5b530?w=400&h=225&fit=crop',
];

const banners = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&h=600&fit=crop',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=600&fit=crop',
];

export const contents: Content[] = [
  { id: 'm1', title: 'The Dark Horizon', description: 'A gripping thriller set in a dystopian future where one hero must fight to save humanity from total darkness.', thumbnail: thumbnails[0], bannerImage: banners[0], type: 'movie', category: 'Bollywood', genre: ['Action', 'Thriller'], language: 'Hindi', year: 2024, rating: 'UA', duration: '2h 15m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 'm2', title: 'Midnight Express', description: 'An edge-of-your-seat action movie that follows an undercover agent on a dangerous mission across continents.', thumbnail: thumbnails[1], bannerImage: banners[1], type: 'movie', category: 'Hollywood', genre: ['Action', 'Adventure'], language: 'English', year: 2023, rating: 'A', duration: '1h 58m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 'm3', title: 'Whispers of the Heart', description: 'A beautiful romance that unfolds in the streets of old Delhi, bringing together two souls from different worlds.', thumbnail: thumbnails[2], bannerImage: banners[2], type: 'movie', category: 'Bollywood', genre: ['Romance', 'Drama'], language: 'Hindi', year: 2024, rating: 'U', duration: '2h 30m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: false },
  { id: 'm4', title: 'Code Breaker', description: 'A tech genius discovers a conspiracy that threatens the digital world. Can she crack the code in time?', thumbnail: thumbnails[3], bannerImage: banners[0], type: 'movie', category: 'Hollywood', genre: ['Sci-Fi', 'Thriller'], language: 'English', year: 2024, rating: 'UA', duration: '2h 05m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 'm5', title: 'Dragon Blade Chronicles', description: 'An epic anime-inspired adventure following a young warrior on a quest to defeat ancient demons.', thumbnail: thumbnails[4], bannerImage: banners[1], type: 'movie', category: 'Anime', genre: ['Fantasy', 'Action'], language: 'Japanese', year: 2023, rating: 'UA', duration: '1h 45m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 'm6', title: 'Southern Storm', description: 'A powerful drama about family, honor, and redemption set against the backdrop of rural South India.', thumbnail: thumbnails[5], bannerImage: banners[2], type: 'movie', category: 'South Indian', genre: ['Drama', 'Action'], language: 'Tamil', year: 2024, rating: 'UA', duration: '2h 40m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 's1', title: 'The Last Kingdom', description: 'A web series following the rise and fall of kingdoms in a medieval fantasy world full of intrigue and betrayal.', thumbnail: thumbnails[6], bannerImage: banners[0], type: 'series', category: 'Hollywood', genre: ['Fantasy', 'Drama'], language: 'English', year: 2024, rating: 'A', duration: '8 Episodes', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 's2', title: 'Mumbai Diaries', description: 'A gritty crime series that follows detectives through the dark underbelly of Mumbai.', thumbnail: thumbnails[7], bannerImage: banners[1], type: 'series', category: 'Bollywood', genre: ['Crime', 'Thriller'], language: 'Hindi', year: 2023, rating: 'A', duration: '10 Episodes', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: false },
  { id: 's3', title: 'Spirit Realm', description: 'An anime series about a group of friends who discover they have supernatural powers.', thumbnail: thumbnails[0], bannerImage: banners[2], type: 'series', category: 'Anime', genre: ['Fantasy', 'Action'], language: 'Japanese', year: 2024, rating: 'UA', duration: '12 Episodes', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 's4', title: 'Coastal Tales', description: 'A heartwarming series set in a coastal village in Kerala, exploring love, loss and community.', thumbnail: thumbnails[1], bannerImage: banners[0], type: 'series', category: 'South Indian', genre: ['Drama', 'Romance'], language: 'Malayalam', year: 2024, rating: 'U', duration: '6 Episodes', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 'm7', title: 'Neon Samurai', description: 'In a cyberpunk Tokyo, a lone samurai fights against mega-corporations in this visually stunning anime film.', thumbnail: thumbnails[2], bannerImage: banners[1], type: 'movie', category: 'Anime', genre: ['Sci-Fi', 'Action'], language: 'Japanese', year: 2024, rating: 'UA', duration: '1h 55m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
  { id: 'm8', title: 'Echoes of War', description: 'A powerful war drama that explores the human cost of conflict through the eyes of ordinary soldiers.', thumbnail: thumbnails[3], bannerImage: banners[2], type: 'movie', category: 'Hollywood', genre: ['War', 'Drama'], language: 'English', year: 2023, rating: 'A', duration: '2h 20m', streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isFree: true },
];

export const adBanners = [
  { id: 'ad1', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=200&fit=crop', link: '#', alt: 'Premium Subscription - 50% Off' },
  { id: 'ad2', image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8d7e28?w=1200&h=200&fit=crop', link: '#', alt: 'New Releases This Week' },
  { id: 'ad3', image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=1200&h=200&fit=crop', link: '#', alt: 'Watch Live Sports' },
];

export const featuredContent = contents.slice(0, 3);
