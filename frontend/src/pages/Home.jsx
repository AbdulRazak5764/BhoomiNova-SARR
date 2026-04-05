import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Home = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loader fullScreen />;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === 'FARMER') {
    return <Navigate to="/farmer/browse" replace />;
  }

  if (user.role === 'LANDOWNER') {
    return <Navigate to="/landowner/lands" replace />;
  }

  return <Navigate to="/login" replace />;
};

export default Home;
