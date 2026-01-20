
import React, { useState, useRef, useEffect } from 'react';
import { getChatResponse } from '../services/geminiService.ts';
import { ChatMessage, Language } from '../types.ts';
import { translations } from '../translations.ts';

const ChatAssistant: React.FC<{ lang: Language }> = ({ lang }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: lang === 'en' ? 'Hello, I am AgriNova AI. How can I assist you today?' : 'नमस्ते, मैं एग्रीनोवा एआई हूं। आज मैं आपकी क्या सहायता कर सकता हूं?',
      timestamp: new Date()
    }]);
  }, [lang]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const response = await getChatResponse(input, lang);
      setMessages(prev => [...prev, { role: 'assistant', content: response, timestamp: new Date() }]);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-14rem)] bg-white rounded-[2.5rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.06)] border border-slate-50 overflow-hidden animate-fadeIn">
      <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <i className="fas fa-robot text-xl"></i>
          </div>
          <div>
            <h3 className="font-black text-sm tracking-tight">{t.chat}</h3>
            <p className="text-[10px] text-emerald-400 uppercase font-bold tracking-widest">Active Neural Link</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-white">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] rounded-[1.8rem] px-8 py-5 ${
              msg.role === 'user' 
                ? 'bg-slate-900 text-white rounded-br-none' 
                : 'bg-slate-50 text-slate-800 rounded-bl-none border border-slate-100'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{msg.content}</p>
              <p className={`text-[9px] mt-3 font-bold uppercase opacity-40`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border border-slate-100 rounded-[1.5rem] rounded-bl-none px-6 py-4 flex space-x-2">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-8 bg-white border-t border-slate-50">
        <div className="flex items-center space-x-4 bg-slate-50 p-2 rounded-2xl border border-slate-100 focus-within:border-emerald-500 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={lang === 'en' ? 'Inquire about soil health, crop laws...' : 'मिट्टी के स्वास्थ्य, फसल कानूनों के बारे में पूछें...'}
            className="flex-1 bg-transparent border-none px-4 py-3 text-sm font-medium outline-none text-slate-700"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-all disabled:opacity-20 shadow-xl shadow-slate-900/10"
          >
            <i className="fas fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
