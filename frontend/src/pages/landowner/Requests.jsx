import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import ApplicationCard from '../../components/ApplicationCard';
import Loader from '../../components/Loader';

const Requests = () => {
  const { t } = useLanguage();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    try {
      const { data } = await api.get('/applications/mine');
      setApps(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    try {
      if(!window.confirm(`${t('MARK_AS')} ${t(newStatus)}?`)) return;
      await api.put(`/applications/${appId}/status`, { status: newStatus });
      setApps(apps.map(app => app.id === appId ? { ...app, status: newStatus } : app));
      
      if (newStatus === 'ACCEPTED') fetchApps(); 
    } catch (e) {
      alert(t('UPDATE_FAIL'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8">{t('REQUESTS')}</h2>
      
      {apps.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border text-gray-500">
          {t('NO_APPS')}
        </div>
      ) : (
        <div className="grid gap-4">
          {apps.map(app => (
            <ApplicationCard 
              key={app.id} 
              application={app} 
              isOwner={true}
              onApprove={(id) => handleStatusChange(id, 'ACCEPTED')}
              onReject={(id) => handleStatusChange(id, 'REJECTED')}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Requests;
