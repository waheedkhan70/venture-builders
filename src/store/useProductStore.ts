import { create } from 'zustand';
import { productService } from '@/services/api';
import { Product, Category } from '@/types';

interface ProductState {
  products: Product[];
  total: number;
  loading: boolean;
  error: string | null;
  categories: Category[];
  cache: Record<string, { data: Product[]; total: number; timestamp: number }>;
  
  fetchProducts: (limit?: number, skip?: number) => Promise<void>;
  searchProducts: (query: string, limit?: number, skip?: number) => Promise<void>;
  fetchByCategory: (category: string, limit?: number, skip?: number) => Promise<void>;
  fetchCategories: () => Promise<void>;
  getProductById: (id: string) => Promise<Product | null>;
}

const CACHE_DURATION = 5 * 60 * 1000;

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,
  categories: [],
  cache: {},

  fetchProducts: async (limit = 10, skip = 0) => {
    const cacheKey = `products-${limit}-${skip}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      set({ products: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const data = await productService.getProducts(limit, skip);
      set((state) => ({
        products: data.products,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: data.products, total: data.total, timestamp: now },
        },
      }));
    } catch (err: any) {
      set({ loading: false, error: err.message });
    }
  },

  searchProducts: async (query, limit = 10, skip = 0) => {
    if (!query) return get().fetchProducts(limit, skip);

    const cacheKey = `p-search-${query}-${limit}-${skip}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      set({ products: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const data = await productService.searchProducts(query, limit, skip);
      set((state) => ({
        products: data.products,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: data.products, total: data.total, timestamp: now },
        },
      }));
    } catch (err: any) {
      set({ loading: false, error: err.message });
    }
  },

  fetchByCategory: async (category, limit = 10, skip = 0) => {
    if (category === 'all') return get().fetchProducts(limit, skip);

    const cacheKey = `p-cat-${category}-${limit}-${skip}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      set({ products: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const data = await productService.getProductsByCategory(category, limit, skip);
      set((state) => ({
        products: data.products,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: data.products, total: data.total, timestamp: now },
        },
      }));
    } catch (err: any) {
      set({ loading: false, error: err.message });
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return;
    try {
      const data = await productService.getCategories();
      set({ categories: data });
    } catch (err: any) {
      console.error('Failed to fetch categories', err);
    }
  },
  
  getProductById: async (id: string) => {
    const cacheKey = `product-detail-${id}`;
    const now = Date.now();
    const cached = get().cache[cacheKey];

    if (cached && (now - cached.timestamp < CACHE_DURATION)) {
      return cached.data[0];
    }

    set({ loading: true, error: null });
    try {
      const data = await productService.getProductById(id);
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
