import React from 'react';

interface PlatformVisionProps {
    onBack: () => void;
    onRequestDemo: () => void;
}

const PlatformVision: React.FC<PlatformVisionProps> = ({ onBack, onRequestDemo }) => {
    return (
        <div className="min-h-screen bg-white text-zinc-950 animate-fade-in pt-32 lg:pt-40">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
                <button onClick={onBack} className="mb-12 group inline-flex items-center space-x-3 text-zinc-400 font-bold uppercase tracking-widest text-[11px] hover:text-zinc-950 transition-all">
                    <i className="fa-solid fa-arrow-left-long group-hover:-translate-x-2 transition-transform"></i>
                    <span>Back to Dashboard</span>
                </button>

                <div className="relative mb-16 md:mb-24">
                    <div className="absolute -top-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-blue-100/50 blur-[80px] md:blur-[100px] rounded-full mix-blend-multiply filter opacity-70 animate-blob"></div>
                    <div className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 bg-purple-100/50 blur-[80px] md:blur-[100px] rounded-full mix-blend-multiply filter opacity-70 animate-blob animation-delay-2000"></div>
                    <div className="relative">
                        <h1 className="text-hero text-5xl md:text-[100px] font-black mb-6 md:mb-10 tracking-tighter leading-[0.9] text-center">
                            The Platform <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Vision 2030</span>
                        </h1>
                        <p className="text-xl md:text-3xl text-zinc-500 leading-relaxed font-medium mb-8 md:mb-12 max-w-4xl mx-auto text-center">
                            We are building the sovereign operating system for the next generation of global commerce.
                            Beyond software—a unified digital nervous system.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-20 md:mb-32">
                    {[
                        { title: "Sovereignty First", icon: "fa-shield-cat", desc: "Data residency and operational independence at the core. Your infrastructure, your rules." },
                        { title: "AI Native", icon: "fa-brain-circuit", desc: "Autonomous agents deeply embedded in every workflow, from warehouse slotting to predictive procurement." },
                        { title: "Unified Mesh", icon: "fa-circle-nodes", desc: "Dissolving silos between ERP, WMS, and CRM. One single source of truth for the entire enterprise." }
                    ].map((item, i) => (
                        <div key={i} className="bg-zinc-50 border border-zinc-100 p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white border border-zinc-100 rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-xl md:text-2xl text-blue-600 shadow-sm">
                                <i className={`fa-solid ${item.icon}`}></i>
                            </div>
                            <h3 className="text-xl md:text-2xl font-black mb-3 md:mb-4 uppercase tracking-tight">{item.title}</h3>
                            <p className="text-zinc-500 font-medium leading-relaxed text-sm md:text-base">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Manifesto Section */}
                <div className="bg-zinc-950 text-white rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 relative overflow-hidden mb-20 md:mb-32">
                    <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/10 blur-[80px] md:blur-[150px] rounded-full"></div>
                    <div className="relative z-10 max-w-4xl">
                        <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-12 tracking-tight leading-tight">
                            "The era of fragmented enterprise software is over. We are entering the age of Orchestration."
                        </h2>
                        <div className="flex flex-col space-y-6 md:space-y-8 text-base md:text-xl text-zinc-400 leading-relaxed font-medium">
                            <p>
                                Current enterprise ecosystems are brittle. They effectively penalize scale with complexity.
                                CodeApto was born from a singular obsession: to reverse this entropy.
                            </p>
                            <p>
                                Our vision is not just to build better tools, but to create a self-healing, self-optimizing
                                commercial fabric that grows stronger as it scales.
                            </p>
                        </div>
                        <div className="mt-10 md:mt-16">
                            <button onClick={onRequestDemo} className="bg-white text-zinc-950 px-8 md:px-12 py-4 md:py-5 rounded-full text-xs md:text-sm font-black uppercase tracking-widest hover:bg-zinc-200 transition-all w-full md:w-auto">
                                Join the Visionary Council
                            </button>
                        </div>
                    </div>
                </div>

                <div className="text-center mb-32">
                    <h3 className="text-zinc-400 font-bold uppercase tracking-[0.5em] text-sm mb-8">Strategic Roadmap</h3>
                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
                        {["Q3 2025: Genesis Core", "Q4 2025: Neural SCM", "Q1 2026: Global Mesh", "2027+: Autonomous Enterprise"].map((milestone, i) => (
                            <div key={i} className={`p-6 rounded-2xl border ${i === 1 ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-white border-zinc-100 text-zinc-400'} font-bold text-sm uppercase tracking-wide`}>
                                {milestone}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PlatformVision;
