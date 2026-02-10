
import React from 'react';
import { PRICING_PLANS } from '../constants';

interface PricingProps {
  onLead: (title: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ onLead }) => {
  return (
    <section id="pricing" className="py-20 md:py-24 bg-zinc-50 relative overflow-hidden scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="text-center mb-24">
          <h2 className="text-zinc-400 font-black tracking-[0.4em] uppercase text-xs mb-6">Commercials</h2>
          <h3 className="text-5xl md:text-7xl font-black text-black mb-8 tracking-tighter">Scaled for Success.</h3>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-medium">Transparent pricing structures designed for Bharat's diverse business landscape.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan, idx) => (
            <div key={idx} className={`relative p-12 lg:p-16 rounded-[3.5rem] border-2 transition-all duration-700 flex flex-col h-full ${plan.isPopular ? 'border-zinc-950 bg-zinc-950 text-white shadow-2xl scale-105 z-10' : 'border-zinc-200 bg-white text-black'
              }`} data-aos="fade-up">
              {plan.isPopular && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black px-8 py-2 rounded-full text-[10px] font-black tracking-widest uppercase border border-zinc-200 shadow-xl">
                  Most Preferred
                </div>
              )}
              <div className="mb-12">
                <h4 className={`text-3xl font-black mb-4 uppercase tracking-tighter ${plan.isPopular ? 'text-white' : 'text-black'}`}>{plan.name}</h4>
                <p className={`${plan.isPopular ? 'text-zinc-400' : 'text-zinc-500'} font-medium text-lg leading-relaxed`}>{plan.description}</p>
              </div>

              <div className="mb-12">
                <div className={`text-4xl font-black mb-2 ${plan.isPopular ? 'text-white' : 'text-black'}`}>{plan.orderLimit}</div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Deployment Access</div>
              </div>

              <ul className="space-y-6 mb-16 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start space-x-4">
                    <i className={`fa-solid fa-check mt-1 ${plan.isPopular ? 'text-blue-500' : 'text-zinc-300'}`}></i>
                    <span className={`font-bold ${plan.isPopular ? 'text-zinc-300' : 'text-zinc-700'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onLead(`Pricing Inquiry: ${plan.name}`)}
                className={`w-full py-6 rounded-full font-black text-xs uppercase tracking-widest transition-all ${plan.isPopular
                  ? 'bg-white text-zinc-950 hover:bg-zinc-200 shadow-xl'
                  : 'bg-zinc-950 text-white hover:bg-zinc-800 shadow-xl'
                  }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <p className="text-zinc-400 font-black uppercase tracking-[0.4em] text-[10px] mb-12">Universal Integration Ecosystem</p>
          <div className="flex flex-wrap justify-center gap-16 opacity-20 grayscale hover:opacity-100 transition-all duration-700">
            <i className="fa-brands fa-apple text-4xl"></i>
            <i className="fa-brands fa-google text-4xl"></i>
            <i className="fa-brands fa-microsoft text-4xl"></i>
            <i className="fa-brands fa-amazon text-4xl"></i>
            <i className="fa-brands fa-salesforce text-4xl"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
