
import React, { useState, useMemo } from 'react';
import { SOLUTIONS, INDUSTRIES } from '../constants';
import { Solution } from '../types';

interface SolutionsProps {
  onSelectSolution: (sol: Solution) => void;
}

const Solutions: React.FC<SolutionsProps> = ({ onSelectSolution }) => {
  const [activeFilter, setActiveFilter] = useState<'live' | 'roadmap'>('live');

  const filteredSolutions = useMemo(() => {
    return SOLUTIONS.filter(sol => {
      const isLive = sol.id === 'wms' || sol.id === 'mdm';
      return activeFilter === 'live' ? isLive : !isLive;
    });
  }, [activeFilter]);

  const [activeTab, setActiveTab] = useState(filteredSolutions[0]?.id || SOLUTIONS[0].id);

  React.useEffect(() => {
    if (filteredSolutions.length > 0 && !filteredSolutions.find(s => s.id === activeTab)) {
      setActiveTab(filteredSolutions[0].id);
    }
  }, [filteredSolutions, activeTab]);

  const activeSol = SOLUTIONS.find(s => s.id === activeTab)!;

  return (
    <section id="solutions" className="py-20 md:py-24 bg-[#fafafa] relative scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-20 gap-8 md:gap-10">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 md:mb-6">Unified Modules</h2>
            <h3 className="text-3xl md:text-4xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1] md:leading-[1.1]">
              The Core Architecture. <br />
              <span className="text-zinc-400">Deployed for Growth.</span>
            </h3>
          </div>
          <div className="flex flex-col items-start lg:items-end w-full lg:w-auto">
            <div className="flex bg-zinc-200/50 p-1.5 rounded-full border border-zinc-200 shadow-inner w-full lg:w-auto">
              <button
                onClick={() => setActiveFilter('live')}
                className={`flex-1 lg:flex-none px-6 md:px-8 py-2.5 rounded-full transition-all text-[10px] md:text-[11px] font-bold tracking-widest ${activeFilter === 'live' ? 'bg-white text-zinc-950 shadow-sm' : 'text-zinc-500 hover:text-zinc-950'}`}
              >
                LIVE NOW
              </button>
              <button
                onClick={() => setActiveFilter('roadmap')}
                className={`flex-1 lg:flex-none px-6 md:px-8 py-2.5 rounded-full transition-all text-[10px] md:text-[11px] font-bold tracking-widest ${activeFilter === 'roadmap' ? 'bg-white text-zinc-950 shadow-sm' : 'text-zinc-500 hover:text-zinc-950'}`}
              >
                ROADMAP
              </button>
            </div>
            <p className="text-zinc-400 text-[10px] font-bold mt-4 uppercase tracking-[0.2em] self-center lg:self-end">
              {activeFilter === 'live' ? 'LTS Stable Deployment' : 'Active Engineering Phase'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          <div className="lg:col-span-4 space-y-4">
            {filteredSolutions.map((sol) => (
              <button
                key={sol.id}
                onClick={() => onSelectSolution(sol)}
                onMouseEnter={() => setActiveTab(sol.id)}
                className={`w-full text-left p-6 md:p-8 rounded-[2rem] transition-all duration-500 border relative overflow-hidden group flex items-start space-x-4 md:space-x-6 ${activeTab === sol.id
                  ? 'border-zinc-200 bg-white shadow-xl shadow-zinc-200/40 translate-x-1 md:translate-x-2'
                  : 'border-transparent bg-transparent hover:bg-zinc-100/50'
                  }`}
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-all ${activeTab === sol.id ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200 text-zinc-400'
                  }`}>
                  <i className={`fa-solid ${sol.icon} text-base md:text-lg`}></i>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-base md:text-lg text-zinc-950 tracking-tight">{sol.title.split(':')[0]}</h4>
                    {(sol.id === 'wms' || sol.id === 'mdm') && (
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${activeTab === sol.id ? 'bg-zinc-100 text-zinc-950' : 'bg-green-100/50 text-green-700'}`}>Ready</span>
                    )}
                  </div>
                  <p className={`text-xs md:text-sm leading-relaxed ${activeTab === sol.id ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    {sol.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-zinc-950 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden flex flex-col shadow-2xl shadow-zinc-900/40 min-h-[500px] md:min-h-[600px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,111,238,0.1)_0%,_transparent_70%)] pointer-events-none"></div>

            <div className="animate-fade-in relative z-10 h-full flex flex-col" key={activeTab}>
              <div className="flex-1">
                <div className="text-zinc-500 font-bold tracking-[0.3em] text-[10px] uppercase mb-8 md:mb-10 flex items-center space-x-4">
                  <span className="w-10 h-[1px] bg-zinc-800"></span>
                  <span>Enterprise Module Interface</span>
                </div>
                <h4 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mb-8 md:mb-10 tracking-tight leading-[1]">{activeSol.title.split(':')[0]}</h4>
                <p className="text-lg md:text-xl text-zinc-400 mb-10 md:mb-14 leading-relaxed font-medium max-w-2xl">
                  {activeSol.longDescription.split('.')[0]}. Built for hyper-growth with localized compliance for Bharat companies.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 mb-10 md:mb-16">
                  {activeSol.detailedFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-4 md:space-x-5 group/item">
                      <div className="w-6 h-6 rounded-full border border-zinc-800 flex items-center justify-center shrink-0 mt-1">
                        <i className="fa-solid fa-check text-[10px] text-blue-500"></i>
                      </div>
                      <span className="text-zinc-200 text-sm md:text-lg font-bold group-hover/item:text-white transition-colors">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 md:pt-10 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-6">
                <button
                  onClick={() => onSelectSolution(activeSol)}
                  className="w-full sm:w-auto bg-white text-zinc-950 px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center justify-center space-x-3"
                >
                  <span>Launch Briefing</span>
                  <i className="fa-solid fa-chevron-right text-[10px]"></i>
                </button>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center text-[10px] font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-zinc-950 bg-zinc-900 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                    +12
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Industry Focus Section */}
        <div className="mt-40">
          <div className="text-center mb-20">
            <h4 className="text-zinc-950 text-4xl font-extrabold tracking-tight">Purpose-Built for Bharat.</h4>
            <p className="text-zinc-500 mt-4 text-lg font-medium">Native workflows optimized for high-growth sectors.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {INDUSTRIES.map((ind, i) => (
              <div key={i} className="group cursor-pointer bg-white border border-zinc-100 p-8 rounded-[2rem] text-center hover:border-zinc-950 hover:shadow-xl transition-all duration-500">
                <div className="w-14 h-14 bg-zinc-50 text-zinc-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-zinc-950 group-hover:text-white transition-all duration-500">
                  <i className={`fa-solid ${ind.icon} text-xl`}></i>
                </div>
                <span className="font-bold text-zinc-500 text-xs group-hover:text-zinc-950 transition-colors tracking-widest uppercase">{ind.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
