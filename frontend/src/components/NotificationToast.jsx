import React, { useEffect, useState } from 'react';
import { useNotifications } from '../context/NotificationContext';
import { X, Info, Zap } from 'lucide-react';

const NotificationToast = () => {
    const { notifications } = useNotifications();
    const [current, setCurrent] = useState(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (notifications.length > 0) {
            setCurrent(notifications[0]);
            setVisible(true);
            
            const timer = setTimeout(() => {
                setVisible(false);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [notifications]);

    if (!current || !visible) return null;

    return (
        <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-right-10 fade-in duration-300">
            <div className="bg-white border-l-4 border-green-600 shadow-2xl rounded-2xl p-5 flex items-center gap-4 min-w-[320px] max-w-[400px]">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 flex-shrink-0 animate-pulse">
                    <Zap size={24} fill="currentColor" />
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest mb-1">Live Update</span>
                        <button onClick={() => setVisible(false)} className="text-gray-300 hover:text-gray-500">
                            <X size={16} />
                        </button>
                    </div>
                    <p className="text-sm font-semibold text-gray-800 leading-snug">
                        {current.message}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotificationToast;
