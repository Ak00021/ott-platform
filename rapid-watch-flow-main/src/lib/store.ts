import { User, WatchHistoryItem } from './types';

const STORAGE_KEYS = {
  USER: 'xpress-tv-user',
  TOKEN: 'xpress-tv-token',
  WATCH_HISTORY: 'xpress-tv-history',
};

export const authStore = {
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: User) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    localStorage.setItem(STORAGE_KEYS.TOKEN, 'mock-jwt-token');
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },
  isLoggedIn: (): boolean => !!localStorage.getItem(STORAGE_KEYS.TOKEN),
};

export const historyStore = {
  getHistory: (): WatchHistoryItem[] => {
    const data = localStorage.getItem(STORAGE_KEYS.WATCH_HISTORY);
    return data ? JSON.parse(data) : [];
  },
  addToHistory: (contentId: string, progress: number = 0) => {
    const history = historyStore.getHistory();
    const existing = history.findIndex(h => h.contentId === contentId);
    const item: WatchHistoryItem = { contentId, timestamp: Date.now(), progress };
    if (existing >= 0) {
      history[existing] = item;
    } else {
      history.unshift(item);
    }
    localStorage.setItem(STORAGE_KEYS.WATCH_HISTORY, JSON.stringify(history.slice(0, 50)));
  },
  getContinueWatching: (): WatchHistoryItem[] => {
    return historyStore.getHistory().filter(h => h.progress > 0 && h.progress < 95);
  },
};
