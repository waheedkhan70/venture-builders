import axios from 'axios';

const isServer = typeof window === 'undefined';

const api = axios.create({
  baseURL: isServer ? 'https://dummyjson.com' : '/api/external',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 429 && !originalRequest._retry) {
      originalRequest._retry = true;
      await new Promise(resolve => setTimeout(resolve, 2000));
      return api(originalRequest);
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials: { username: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  getCurrentUser: async (token: string) => {
    const response = await api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export const userService = {
  getUsers: async (limit: number = 10, skip: number = 0) => {
    const response = await api.get(`/users?limit=${limit}&skip=${skip}`);
    return response.data;
  },
  searchUsers: async (query: string, limit: number = 10, skip: number = 0) => {
    const response = await api.get(`/users/search?q=${query}&limit=${limit}&skip=${skip}`);
    return response.data;
  },
  getUserById: async (id: string | number) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },
};

export const productService = {
  getProducts: async (limit: number = 10, skip: number = 0) => {
    const response = await api.get(`/products?limit=${limit}&skip=${skip}`);
    return response.data;
  },
  searchProducts: async (query: string, limit: number = 10, skip: number = 0) => {
    const response = await api.get(`/products/search?q=${query}&limit=${limit}&skip=${skip}`);
    return response.data;
  },
  getProductsByCategory: async (category: string, limit: number = 10, skip: number = 0) => {
    const response = await api.get(`/products/category/${category}?limit=${limit}&skip=${skip}`);
    return response.data;
  },
  getProductById: async (id: string | number) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
  getCategories: async () => {
    const response = await api.get('/products/categories');
    return response.data;
  },
};

export default api;
