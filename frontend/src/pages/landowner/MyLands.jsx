import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import LandCard from '../../components/LandCard';
import Loader from '../../components/Loader';

const MyLands = () => {
  const { t } = useLanguage();
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLands();
  }, []);

  const fetchLands = async () => {
    try {
      const { data } = await api.get('/lands/mine');
      setLands(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8">{t('MY_LANDS')}</h2>
      
      {lands.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border text-gray-500">
          {t('NO_LANDS')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lands.map(land => (
            <LandCard key={land.id} land={land} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyLands;
