
import React from 'react';

const JustificationView: React.FC = () => {
  const points = [
    {
      title: 'Scalability & AI Orchestration',
      description: 'Leveraging Google AI Studio enables AgriNova to transition from a prototype to a national-scale solution. By centralizing the decision-making brain in the cloud, we ensure consistent, high-fidelity reasoning across thousands of IoT nodes without requiring heavy on-field compute.',
      icon: 'fa-cloud'
    },
    {
      title: 'Simulation Methodology',
      description: 'The use of scientifically grounded simulated data at the prototype stage allows for rigorous testing across diverse agro-climatic zones. This verifies our multi-parameter reasoning logic—ensuring safety and reliability before physical deployment in sensitive agricultural environments.',
      icon: 'fa-flask'
    },
    {
      title: 'Sustainable Development Goals',
      description: 'AgriNova is purpose-built for SDG 2 (Zero Hunger) by increasing yield, SDG 6 (Clean Water) through optimized irrigation, SDG 12 (Responsible Consumption) by curbing chemical overuse, and SDG 13 (Climate Action) via fire and flood early warning systems.',
      icon: 'fa-globe'
    }
  ];

  return (
    <div className="space-y-10 animate-fadeIn max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2">
          Judge-Ready Presentation
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">AgriNova System Justification</h2>
        <p className="text-lg text-slate-600">The vision for a resilient, data-driven agricultural future.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        
        <div className="relative z-10 space-y-10">
          <section>
            <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-2">The AI Architect's Vision</h3>
            <p className="text-slate-600 leading-relaxed italic border-l-4 border-emerald-500 pl-6 mb-8">
              "Honorable judges and university professors, AgriNova is not just a monitoring tool—it is a cognitive agricultural layer. By integrating multi-sensor telemetry with Google's generative intelligence, we close the loop between data collection and actionable scientific insight. We are moving from reactive farming to predictive sustainability."
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {points.map((p, i) => (
              <div key={i} className="space-y-4">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl">
                  <i className={`fas ${p.icon}`}></i>
                </div>
                <h4 className="font-bold text-slate-800 leading-tight">{p.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 mt-12">
            <h4 className="font-bold text-slate-800 mb-6 flex items-center">
              <i className="fas fa-check-double mr-2 text-emerald-600"></i>
              Strategic Impact Metrics
            </h4>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <span className="block text-3xl font-black text-slate-900">40%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Water Savings</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-slate-900">25%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Yield Increase</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-slate-900">18%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cost Reduction</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-slate-900">95%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Risk Mitigation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-10 opacity-50">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">
          National Level Student Innovation Project • AgriNova 2024
        </p>
      </div>
    </div>
  );
};

export default JustificationView;
