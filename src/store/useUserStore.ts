import { create } from 'zustand';
import { userService } from '@/services/api';
import { User } from '@/types';

interface UserState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  cache: Record<string, { data: User[]; total: number; timestamp: number }>;
  
  fetchUsers: (limit?: number, skip?: number) => Promise<void>;
  searchUsers: (query: string, limit?: number, skip?: number) => Promise<void>;
  getUserById: (id: string) => Promise<User | null>;
}

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},

  fetchUsers: async (limit = 10, skip = 0) => {
    const cacheKey = `users-${limit}-${skip}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      set({ users: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const data = await userService.getUsers(limit, skip);
      set((state) => ({
        users: data.users,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: data.users, total: data.total, timestamp: now },
        },
      }));
    } catch (err: any) {
      set({ loading: false, error: err.message });
    }
  },

  searchUsers: async (query, limit = 10, skip = 0) => {
    if (!query) {
      return get().fetchUsers(limit, skip);
    }
    
    const cacheKey = `search-${query}-${limit}-${skip}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      set({ users: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const data = await userService.searchUsers(query, limit, skip);
      set((state) => ({
        users: data.users,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: data.users, total: data.total, timestamp: now },
        },
      }));
    } catch (err: any) {
      set({ loading: false, error: err.message });
    }
  },

  getUserById: async (id: string) => {
    const cacheKey = `user-detail-${id}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      return cached.data[0];
    }

    set({ loading: true, error: null });
    try {
      const data = await userService.getUserById(id);
      set((state) => ({
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: [data], total: 1, timestamp: now },
        },
      }));
      return data;
    } catch (err: any) {
      set({ loading: false, error: err.message });
      return null;
    }
  },
}));
