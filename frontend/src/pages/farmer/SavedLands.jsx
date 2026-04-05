import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import LandCard from '../../components/LandCard';
import Loader from '../../components/Loader';
import { Trash2 } from 'lucide-react';

const SavedLands = () => {
  const { t } = useLanguage();
  const [savedLands, setSavedLands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSaved();
  }, []);

  const fetchSaved = async () => {
    try {
      const { data } = await api.get('/lands/saved');
      setSavedLands(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (saved) => {
    try {
      if(!window.confirm(t('UNSAVE_CONFIRM'))) return;
      await api.delete(`/lands/saved/${saved.id}`);
      setSavedLands(savedLands.filter(sl => sl.id !== saved.id));
    } catch (e) {
      alert(t('UNSAVE_FAIL'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8">{t('SAVED_LANDS')}</h2>
      
      {savedLands.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border text-gray-500">
          {t('NO_LANDS')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedLands.map(saved => (
            <LandCard 
              key={saved.id}
              land={saved.land} 
              onAction={() => handleRemove(saved)} 
              actionText="UNSAVE" 
              actionIcon={Trash2}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedLands;
