import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import LandCard from '../../components/LandCard';
import Loader from '../../components/Loader';
import { BookmarkPlus, Send } from 'lucide-react';

const BrowseLands = () => {
  const { t } = useLanguage();
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);

  useEffect(() => {
    fetchLands();
  }, []);

  const fetchLands = async () => {
    try {
      const { data } = await api.get('/lands');
      setLands(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (land) => {
    try {
      setApplyingId(land.id);
      await api.post('/applications', { land_id: land.id, message: "Interested" });
      alert(t('APPLY_SUCCESS'));
      // Optional: Refresh lands list to show occupied if needed
      fetchLands();
    } catch (e) {
      alert(t('APPLY_FAIL'));
    } finally {
      setApplyingId(null);
    }
  };

  const handleSave = async (land) => {
    try {
      await api.post(`/lands/${land.id}/save`);
      alert(t('SAVE_SUCCESS'));
    } catch (e) {
      alert(t('SAVE_FAIL'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8">{t('BROWSE_LANDS')}</h2>
      
      {lands.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border text-gray-500">
          {t('NO_LANDS')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lands.map(land => (
            <div key={land.id} className="relative group">
              <LandCard 
                land={land} 
                onAction={handleApply} 
                actionText={applyingId === land.id ? t('LOADING') : "APPLY"} 
                actionIcon={Send}
                isActionDisabled={applyingId !== null}
              />
              <button 
                onClick={() => handleSave(land)}
                className="absolute top-4 left-4 bg-white/90 p-2 rounded-full text-green-600 shadow opacity-0 group-hover:opacity-100 transition-opacity hover:bg-green-50"
                title={t('SAVE')}
              >
                <BookmarkPlus size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseLands;
