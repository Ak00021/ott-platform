export interface Channel {
  id: string;
  name: string;
  logo: string;
  streamUrl: string;
  category: string;
  language: string;
  isFree: boolean;
}

export interface Content {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  bannerImage: string;
  type: 'movie' | 'series' | 'live';
  category: string;
  genre: string[];
  language: string;
  year: number;
  rating: string;
  duration: string;
  streamUrl: string;
  isFree: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface WatchHistoryItem {
  contentId: string;
  timestamp: number;
  progress: number; // 0-100
}
