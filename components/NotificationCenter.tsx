
import React from 'react';
import { Notification, Language } from '../types';
import { translations } from '../translations';

interface Props {
  notifications: Notification[];
  onClose: () => void;
  lang: Language;
}

const NotificationCenter: React.FC<Props> = ({ notifications, onClose, lang }) => {
  const t = translations[lang];
  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-sm transition-opacity duration-300" onClick={onClose}></div>
      <div className="w-full sm:w-96 bg-white h-full shadow-[0_0_100px_rgba(0,0,0,0.1)] relative z-10 p-6 md:p-10 overflow-y-auto animate-slideLeft">
        <div className="flex items-center justify-between mb-8 md:mb-10">
          <h3 className="font-black text-xl tracking-tight">{t.notifications}</h3>
          <button onClick={onClose} className="w-10 h-10 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-900 flex items-center justify-center transition-colors">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="space-y-4 md:space-y-6">
          {notifications.length === 0 ? (
            <div className="text-center py-20">
                <i className="fas fa-bell-slash text-slate-100 text-6xl mb-4"></i>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest italic">All systems clear</p>
            </div>
          ) : (
            notifications.map(n => (
              <div key={n.id} className={`p-5 md:p-6 rounded-2xl md:rounded-3xl border animate-fadeIn ${
                n.type === 'critical' ? 'bg-red-50/50 border-red-100 text-red-900' : 'bg-emerald-50/50 border-emerald-100 text-emerald-900'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${n.type === 'critical' ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
                    <h4 className="font-black text-[10px] uppercase tracking-widest">{n.title}</h4>
                </div>
                <p className="text-xs md:text-sm leading-relaxed font-medium opacity-80">{n.message}</p>
                <div className="mt-4 pt-4 border-t border-slate-100/50 flex justify-between items-center text-[8px] font-black uppercase tracking-widest opacity-40">
                  <span>AI Generated</span>
                  <span>{n.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
