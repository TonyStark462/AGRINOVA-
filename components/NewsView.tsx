
import React, { useState, useEffect, useCallback } from 'react';
import { getAgriNews } from '../services/geminiService.ts';
import { AgriNewsArticle, Language } from '../types.ts';
import { translations } from '../translations.ts';

const NewsView: React.FC<{ lang: Language }> = ({ lang }) => {
  const [news, setNews] = useState<AgriNewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = translations[lang];

  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAgriNews(lang);
      if (data.length === 0) {
        setError(lang === 'en' ? "Could not retrieve news. Please try again." : "समाचार प्राप्त नहीं हो सके। कृपया पुन: प्रयास करें।");
      } else {
        setNews(data);
      }
    } catch (err) { 
      console.error(err);
      setError(lang === 'en' ? "Network failure during news search." : "समाचार खोज के दौरान नेटवर्क विफलता।");
    }
    setLoading(false);
  }, [lang]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  if (loading) return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="animate-pulse bg-white rounded-[2.5rem] border border-slate-100 h-96 overflow-hidden">
          <div className="h-52 bg-slate-50"></div>
          <div className="p-10 space-y-5">
            <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
            <div className="h-3 bg-slate-50 rounded-full w-full"></div>
          </div>
        </div>
      ))}
    </div>
  );

  if (error) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-6 text-center">
      <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
        <i className="fas fa-newspaper text-3xl"></i>
      </div>
      <h3 className="text-xl font-black text-slate-800">{lang === 'en' ? 'News Feed Unavailable' : 'समाचार फ़ीड उपलब्ध नहीं है'}</h3>
      <button 
        onClick={fetchNews}
        className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl"
      >
        Retry Search
      </button>
    </div>
  );

  return (
    <div className="space-y-12 animate-fadeIn pb-20">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">Neural Aggregation</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Breaking Agriculture</h2>
        </div>
        <button 
          onClick={fetchNews}
          className="w-12 h-12 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 transition-all flex items-center justify-center text-slate-400 hover:text-emerald-600"
        >
          <i className="fas fa-sync-alt text-sm"></i>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {news.map((article, idx) => (
          <div key={idx} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.02)] hover:shadow-[0_50px_100px_-30px_rgba(0,0,0,0.08)] transition-all duration-700">
            <div className="h-64 overflow-hidden relative">
              <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            </div>
            <div className="p-12">
              <h3 className="text-2xl font-black text-slate-900 leading-tight mb-5 group-hover:text-emerald-600 transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-10 line-clamp-3">
                {article.summary}
              </p>
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase text-slate-900 tracking-[0.2em] hover:text-emerald-600 transition-all">
                Verify Intelligence <i className="fas fa-arrow-right ml-3"></i>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsView;
