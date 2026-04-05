import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { useLanguage } from '../../context/LanguageContext';

const FarmerDashboard = () => {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto h-[calc(100vh-73px)]">
          {/* Outlet renders the matched child route (e.g., BrowseLands, SavedLands, Applications) */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default FarmerDashboard;
