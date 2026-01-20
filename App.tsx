
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard.tsx';
import FireAlert from './components/FireAlert.tsx';
import ChatAssistant from './components/ChatAssistant.tsx';
import NewsView from './components/NewsView.tsx';
import NotificationCenter from './components/NotificationCenter.tsx';
import DiseaseScanner from './components/DiseaseScanner.tsx';
import { Language, Notification } from './types.ts';
import { translations } from './translations.ts';

const App: React.FC = () => {
  const [view, setView] = useState<'dash' | 'fire' | 'news' | 'chat' | 'scan'>('dash');
  const [lang, setLang] = useState<Language>('en');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'mr', label: 'मराठी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ' },
    { code: 'as', label: 'অসমীয়া' },
    { code: 'bn', label: 'বাংলা' }
  ];

  const t = translations[lang];

  const menu = [
    { id: 'dash', label: t.dashboard, icon: 'fa-th-large' },
    { id: 'fire', label: t.fireAlert, icon: 'fa-fire-alt' },
    { id: 'scan', label: t.diseaseScan, icon: 'fa-camera' },
    { id: 'news', label: t.newsHub, icon: 'fa-newspaper' },
    { id: 'chat', label: t.chat, icon: 'fa-comment-alt' },
  ];

  const addNotification = (n: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNote = { ...n, id: Math.random().toString(), timestamp: new Date() };
    setNotifications(prev => [newNote, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-900 font-['Inter'] selection:bg-emerald-100 overflow-x-hidden">
      {/* High-Fidelity Desktop Sidebar */}
      <aside className="hidden md:flex w-72 lg:w-80 border-r border-slate-200 flex-col h-screen sticky top-0 bg-white z-40 shadow-sm">
        <div className="p-10">
          <h1 className="text-2xl font-black tracking-tighter text-emerald-600 flex items-center">
            <i className="fas fa-leaf mr-3"></i> AgriNova
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">Systems Architect</p>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id as any)}
              className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
                view === item.id 
                  ? 'bg-slate-900 text-white font-bold shadow-xl shadow-slate-200' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <i className={`fas ${item.icon} text-lg w-6 text-center`}></i>
              <span className="text-sm tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-10 border-t border-slate-100 space-y-4">
          <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Earth Language</div>
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value as Language)}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs font-bold text-slate-600 focus:ring-2 focus:ring-emerald-500 cursor-pointer outline-none transition-all"
          >
            {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
        </div>
      </aside>

      {/* High-End Mobile Header */}
      <header className="md:hidden flex h-20 items-center justify-between px-6 bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white mr-3 shadow-lg">
             <i className="fas fa-leaf text-sm"></i>
          </div>
          <h1 className="text-xl font-black tracking-tighter text-slate-900">AgriNova</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-400"
          >
            <i className="far fa-bell text-xl"></i>
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            )}
          </button>
        </div>
      </header>

      {/* Main Experience Container */}
      <main className="flex-1 flex flex-col relative min-h-screen">
        {/* Desktop Title Bar */}
        <header className="hidden md:flex h-24 items-center justify-between px-12 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-100/50">
          <div className="flex flex-col">
            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em] mb-1">System Node Delta</p>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {menu.find(m => m.id === view)?.label}
            </h2>
          </div>
          <div className="flex items-center space-x-8">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-3 text-slate-400 hover:text-emerald-600 transition-all hover:scale-110"
            >
              <i className="far fa-bell text-xl"></i>
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            <div className="flex items-center space-x-4 bg-slate-50 pl-2 pr-6 py-2 rounded-full border border-slate-100">
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white text-[10px] font-black shadow-lg">AI</div>
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Operator-01</span>
            </div>
          </div>
        </header>

        {/* Content Viewport */}
        <div className="p-6 md:p-12 lg:p-16 max-w-[1600px] mx-auto w-full flex-1 pb-32 md:pb-16 overflow-x-hidden">
          {view === 'dash' && <Dashboard lang={lang} addNotification={addNotification} />}
          {view === 'fire' && <FireAlert lang={lang} addNotification={addNotification} />}
          {view === 'scan' && <DiseaseScanner lang={lang} />}
          {view === 'news' && <NewsView lang={lang} />}
          {view === 'chat' && <ChatAssistant lang={lang} />}
        </div>

        {/* Premium Mobile Navigation Dock */}
        <nav className="md:hidden fixed bottom-6 left-6 right-6 h-16 bg-slate-900 rounded-3xl flex items-center justify-around px-2 z-40 shadow-2xl shadow-slate-900/40 ring-1 ring-white/10">
          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id as any)}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 ${
                view === item.id ? 'bg-emerald-600 text-white scale-110 -translate-y-2 shadow-lg shadow-emerald-600/50' : 'text-slate-500'
              }`}
            >
              <i className={`fas ${item.icon} text-lg`}></i>
            </button>
          ))}
        </nav>

        {showNotifications && (
          <NotificationCenter 
            notifications={notifications} 
            onClose={() => setShowNotifications(false)} 
            lang={lang}
          />
        )}
      </main>
    </div>
  );
};

export default App;
