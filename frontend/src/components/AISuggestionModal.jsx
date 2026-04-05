import React from 'react';
import { X, Sprout, TrendingUp, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AISuggestionModal = ({ isOpen, onClose, recommendation, loading }) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform animate-in slide-in-from-bottom-8 duration-300">
        {/* Header */}
        <div className="bg-green-600 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Sprout size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{t('AI_SUGGESTION')}</h3>
              <p className="text-sm text-green-100">{t('BHOOMINOVA_INTEL')}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-12 h-12 border-4 border-green-600/20 border-t-green-600 rounded-full animate-spin"></div>
              <p className="text-gray-500 font-medium italic">{t('ANALYZING_SOIL')}</p>
            </div>
          ) : recommendation ? (
            <div className="space-y-6">
              {/* Recommendation Card */}
              <div className="bg-green-50/50 border border-green-100 p-6 rounded-2xl text-center">
                <p className="text-sm font-semibold text-green-700 uppercase tracking-wider mb-2">{t('RECOMMENDED_CROP')}</p>
                <h4 className="text-4xl font-extrabold text-green-800 mb-4">{recommendation.recommended_crop}</h4>
                
                <div className="flex items-center justify-center gap-2">
                  <div className="bg-green-100 px-4 py-2 rounded-full flex items-center gap-2">
                    <TrendingUp size={18} className="text-green-700" />
                    <span className="font-bold text-green-800">{recommendation.suitability_score}% {t('SUITABILITY')}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-green-600 mt-1">
                  <Info size={20} />
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {recommendation.suggestion}
                </p>
              </div>

              {/* Action */}
              <button 
                onClick={onClose}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-600/20 transition-all active:scale-[0.98]"
              >
                {t('CONTINUE_BROWSING')}
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-red-500 font-medium">Failed to fetch recommendations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AISuggestionModal;
