
import React, { useState, useEffect } from 'react';
import { FireRiskData, Language } from '../types.ts';
import { getFireRisk, getEnvironmentMetrics } from '../services/geminiService.ts';
import { translations } from '../translations.ts';

interface Props {
  lang: Language;
  addNotification: (n: any) => void;
}

const FireAlert: React.FC<Props> = ({ lang, addNotification }) => {
  const [data, setData] = useState<FireRiskData | null>(null);
  const [loading, setLoading] = useState(true);
  const t = translations[lang];

  useEffect(() => {
    const fetchDynamicRisk = async () => {
      setLoading(true);
      try {
        const metrics = await getEnvironmentMetrics(28.6139, 77.2090);
        const res = await getFireRisk(metrics.temperature, metrics.windSpeed);
        setData(res);
        
        if (res.riskLevel === 'High') {
          addNotification({
            type: 'critical',
            title: lang === 'en' ? 'Extreme Fire Risk - Delhi' : 'अत्यधिक आग जोखिम - दिल्ली',
            message: lang === 'en' 
              ? `Critical threat! ${res.currentTemp}°C with winds at ${res.currentWindSpeed} km/h creates explosive fire conditions in Delhi farmlands.`
              : `${res.currentTemp}°C और ${res.currentWindSpeed} किमी/घंटा की हवाओं के साथ गंभीर खतरा! दिल्ली के खेतों में आग की विस्फोटक स्थिति।`
          });
        }
      } catch (err) {
        console.error("Fire Risk Assessment Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDynamicRisk();
  }, [lang]);

  if (loading || !data) return (
    <div className="h-96 flex flex-col items-center justify-center space-y-4">
      <div className="w-10 h-10 border-4 border-t-orange-500 border-orange-50 rounded-full animate-spin"></div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-pulse">{t.syncing}</p>
      <p className="text-[9px] text-slate-300 uppercase tracking-widest font-bold">Assessing Atmospheric Flammability...</p>
    </div>
  );

  return (
    <div className="space-y-24 py-10 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col items-center">
          <div className="w-44 h-44 rounded-[2.5rem] border border-orange-50 flex flex-col items-center justify-center bg-white shadow-sm transition-transform duration-500 hover:scale-105">
            <i className="fas fa-temperature-high text-orange-200 text-xl mb-3"></i>
            <span className="text-3xl font-black text-orange-600 tracking-tighter tabular-nums">{data.currentTemp}°C</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{t.currentTemp}</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-44 h-44 rounded-[2.5rem] border border-blue-50 flex flex-col items-center justify-center bg-white shadow-sm transition-transform duration-500 hover:scale-105">
            <i className="fas fa-wind text-blue-200 text-xl mb-3"></i>
            <span className="text-3xl font-black text-blue-600 tracking-tighter tabular-nums">{data.currentWindSpeed} <span className="text-xs uppercase">km/h</span></span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{t.wind}</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-44 h-44 rounded-[2.5rem] border border-red-50 flex flex-col items-center justify-center bg-white shadow-sm transition-transform duration-500 hover:scale-105">
            <i className="fas fa-shield-alt text-red-200 text-xl mb-3"></i>
            <span className="text-3xl font-black text-red-600 tracking-tighter tabular-nums">{data.thresholdTemp}°C</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{t.threshold}</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className={`w-44 h-44 rounded-[2.5rem] border flex flex-col items-center justify-center bg-white shadow-sm transition-all duration-500 hover:scale-105 ${
            data.riskLevel === 'High' ? 'border-red-200 text-red-600' : 'border-emerald-100 text-emerald-600'
          }`}>
            <i className={`fas ${data.riskLevel === 'High' ? 'fa-exclamation-triangle' : 'fa-check-circle'} opacity-20 text-xl mb-3`}></i>
            <span className="text-2xl font-black tracking-tighter uppercase">{data.riskLevel}</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{t.possibility}</span>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-8 bg-white p-12 rounded-[3rem] border border-slate-50 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center px-4">
            <h4 className="text-[11px] font-black uppercase text-slate-500 tracking-[0.3em]">AI Combustion Index (Delhi Plains)</h4>
            <span className={`text-[11px] font-black uppercase tracking-widest ${data.riskLevel === 'High' ? 'text-red-600' : 'text-emerald-600'}`}>
                {data.riskLevel} ALERT
            </span>
        </div>
        <div className="h-4 w-full bg-slate-50 rounded-full overflow-hidden flex p-1 border border-slate-100 shadow-inner">
          <div className={`transition-all duration-1000 h-full rounded-full shadow-lg ${
            data.riskLevel === 'Low' ? 'w-1/3 bg-emerald-500' : 
            data.riskLevel === 'Medium' ? 'w-2/3 bg-orange-500' : 'w-full bg-red-500 animate-pulse'
          }`}></div>
        </div>
        <div className="grid grid-cols-3 text-[10px] font-black text-slate-300 uppercase tracking-widest px-2">
          <span className="text-left">{t.low}</span>
          <span className="text-center">{t.medium}</span>
          <span className="text-right">{t.high}</span>
        </div>
      </div>
    </div>
  );
};

export default FireAlert;
