
import React, { useState, useRef } from 'react';
import { Language, DiseaseAnalysis } from '../types.ts';
import { detectDisease } from '../services/geminiService.ts';
import { translations } from '../translations.ts';

const DiseaseScanner: React.FC<{ lang: Language }> = ({ lang }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiseaseAnalysis | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const t = translations[lang];

  const handleScan = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(',')[1];
      try {
        const res = await detectDisease(base64, lang);
        setResult(res);
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 animate-fadeIn">
      {!result ? (
        <div 
          onClick={() => fileRef.current?.click()}
          className="aspect-square md:aspect-video bg-white rounded-[2rem] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 hover:border-emerald-200 transition-all duration-300 group shadow-lg shadow-slate-200/20"
        >
          {loading ? (
            <div className="text-center space-y-4">
              <div className="w-10 h-10 border-4 border-emerald-50 border-t-emerald-600 rounded-full animate-spin mx-auto"></div>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Neural Scan in Progress...</p>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-emerald-500 group-hover:bg-emerald-50 transition-all duration-300 mb-6">
                <i className="fas fa-microscope text-3xl"></i>
              </div>
              <p className="font-black text-slate-800 tracking-tight text-lg">{t.diseaseScan}</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-2">Identify Pests, Viruses & Fungi</p>
            </>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleScan} />
        </div>
      ) : (
        <div className="bg-white p-12 rounded-[3rem] border border-slate-50 shadow-2xl space-y-8 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-50 pb-8">
            <div className="flex items-center space-x-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${
                    result.type === 'pest' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                }`}>
                    <i className={`fas ${result.type === 'pest' ? 'fa-bug' : 'fa-virus'}`}></i>
                </div>
                <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">{result.diseaseName}</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                        Category: {result.type} • Confidence: {(result.confidence * 100).toFixed(0)}%
                    </p>
                </div>
            </div>
            <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
              result.urgency === 'High' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
            }`}>{result.urgency} Action</span>
          </div>
          
          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Organic Control Protocol</h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">{result.treatment}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                {result.symptoms.map((s, i) => (
                    <div key={i} className="flex items-center space-x-3 text-[11px] font-bold text-slate-500 bg-white p-4 rounded-2xl border border-slate-50 italic">
                        <i className="fas fa-check-circle text-emerald-500"></i>
                        <span>{s}</span>
                    </div>
                ))}
            </div>
          </div>
          
          <button 
            onClick={() => setResult(null)} 
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
          >
            Start New Diagnosis
          </button>
        </div>
      )}
    </div>
  );
};

export default DiseaseScanner;
