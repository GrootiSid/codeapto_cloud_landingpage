
import React from 'react';
import { Solution } from '../types';

interface SolutionLandingProps {
  solution: Solution;
  onBack: () => void;
  onRequestDemo: (title?: string) => void;
}

const SolutionLanding: React.FC<SolutionLandingProps> = ({ solution, onBack, onRequestDemo }) => {
  const isRoadmap = solution.id === 'financial-excellence' || solution.id === 'hcm';

  const openWhatsApp = () => {
    window.open(`https://wa.me/917667241040?text=Hi, I am interested in CodeApto ${solution.title.split(':')[0]} solution.`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 animate-fade-in pt-[50px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
        <button onClick={onBack} className="mb-12 group inline-flex items-center space-x-3 text-zinc-400 font-bold uppercase tracking-widest text-[11px] hover:text-zinc-950 transition-all">
          <i className="fa-solid fa-arrow-left-long group-hover:-translate-x-2 transition-transform"></i>
          <span>Back to Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <div className="inline-flex items-center space-x-2 bg-zinc-100 border border-zinc-200 text-zinc-600 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-10">
              {isRoadmap ? 'Engineering Phase' : 'Production Release: v1.0'}
            </div>
            <h1 className="text-hero text-6xl md:text-8xl font-extrabold mb-10 tracking-tight leading-[1]">{solution.title.split(':')[0]}</h1>
            <p className="text-xl md:text-2xl text-zinc-500 leading-relaxed font-medium mb-12 max-w-xl">{solution.longDescription}</p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button onClick={() => onRequestDemo(`Solution Briefing: ${solution.title}`)} className="w-full sm:w-auto bg-zinc-950 text-white px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200">
                Request Briefing
              </button>
              <button onClick={openWhatsApp} className="w-full sm:w-auto bg-white border border-zinc-200 text-zinc-950 px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all">
                Talk to SCM Expert
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600/5 blur-[120px] rounded-full"></div>
            <img
              src={solution.heroImage}
              className="relative rounded-[3rem] w-full h-[500px] object-cover border border-zinc-200 grayscale shadow-2xl shadow-zinc-200/50"
              alt={solution.title}
            />
          </div>
        </div>

        {/* Benefits Display with Fixed Layouts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
          {solution.enterpriseBenefits.map((benefit, i) => (
            <div key={i} className="bg-white border border-zinc-100 p-12 rounded-[2.5rem] flex flex-col justify-center items-center text-center hover:border-blue-200 hover:shadow-2xl transition-all duration-500">
              <div className="text-zinc-950 text-5xl font-extrabold mb-4 tracking-tight">
                {benefit.value}
              </div>
              <div className="text-zinc-400 font-bold uppercase tracking-widest text-[10px]">
                {benefit.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deep Architecture Grid */}
      <section className="py-40 bg-zinc-950 text-white rounded-t-[4rem]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-extrabold mb-6 tracking-tight">Deep Architecture</h2>
            <p className="text-zinc-500 text-xl font-medium max-w-2xl mx-auto">Engineered for Bharat’s complex markets, deployed with world-class integrity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {solution.topFeatures.map((feat, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 p-12 rounded-[3rem] hover:border-zinc-600 transition-all group min-h-[400px] flex flex-col">
                <div className="w-12 h-12 bg-white text-zinc-950 rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:rotate-6 transition-transform">
                  <i className={`fa-solid ${solution.icon} text-lg`}></i>
                </div>
                <h3 className="text-3xl font-extrabold mb-6 tracking-tight leading-tight">{feat.feature}</h3>
                <p className="text-zinc-400 text-lg leading-relaxed font-medium flex-grow">{feat.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-40 text-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>
            <h2 className="text-5xl font-extrabold mb-12 tracking-tight relative z-10">Deploy the Future.</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 relative z-10">
              <button onClick={() => onRequestDemo(`Solution Briefing: ${solution.title}`)} className="w-full sm:w-auto bg-white text-zinc-950 px-16 py-7 rounded-full text-xl font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all">
                Request Solution Briefing
              </button>
              <button onClick={openWhatsApp} className="w-full sm:w-auto bg-zinc-900 border border-zinc-800 text-white px-16 py-7 rounded-full text-xl font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all">
                Contact SCM Expert
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionLanding;
