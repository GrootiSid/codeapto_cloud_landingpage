
import React from 'react';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="py-8 md:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-16 lg:gap-8 text-center">
          {STATS.map((stat, idx) => (
            <div key={idx} className="space-y-2 md:space-y-4 group px-2 md:px-4" data-aos="fade-up">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-zinc-50 text-black rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <i className={`fa-solid ${stat.icon} text-base md:text-lg`}></i>
              </div>
              <div className="text-2xl md:text-4xl lg:text-4xl xl:text-5xl font-black text-black tracking-tighter whitespace-nowrap w-[140%] -ml-[20%]">{stat.value}</div>
              <div className="text-zinc-400 font-black uppercase tracking-[0.3em] text-[8px] md:text-[9px]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;