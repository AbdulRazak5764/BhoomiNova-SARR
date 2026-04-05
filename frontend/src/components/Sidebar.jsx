import React from 'react';
import { NavLink } from 'react-router-dom';
import { Map, Bookmark, FileText, PlusCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const farmerLinks = [
    { name: t('BROWSE_LANDS'), path: '/farmer/browse', icon: Map },
    { name: t('SAVED_LANDS'), path: '/farmer/saved', icon: Bookmark },
    { name: t('MY_APPLICATIONS'), path: '/farmer/applications', icon: FileText },
  ];

  const ownerLinks = [
    { name: t('MY_LANDS'), path: '/landowner/lands', icon: Map },
    { name: t('ADD_LAND'), path: '/landowner/add', icon: PlusCircle },
    { name: t('REQUESTS'), path: '/landowner/requests', icon: FileText },
  ];

  const links = user?.role === 'FARMER' ? farmerLinks : ownerLinks;

  return (
    <aside className="w-64 bg-white border-r h-[calc(100vh-73px)] sticky top-[73px] overflow-y-auto hidden md:block">
      <div className="p-4 space-y-2">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-4">
          {user?.role === 'FARMER' ? t('FARMER_DASHBOARD') : t('LANDOWNER_DASHBOARD')}
        </p>
        
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive 
                    ? 'bg-green-50 text-green-700' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              <Icon size={20} />
              {link.name}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
