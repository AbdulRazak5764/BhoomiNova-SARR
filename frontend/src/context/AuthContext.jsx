import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  const checkUserLoggedIn = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get('/users/me');
      if (data.success) {
        setUser(data.data);
      }
    } catch (error) {
      console.error("Token invalid or expired");
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const formData = new URLSearchParams();
      formData.append('username', email);
      formData.append('password', password);

      const { data } = await api.post('/auth/login', formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      
      if (data.success && data.data.access_token) {
        localStorage.setItem('token', data.data.access_token);
        await checkUserLoggedIn();
        return true;
      }
      alert("Login Error: " + (data.message || "Unknown error"));
      return false;
    } catch (error) {
      const msg = error.response?.data?.detail || error.message;
      alert("Server Connection Error: " + msg);
      return false;
    }
  };

  const register = async (userData) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      if(data.success) {
        alert("Registration Successful! Please login.");
        return true;
      }
      alert("Registration Error: " + data.message);
      return false;
    } catch (error) {
      const msg = error.response?.data?.detail || error.message;
      alert("Register feature error: " + msg);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
