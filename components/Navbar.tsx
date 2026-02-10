
import React, { useState, useEffect } from 'react';
import { SOLUTIONS } from '../constants';
import LeadForm from './LeadForm';
import ComingSoon from './ComingSoon';

interface NavbarProps {
  onHomeClick: () => void;
  onNavigate: (id: string) => void;
  onRequestDemo: (title?: string) => void;
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ onHomeClick, onNavigate, onRequestDemo, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [formTitle, setFormTitle] = useState('');

  const openInquiry = (title: string) => {
    setFormTitle(title);
    setShowForm(true);
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    onHomeClick();
    setIsOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-[5000] bg-zinc-50/90 backdrop-blur-md border-b border-zinc-200 h-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo - Premium Home Button */}
            <div className="flex items-center group cursor-pointer" onClick={handleLogoClick}>
              <img src="/logo.png" alt="CodeApto" className="max-h-50 max-w-56 w-160" />
            </div>

            <div className="hidden lg:flex items-center space-x-12">
              <div className="relative group">
                <button
                  onClick={() => onNavigate('solutions')}
                  className={`text-sm font-extrabold uppercase tracking-widest transition-colors flex items-center space-x-2 py-2 ${activeSection === 'solutions' ? 'text-blue-600' : 'text-zinc-900 hover:text-zinc-950'}`}
                >
                  <span>Modules</span>
                  <i className={`fa-solid fa-chevron-down text-[8px] opacity-40 group-hover:rotate-180 transition-transform ${activeSection === 'solutions' ? 'text-blue-600' : ''}`}></i>
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[640px] opacity-0 invisible group-hover:opacity-100 group-hover:visible pt-6 transition-all duration-300">
                  <div className="bg-white border border-zinc-100 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] p-8 grid grid-cols-2 gap-4">
                    {SOLUTIONS.map(sol => (
                      <button
                        key={sol.id}
                        onClick={() => { onNavigate('solutions'); }}
                        className="group/item flex items-start space-x-4 p-4 rounded-3xl hover:bg-zinc-50 transition-all border border-transparent hover:border-zinc-100 text-left"
                      >
                        <div className="w-11 h-11 rounded-2xl bg-zinc-50 text-zinc-400 group-hover/item:bg-zinc-950 group-hover/item:text-white flex items-center justify-center transition-all shadow-sm">
                          <i className={`fa-solid ${sol.icon}`}></i>
                        </div>
                        <div className="pt-1">
                          <div className="font-bold text-zinc-950 text-sm tracking-tight">{sol.title.split(':')[0]}</div>
                          <div className="text-[9px] text-zinc-400 mt-0.5 uppercase font-bold tracking-widest">Enterprise Orchestration</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>


              <button
                onClick={() => onNavigate('pricing')}
                className={`text-sm font-extrabold uppercase tracking-widest transition-colors py-2 ${activeSection === 'pricing' ? 'text-blue-600' : 'text-zinc-900 hover:text-zinc-950'}`}
              >
                Pricing
              </button>
              <button
                onClick={() => onNavigate('blog')}
                className={`text-sm font-extrabold uppercase tracking-widest transition-colors py-2 ${activeSection === 'blog' ? 'text-blue-600' : 'text-zinc-900 hover:text-zinc-950'}`}
              >
                Blog
              </button>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <button
                onClick={() => setShowComingSoon(true)}
                className="text-[11px] font-bold text-zinc-500 hover:text-zinc-950 uppercase tracking-widest transition-colors"
              >
                Coming Soon(Sign In)
              </button>
              <button
                onClick={() => onRequestDemo()}
                className="bg-zinc-950 text-white px-9 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 glow-button"
              >
                Request Demo
              </button>
            </div>

            <button className="lg:hidden p-2 text-zinc-950 relative z-[1001]" onClick={() => setIsOpen(!isOpen)}>
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>

      </nav>

      {/* Mobile Menu - Moved outside nav to escape backdrop-filter stacking context */}
      <div className={`lg:hidden fixed inset-0 bg-white z-[999] pt-28 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="px-8 flex flex-col space-y-6 h-full overflow-y-auto pb-20">
          <button onClick={handleLogoClick} className="text-zinc-950 font-black text-4xl tracking-tighter text-left border-b border-zinc-100 pb-4">Home</button>
          <button onClick={() => { onNavigate('solutions'); setIsOpen(false); }} className="text-zinc-950 font-black text-4xl tracking-tighter text-left border-b border-zinc-100 pb-4">Modules</button>

          <button onClick={() => { onNavigate('pricing'); setIsOpen(false); }} className="text-zinc-950 font-black text-4xl tracking-tighter text-left border-b border-zinc-100 pb-4">Pricing</button>
          <button onClick={() => { onNavigate('blog'); setIsOpen(false); }} className="text-zinc-950 font-black text-4xl tracking-tighter text-left border-b border-zinc-100 pb-4">Blog</button>

          <div className="pt-6 space-y-4">
            <button onClick={() => { setShowComingSoon(true); setIsOpen(false); }} className="w-full text-zinc-500 font-bold uppercase tracking-widest text-xs text-left py-3">Sign In</button>
            <button onClick={() => onRequestDemo()} className="w-full bg-zinc-950 text-white py-6 rounded-3xl font-black text-lg uppercase tracking-widest shadow-2xl">Request Demo</button>
          </div>
        </div>
      </div>
      {showForm && <LeadForm title={formTitle} onClose={() => setShowForm(false)} />}
      {showComingSoon && <ComingSoon onClose={() => setShowComingSoon(false)} />}
    </>
  );
};

export default Navbar;
