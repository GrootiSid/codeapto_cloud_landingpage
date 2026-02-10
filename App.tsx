

import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Solutions from './components/Solutions';
import Integrations from './components/Integrations';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import LeadForm from './components/LeadForm';
import RequestDemo from './components/RequestDemo';
import BlogList from './components/BlogList';
import BlogPostView from './components/BlogPost';
import SolutionLanding from './components/SolutionLanding';
import { Solution, BlogPost } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'solution' | 'platform_vision' | 'blog' | 'blog_post'>('home');
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showRequestDemo, setShowRequestDemo] = useState(false);
  const [leadFormTitle, setLeadFormTitle] = useState('Executive Strategic Briefing');
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true,
      offset: 100,
    });
  }, []);

  useEffect(() => {
    if (currentView === 'blog' || currentView === 'blog_post') {
      setActiveSection('blog');
    } else if (currentView === 'home') {
      // Default to home section behavior
    }
    window.scrollTo(0, 0);
  }, [currentView]);

  const openLeadForm = (title: string) => {
    setLeadFormTitle(title);
    setShowLeadForm(true);
  };

  const [demoTitle, setDemoTitle] = useState('Schedule Platform Demo');

  const openRequestDemo = (title?: string) => {
    if (title) setDemoTitle(title);
    else setDemoTitle('Schedule Platform Demo');
    setShowRequestDemo(true);
  };

  const handleSelectSolution = (sol: Solution) => {
    setSelectedSolution(sol);
    setCurrentView('solution');
    setActiveSection('solutions');
  };

  const handleSelectBlogPost = (post: BlogPost) => {
    setSelectedBlogPost(post);
    setCurrentView('blog_post');
    setActiveSection('blog');
  };

  const handleHome = () => {
    setCurrentView('home');
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDashboard = () => {
    setCurrentView('home');
    setActiveSection('home');
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    if (id === 'blog') {
      setCurrentView('blog');
      return;
    }

    if (currentView !== 'home') {
      setCurrentView('home');
      // Delay allows React to render home before scrolling
      setTimeout(() => performScroll(id), 150);
    } else {
      performScroll(id);
    }
  };

  const performScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100; // Account for sticky navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (currentView === 'blog') {
    return (
      <div className="bg-white min-h-screen relative">
        <Navbar
          onHomeClick={handleHome}
          onNavigate={scrollToSection}
          onRequestDemo={openRequestDemo}
          activeSection="blog"
        />
        <BlogList
          onSelectPost={handleSelectBlogPost}
          onBack={handleDashboard}
        />
        <Footer
          onNavigate={scrollToSection}
          onLead={(title) => openLeadForm(title)}
          onHome={handleHome}
        />
        {showLeadForm && <LeadForm title={leadFormTitle} onClose={() => setShowLeadForm(false)} />}
      </div>
    );
  }

  if (currentView === 'blog_post' && selectedBlogPost) {
    return (
      <div className="bg-white min-h-screen relative">
        <Navbar
          onHomeClick={handleHome}
          onNavigate={scrollToSection}
          onRequestDemo={openRequestDemo}
          activeSection="blog"
        />
        <BlogPostView
          post={selectedBlogPost}
          onBack={() => setCurrentView('blog')}
          onRequestDemo={openRequestDemo}
        />
        <Footer
          onNavigate={scrollToSection}
          onLead={(title) => openLeadForm(title)}
          onHome={handleHome}
        />
        {showLeadForm && <LeadForm title={leadFormTitle} onClose={() => setShowLeadForm(false)} />}
      </div>
    );
  }



  if (currentView === 'solution' && selectedSolution) {
    return (
      <div className="bg-white min-h-screen relative">
        <Navbar
          onHomeClick={handleHome}
          onNavigate={scrollToSection}
          onRequestDemo={openRequestDemo}
          activeSection="solutions"
        />
        <SolutionLanding
          solution={selectedSolution}
          onBack={handleDashboard}
          onRequestDemo={openRequestDemo}
        />
        <Footer
          onNavigate={scrollToSection}
          onLead={(title) => openLeadForm(title)}
          onHome={handleHome}
        />
        {showLeadForm && <LeadForm title={leadFormTitle} onClose={() => setShowLeadForm(false)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white relative">
      <Navbar
        onHomeClick={handleHome}
        onNavigate={scrollToSection}
        onRequestDemo={openRequestDemo}
        activeSection={activeSection}
      />
      <main className="relative">
        <Hero
          onStart={() => scrollToSection('solutions')}
          onOverview={handleHome}
        />

        {/* Stats Overlay with specific spacing to align with scroll behavior */}
        <div className="relative -mt-16 md:-mt-32 z-20 max-w-[1440px] mx-auto px-4 sm:px-10">
          <div className="bg-white rounded-[2rem] md:rounded-[4rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] overflow-hidden border border-zinc-50">
            <Stats />
          </div>
        </div>

        <Solutions onSelectSolution={handleSelectSolution} />

        <section className="py-16 md:py-24 bg-zinc-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,111,238,0.03)_0%,_transparent_70%)] pointer-events-none"></div>
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div className="relative">
                <div className="absolute -inset-20 bg-white/5 blur-[150px] rounded-full"></div>
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                  alt="Strategic Operations"
                  className="relative rounded-[3rem] md:rounded-[4rem] w-full h-[400px] md:h-[550px] object-cover grayscale opacity-60 border border-zinc-800 shadow-3xl"
                />
                <div className="absolute -bottom-10 right-0 md:right-10 bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] max-w-[280px] md:max-w-sm border border-zinc-100">
                  <div className="flex items-center space-x-6 mb-5">
                    <div className="bg-zinc-950 text-white w-20 h-20 rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl shadow-zinc-200">
                      <i className="fa-solid fa-chart-line"></i>
                    </div>
                    <span className="font-black text-zinc-950 text-5xl tracking-tighter">+28%</span>
                  </div>
                  <p className="text-zinc-500 text-[11px] font-black uppercase tracking-[0.3em] leading-relaxed">Optimization Impact for Early Adopters</p>
                </div>
              </div>
              <div>
                <h2 className="text-zinc-600 font-bold uppercase tracking-[0.5em] text-[10px] mb-8 md:mb-12">Strategic Impact</h2>
                <h3 className="text-white text-5xl md:text-7xl font-black mb-10 md:mb-14 tracking-tighter leading-[0.9] md:leading-[0.85]">Beyond Software. <br /> Total Orchestration.</h3>
                <div className="space-y-12 md:space-y-20">
                  {[
                    { t: "Bharat-Native Scale", d: "Built for the diversity of Bharat’s logistics. From MSME clusters to multinational hubs, scale seamlessly with localized logic." },
                    { t: "Unified Core Integrity", d: "Zero data silos. Our Master Data hub synchronizes your entire identity across SCM, ERP, and CRM instantly." },
                    { t: "Autonomous Intelligence", d: "Deploy AI agents into your workflows. Reduce warehouse bottlenecks by 65% through real-time predictive slotting." }
                  ].map((item, i) => (
                    <div key={i} className="group cursor-pointer" onClick={() => openLeadForm(`Strategy Deep Dive: ${item.t}`)}>
                      <h4 className="text-3xl font-black text-white mb-5 flex items-center tracking-tight transition-all duration-500 group-hover:text-blue-500 group-hover:translate-x-2">
                        <span className="w-1.5 h-10 bg-zinc-800 mr-8 rounded-full transition-all group-hover:bg-blue-600 group-hover:h-14"></span>
                        {item.t}
                      </h4>
                      <p className="text-zinc-500 pl-10 text-xl font-medium leading-relaxed max-w-xl">{item.d}</p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => openLeadForm("Initialize Executive Strategic Partnership Session")}
                  className="mt-24 bg-white text-zinc-950 px-16 py-7 rounded-full font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all shadow-2xl shadow-white/5"
                >
                  Initialize Strategy Session
                </button>
              </div>
            </div>
          </div>
        </section>

        <Integrations onLead={(title) => openLeadForm(title)} />

        <section id="platform" className="py-16 md:py-24 bg-white border-y border-zinc-50 scroll-mt-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
            <div className="text-center mb-12 md:mb-20">
              <h2 className="text-hero text-5xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-8 tracking-tighter leading-[0.95] md:leading-[0.9]">Sovereign <br className="md:hidden" /> Architecture</h2>
              <p className="text-zinc-500 text-lg md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">The world's most resilient cloud OS for high-velocity enterprise commerce.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
              <div className="p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] bg-zinc-50/50 border border-zinc-100 hover:border-zinc-300 hover:bg-white transition-all duration-700 group shadow-sm hover:shadow-2xl">
                <i className="fa-solid fa-cloud-bolt text-5xl md:text-6xl text-zinc-200 group-hover:text-blue-600 mb-8 md:mb-12 transition-all duration-500 transform group-hover:-translate-y-2"></i>
                <h5 className="font-black text-2xl md:text-3xl mb-4 md:mb-6 tracking-tight uppercase">Multi-Cloud Mesh</h5>
                <p className="text-zinc-500 leading-relaxed font-medium text-base md:text-lg">Real-time failover across AWS, Azure, and Google Cloud with absolute 99.99% uptime SLA.</p>
              </div>
              <div className="p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] bg-zinc-50/50 border border-zinc-100 hover:border-zinc-300 hover:bg-white transition-all duration-700 group shadow-sm hover:shadow-2xl">
                <i className="fa-solid fa-shield-halved text-5xl md:text-6xl text-zinc-200 group-hover:text-zinc-950 mb-8 md:mb-12 transition-all duration-500 transform group-hover:-translate-y-2"></i>
                <h5 className="font-black text-2xl md:text-3xl mb-4 md:mb-6 tracking-tight uppercase">Zero-Trust Auth</h5>
                <p className="text-zinc-500 leading-relaxed font-medium text-base md:text-lg">Enterprise data residency compliance with SOC2 Type II and Bharat-local encryption standards.</p>
              </div>
              <div className="p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] bg-zinc-50/50 border border-zinc-100 hover:border-zinc-300 hover:bg-white transition-all duration-700 group shadow-sm hover:shadow-2xl">
                <i className="fa-solid fa-microchip text-5xl md:text-6xl text-zinc-200 group-hover:text-indigo-600 mb-8 md:mb-12 transition-all duration-500 transform group-hover:-translate-y-2"></i>
                <h5 className="font-black text-2xl md:text-3xl mb-4 md:mb-6 tracking-tight uppercase">Edge Intelligence</h5>
                <p className="text-zinc-500 leading-relaxed font-medium text-base md:text-lg">Local processing nodes for sub-10ms response times in your high-velocity warehouse facilities.</p>
              </div>
            </div>
          </div>
        </section>

        <Pricing onLead={(title) => openLeadForm(title)} />

        {/* Global CTA Section with fully functional Activate Genesis & Dev Docs buttons */}
        <section className="py-20 md:py-32 bg-white text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,111,238,0.03)_0%,_transparent_70%)] pointer-events-none"></div>
          <div className="max-w-5xl mx-auto relative z-10">
            <h2 className="text-hero text-5xl md:text-8xl lg:text-[140px] font-black mb-10 md:mb-20 tracking-tighter leading-[0.9] md:leading-[0.8]">
              Future Ready. <br />
              <span className="italic font-light text-zinc-400">Scale Ready.</span>
            </h2>
            <p className="text-xl md:text-3xl text-zinc-500 mb-12 md:mb-24 font-medium leading-relaxed max-w-3xl mx-auto">
              Sovereign deployment modules for every layer of Bharat's growth.
              Let’s orchestrate your success on a global foundation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-10">
              <button
                onClick={() => openLeadForm("Activate Genesis Sovereign Access Request")}
                className="w-full sm:w-auto bg-zinc-950 text-white px-10 md:px-20 py-6 md:py-8 rounded-full text-lg md:text-2xl font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] glow-button"
              >
                Activate Genesis
              </button>
              <button
                onClick={() => openLeadForm("Developer Documentation & API Sandbox Access")}
                className="w-full sm:w-auto bg-white border-2 border-zinc-200 text-zinc-950 px-10 md:px-20 py-6 md:py-8 rounded-full text-lg md:text-2xl font-black uppercase tracking-widest hover:bg-zinc-50 transition-all"
              >
                Developer Docs
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer
        onNavigate={scrollToSection}
        onLead={(title) => openLeadForm(title)}
        onHome={handleHome}
      />
      {showLeadForm && <LeadForm title={leadFormTitle} onClose={() => setShowLeadForm(false)} />}
      {showRequestDemo && <RequestDemo onClose={() => setShowRequestDemo(false)} title={demoTitle} />}
    </div>
  );
};

export default App;
