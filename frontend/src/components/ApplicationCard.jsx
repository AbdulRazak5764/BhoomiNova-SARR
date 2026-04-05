import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle, XCircle } from 'lucide-react';

const ApplicationCard = ({ application, isOwner, onApprove, onReject }) => {
  const { t } = useLanguage();
  const { land, farmer, status } = application;

  const getStatusColor = (s) => {
    if (s === 'PENDING') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (s === 'ACCEPTED') return 'bg-green-100 text-green-800 border-green-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  return (
    <div className={`border-2 rounded-2xl p-5 ${getStatusColor(status)} bg-white shadow-sm`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-bold text-lg text-gray-800 flex items-center gap-2">
            {t('LAND_ID')}: {land?.id} - {land?.location}
          </h4>
          <p className="text-gray-600 mt-1">{t('STATUS')}: <span className="font-bold uppercase">{t(status)}</span></p>
        </div>
      </div>

      <div className="bg-white/50 p-4 rounded-xl border border-white/20 mb-4">
        {isOwner ? (
          <>
            <p className="text-sm font-bold text-gray-700 mb-1">{t('APPLICANT_DETAILS')}:</p>
            <p className="text-sm text-gray-600">{t('NAME')}: <span className="font-medium text-gray-900">{farmer?.name}</span></p>
            <p className="text-sm text-gray-600">{t('PHONE')}: <span className="font-medium text-gray-900">{farmer?.phone}</span></p>
          </>
        ) : (
          <>
            <p className="text-sm font-bold text-gray-700 mb-1">{t('LAND_DETAILS')}:</p>
            <p className="text-sm text-gray-600">{t('PRICE')}: <span className="font-medium text-gray-900">₹{land?.price}</span></p>
            <p className="text-sm text-gray-600">{t('SIZE')}: <span className="font-medium text-gray-900">{land?.size} {t('ACRES')}</span></p>
          </>
        )}
      </div>

      {isOwner && status === 'PENDING' && (
        <div className="flex gap-3">
          <button 
            onClick={() => onApprove(application.id)}
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl transition"
          >
            <CheckCircle size={18} /> {t('APPROVE')}
          </button>
          <button 
            onClick={() => onReject(application.id)}
            className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-xl transition"
          >
            <XCircle size={18} /> {t('REJECT')}
          </button>
        </div>
      )}
    </div>
  );
};

export default ApplicationCard;
