import axios from 'axios';

// Create consistent axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Use localhost for better CORS compatibility
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to add Authorization implicitly
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
