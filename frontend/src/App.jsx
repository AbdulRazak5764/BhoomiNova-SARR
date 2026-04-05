import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import BrowseLands from './pages/farmer/BrowseLands';
import SavedLands from './pages/farmer/SavedLands';
import Applications from './pages/farmer/Applications';
import OwnerDashboard from './pages/landowner/OwnerDashboard';
import AddLand from './pages/landowner/AddLand';
import MyLands from './pages/landowner/MyLands';
import Requests from './pages/landowner/Requests';

// Components
import Loader from './components/Loader';
import NotificationToast from './components/NotificationToast';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <Loader fullScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" replace />;
  
  return children;
};

const App = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <NotificationProvider>
          <NotificationToast />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Farmer Routes */}
              <Route path="/farmer" element={<ProtectedRoute allowedRole="FARMER"><FarmerDashboard /></ProtectedRoute>}>
                <Route index element={<BrowseLands />} />
                <Route path="browse" element={<BrowseLands />} />
                <Route path="saved" element={<SavedLands />} />
                <Route path="applications" element={<Applications />} />
              </Route>
              
              {/* Landowner Routes */}
              <Route path="/landowner" element={<ProtectedRoute allowedRole="LANDOWNER"><OwnerDashboard /></ProtectedRoute>}>
                <Route index element={<MyLands />} />
                <Route path="lands" element={<MyLands />} />
                <Route path="add" element={<AddLand />} />
                <Route path="requests" element={<Requests />} />
              </Route>
              
              {/* Universal Redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </NotificationProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
