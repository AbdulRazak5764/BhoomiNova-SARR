import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotifications } from '../context/NotificationContext';
import { Bell, Languages, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();
  const { notifications, clearNotifications } = useNotifications();

  return (
    <nav className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-green-600 shadow-lg shadow-green-600/20 rounded-xl flex items-center justify-center text-white font-bold text-xl">
          B
        </div>
        <h1 className="text-xl font-bold text-green-800 hidden sm:block">BhoomiNova</h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={clearNotifications}
            className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition relative group"
            title="Real-time Notifications"
          >
            <Bell size={20} className="group-hover:rotate-12 transition-transform" />
            {notifications && notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-bounce">
                {notifications.length}
              </span>
            )}
          </button>
          
          {/* Simple Dropdown for notifications */}
          {notifications && notifications.length > 0 && (
            <div className="absolute top-12 right-0 w-72 bg-white border border-gray-100 rounded-2xl shadow-2xl py-2 z-50 animate-in slide-in-from-top-2">
              <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">Live Activity</span>
              </div>
              <div className="max-h-60 overflow-y-auto">
                {notifications.map((n, i) => (
                  <div key={i} className="px-5 py-4 border-b border-gray-50 last:border-0 hover:bg-green-50/30 transition-colors">
                    <p className="text-sm font-medium text-gray-700 leading-snug">
                      {n.message}
                    </p>
                    <span className="text-[10px] text-gray-300 font-bold uppercase mt-1 block tracking-tight">Just Now</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <span className="text-gray-600 font-bold hidden md:block">
          {user?.name}
        </span>
        
        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg font-bold transition"
        >
          <Languages size={18} />
          {lang === 'en' ? 'తెలుగు' : 'English'}
        </button>
        
        <button 
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition font-medium"
        >
          <LogOut size={18} />
          <span className="hidden sm:block">{t('LOGOUT')}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
