import api from './api';

export const authService = {
  login: async (credentials) => {
    const formData = new URLSearchParams();
    formData.append('username', credentials.email);
    formData.append('password', credentials.password);
    const res = await api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
    return res.data;
  },
  
  register: async (userData) => {
    const res = await api.post('/auth/register', userData);
    return res.data;
  },
  
  getCurrentUser: async () => {
    const res = await api.get('/users/me');
    return res.data;
  }
};
