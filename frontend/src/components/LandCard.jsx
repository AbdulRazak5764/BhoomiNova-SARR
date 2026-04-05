import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, IndianRupee, Sprout, Fullscreen, BrainCircuit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AISuggestionModal from './AISuggestionModal';
import api from '../services/api';

const LandCard = ({ land, onAction, actionText, actionIcon: Icon, isActionDisabled }) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const getStatusColor = (status) => {
    return status === 'AVAILABLE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const handleGetAISuggestion = async (e) => {
    e.stopPropagation();
    setModalOpen(true);
    setLoading(true);
    try {
      const payload = {
        fertility_score: land.fertility_score || 50,
        previous_crop: land.previous_crop || "Fallow"
      };
      const { data } = await api.post('/ml/recommend', payload);
      setRecommendation(data);
    } catch (err) {
      console.error("AI Error:", err);
      setRecommendation(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="h-48 bg-gray-200 relative">
          {land.images ? (
            <img src={`http://localhost:8000${land.images}`} alt="Land" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-green-50">
              <Sprout size={48} />
            </div>
          )}
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(land.status)}`}>
            {t(land.status)}
          </div>
          
          {land.fertility_score && (
            <button 
              onClick={handleGetAISuggestion}
              className="absolute bottom-4 right-4 bg-green-600/90 text-white p-2 rounded-xl shadow-lg flex items-center gap-2 hover:bg-green-700 transition-all border border-green-500/50 backdrop-blur-sm group"
              title={t('AI_SUGGESTION')}
            >
              <BrainCircuit size={18} className="group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold pr-1">{t('CHECK_AI')}</span>
            </button>
          )}
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">
            {land.location}
          </h3>
          
          <div className="space-y-2 mb-6">
            <div className="flex items-center text-gray-600 font-medium">
              <Fullscreen size={18} className="mr-3 text-green-600" />
              <span>{t('SIZE')}: </span>
              <span className="ml-2 text-gray-800">{land.size} Acres</span>
            </div>
            <div className="flex items-center text-gray-600 font-medium">
              <IndianRupee size={18} className="mr-3 text-green-600" />
              <span>{t('PRICE')}: </span>
              <span className="ml-2 text-gray-800">{land.price} / Yr</span>
            </div>
            {land.fertility_score && (
              <div className="flex items-center text-gray-600 font-medium">
                <Sprout size={18} className="mr-3 text-green-600" />
                <span>{t('FERTILITY')}: </span>
                <span className="ml-2 text-gray-800">{land.fertility_score}%</span>
              </div>
            )}
            {land.previous_crop && (
              <div className="flex items-center text-xs text-gray-400 font-semibold italic mt-2">
                {t('LAST_HARVEST')}: {land.previous_crop}
              </div>
            )}
          </div>

          {onAction && actionText && (
            <button 
              disabled={isActionDisabled || land.status !== 'AVAILABLE'} 
              onClick={() => onAction(land)}
              className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-4 rounded-xl disabled:bg-gray-400 disabled:cursor-not-allowed transition shadow-md hover:shadow-lg active:scale-[0.99]"
            >
              {Icon && <Icon size={20} />}
              {t(actionText)}
            </button>
          )}
        </div>
      </div>

      <AISuggestionModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        loading={loading}
        recommendation={recommendation}
      />
    </>
  );
};

export default LandCard;
