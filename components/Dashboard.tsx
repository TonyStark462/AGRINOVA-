
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { EnvironmentData, Language, SustainabilityReport } from '../types.ts';
import { getEnvironmentMetrics, getSustainabilityReport } from '../services/geminiService.ts';
import { translations } from '../translations.ts';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  lang: Language;
  addNotification: (n: any) => void;
}

const Dashboard: React.FC<Props> = ({ lang, addNotification }) => {
  const [data, setData] = useState<EnvironmentData | null>(null);
  const [report, setReport] = useState<SustainabilityReport | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uptimeSeconds, setUptimeSeconds] = useState(0);
  const t = translations[lang];
  
  const lastReportUpdate = useRef<number>(0);
  const isUpdatingReport = useRef<boolean>(false);

  useEffect(() => {
    const initTelemetry = async () => {
      setLoading(true);
      try {
        const metrics = await getEnvironmentMetrics(28.6139, 77.2090);
        setData(metrics);
        const aiReport = await getSustainabilityReport(metrics, lang);
        setReport(aiReport);
        lastReportUpdate.current = Date.now();
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    initTelemetry();
  }, [lang]);

  useEffect(() => {
    if (!data) return;
    const interval = setInterval(() => {
      setData(prev => {
        if (!prev) return null;
        const next: EnvironmentData = {
          ...prev,
          soilPH: Number(Math.max(6.0, Math.min(8.0, prev.soilPH + (Math.random() * 0.02 - 0.01))).toFixed(2)),
          soilMoisture: Number(Math.max(30, Math.min(70, prev.soilMoisture + (Math.random() * 0.6 - 0.3))).toFixed(1)),
          temperature: Number(Math.max(7, Math.min(23, prev.temperature + (Math.random() * 0.1 - 0.05))).toFixed(1)),
          humidity: Number(Math.max(40, Math.min(95, prev.humidity + (Math.random() * 0.5 - 0.25))).toFixed(1)),
          windSpeed: Number(Math.max(2, Math.min(15, prev.windSpeed + (Math.random() * 0.2 - 0.1))).toFixed(1)),
          regionalAvgMoisture: prev.regionalAvgMoisture
        };
        
        setHistory(h => [...h, { 
          time: new Date().toLocaleTimeString([], { second: '2-digit' }), 
          val: next.soilMoisture 
        }].slice(-20));

        if (Date.now() - lastReportUpdate.current > 90000 && !isUpdatingReport.current) {
            isUpdatingReport.current = true;
            getSustainabilityReport(next, lang)
              .then(r => {
                  setReport(r);
                  lastReportUpdate.current = Date.now();
              })
              .finally(() => {
                  isUpdatingReport.current = false;
              });
        }
        return next;
      });
      setUptimeSeconds(u => u + 3);
    }, 3000);
    return () => clearInterval(interval);
  }, [data, lang]);

  const uptimeStr = useMemo(() => {
    const mins = Math.floor(uptimeSeconds / 60);
    const secs = uptimeSeconds % 60;
    return `${mins}m ${secs}s`;
  }, [uptimeSeconds]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-8">
      <div className="w-16 h-16 border-[6px] border-emerald-100 border-t-emerald-600 rounded-full animate-spin shadow-xl"></div>
      <div className="text-center">
        <p className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] animate-pulse">Establishing Satellite Uplink</p>
        <p className="text-[10px] text-slate-300 uppercase mt-3 font-bold tracking-widest text-center px-4 leading-relaxed">Grounding Delhi NCR Sensor Suite<br/>Coord: 28.6139N, 77.2090E</p>
      </div>
    </div>
  );

  const metrics = [
    { label: t.ph, val: data?.soilPH, color: 'emerald', icon: 'fa-flask' },
    { label: t.moisture, val: data?.soilMoisture + '%', color: 'cyan', icon: 'fa-tint' },
    { label: t.temp, val: data?.temperature + '°C', color: 'orange', icon: 'fa-thermometer-half' },
    { label: t.humidity, val: data?.humidity + '%', color: 'blue', icon: 'fa-cloud' },
    { label: t.wind, val: data?.windSpeed + ' km/h', color: 'indigo', icon: 'fa-wind' },
    { label: 'System Uptime', val: uptimeStr, color: 'slate', icon: 'fa-clock' }
  ];

  return (
    <div className="space-y-12 md:space-y-20 animate-fadeIn">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-slate-100 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.04)] relative overflow-hidden">
        <div className="relative z-10 flex items-center space-x-6 md:space-x-8">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-[2rem] bg-slate-900 flex items-center justify-center text-white shadow-2xl flex-shrink-0">
             <i className="fas fa-microchip text-2xl md:text-3xl"></i>
          </div>
          <div>
            <p className="text-[10px] md:text-[12px] font-black text-emerald-600 uppercase tracking-[0.4em] mb-2">Grounded Intelligence</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tighter text-slate-900 leading-none">Real time Metrics</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-8 md:gap-12 lg:gap-16">
        {metrics.map((m, i) => (
          <div key={i} className="flex flex-col items-center group">
            <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-full border-2 border-slate-50 bg-white flex flex-col items-center justify-center shadow-2xl transition-all duration-700 hover:scale-110">
              <span className="text-2xl md:text-3xl font-black tracking-tighter tabular-nums">{m.val}</span>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white border px-4 py-1.5 rounded-full shadow-lg">
                <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
