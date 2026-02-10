
import React, { useState } from 'react';
import { INTEGRATIONS } from '../constants';
import LeadForm from './LeadForm';

interface IntegrationsProps {
  onLead: (title: string) => void;
}

const Integrations: React.FC<IntegrationsProps> = ({ onLead }) => {
  const [showAll, setShowAll] = useState(false);

  const displayIntegrations = showAll ? INTEGRATIONS : INTEGRATIONS.slice(0, 12);

  return (
    <section id="integrations" className="py-12 md:py-20 bg-zinc-50 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-10 md:mb-16 space-y-6 lg:space-y-0">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-[10px] mb-4">Integrations Hub</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-zinc-950 mb-4 md:mb-6 tracking-tight leading-tight">350+ Ready-to-use Plug & Play Integrations</h3>
            <p className="text-base md:text-lg text-zinc-500 font-medium">
              Scale faster with native connectors for Global Marketplaces, Logistics Giants, and Enterprise ERPs.
              Zero-latency data mapping for Bharat's complex digital economy.
            </p>
          </div>
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-white text-zinc-950 border border-zinc-200 px-6 md:px-8 py-3 rounded-full font-bold shadow-sm hover:shadow-xl hover:border-zinc-950 transition-all text-xs uppercase tracking-widest whitespace-nowrap w-full lg:w-auto mt-6 lg:mt-0"
          >
            {showAll ? 'View Less' : 'View All Integrations'}
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 transition-all duration-700">
          {displayIntegrations.map((integ, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-zinc-100 flex flex-col items-center justify-center grayscale hover:grayscale-0 hover:border-zinc-950 hover:shadow-2xl transition-all duration-500 group relative aspect-square">
              <img src={integ.logo} alt={integ.name} className="max-h-8 md:max-h-12 w-auto object-contain opacity-60 group-hover:opacity-100 transition-opacity mb-4" />
              <div className="text-[8px] md:text-[9px] font-extrabold text-zinc-900 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 text-center">{integ.name}</div>
              <div className="absolute bottom-4 text-[6px] md:text-[7px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-blue-600 transition-colors">{integ.category}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 p-8 md:p-12 bg-zinc-950 rounded-[2.5rem] md:rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] pointer-events-none"></div>
          <div className="max-w-xl relative z-10 text-center md:text-left">
            <h4 className="text-2xl md:text-3xl font-black mb-3 tracking-tight">Explore the Developer Hub</h4>
            <p className="text-zinc-400 font-medium text-base md:text-lg leading-relaxed">
              Build custom extensions or private integrations using our robust GraphQL & REST API suite.
              Documentation, sandboxes, and webhooks at your fingertips.
            </p>
          </div>
          <button
            onClick={() => onLead('Developer Hub & SDK Access Inquiry')}
            className="bg-white text-zinc-950 px-8 md:px-10 py-4 md:py-5 rounded-full font-bold shadow-xl hover:bg-zinc-200 transition-colors whitespace-nowrap text-xs uppercase tracking-widest z-10 glow-button w-full md:w-auto"
          >
            Developer Hub Access
          </button>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
