
import React from 'react';

interface ComingSoonProps {
    onClose: () => void;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ onClose }) => {
    return (
        <div className="fixed top-20 inset-x-0 bottom-0 z-[2000] flex items-start justify-center p-4 pt-[50px] bg-zinc-950/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl md:rounded-3xl w-full max-w-[600px] shadow-2xl animate-scale-in border border-zinc-100 flex flex-col relative overflow-hidden h-auto shrink-0">

                {/* Close Button */}
                <div className="absolute top-4 right-4 z-30">
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-950 transition-all"
                    >
                        <i className="fa-solid fa-xmark text-sm"></i>
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col items-center justify-center text-center relative">

                    {/* Background Decoration */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none"></div>

                    <div className="relative z-10 w-full max-w-md mx-auto">
                        {/* Icon */}
                        <div className="w-12 h-12 bg-zinc-950 text-white rounded-xl flex items-center justify-center text-xl mb-5 shadow-lg shadow-zinc-200 mx-auto transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <i className="fa-solid fa-rocket"></i>
                        </div>

                        {/* Heading */}
                        <h2 className="text-2xl md:text-3xl font-black text-zinc-950 mb-2 tracking-tighter leading-tight">
                            Coming Soon
                        </h2>

                        {/* Subheading */}
                        <p className="text-sm text-zinc-500 font-medium mb-6 leading-relaxed">
                            We're architecting a new standard for this module.
                            <br className="hidden md:block" /> Stay tuned for the enterprise release.
                        </p>

                        {/* Status Badge */}
                        <div className="inline-flex items-center space-x-2 bg-zinc-50 border border-zinc-100 px-3 py-1 rounded-full mb-6">
                            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.5)]"></span>
                            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">In Development</span>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-3 gap-2 mb-6 text-left w-full">
                            <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100 hover:border-zinc-200 transition-colors group">
                                <i className="fa-solid fa-fingerprint text-zinc-400 group-hover:text-zinc-950 mb-1.5 text-sm transition-colors"></i>
                                <h4 className="text-[8px] font-black uppercase tracking-widest text-zinc-900 mb-0.5">Zero-Trust</h4>
                            </div>
                            <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100 hover:border-zinc-200 transition-colors group">
                                <i className="fa-solid fa-shield-halved text-zinc-400 group-hover:text-zinc-950 mb-1.5 text-sm transition-colors"></i>
                                <h4 className="text-[8px] font-black uppercase tracking-widest text-zinc-900 mb-0.5">Sovereign</h4>
                            </div>
                            <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100 hover:border-zinc-200 transition-colors group">
                                <i className="fa-solid fa-bolt text-zinc-400 group-hover:text-zinc-950 mb-1.5 text-sm transition-colors"></i>
                                <h4 className="text-[8px] font-black uppercase tracking-widest text-zinc-900 mb-0.5">Real-Time</h4>
                            </div>
                        </div>

                        {/* CTA */}
                        <button
                            onClick={onClose}
                            className="bg-zinc-950 text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-widest text-[9px] hover:bg-zinc-800 transition-all shadow-lg hover:-translate-y-0.5"
                        >
                            Return to Platform
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComingSoon;
