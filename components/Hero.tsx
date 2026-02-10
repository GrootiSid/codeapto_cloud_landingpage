
import React from 'react';

interface HeroProps {
   onStart: () => void;
   onOverview: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart, onOverview }) => {
   return (
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-white">
         {/* Background Grid Pattern */}
         <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(0,111,238,0.05)_0%,_transparent_70%)] pointer-events-none"></div>

         <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
            <div className="flex flex-col items-center text-center">
               <div className="inline-flex items-center space-x-2 bg-zinc-100 border border-zinc-200 px-4 py-1.5 rounded-full mb-6 animate-fade-in shadow-sm" data-aos="fade-up">
                  <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                  <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-widest">WMS & MDM Live for Bharat</span>
               </div>

               <h1 className="text-hero text-5xl md:text-7xl lg:text-[80px] font-extrabold mb-6 tracking-tight leading-[1.05]" data-aos="fade-up" data-aos-delay="100">
                  Orchestrate Your <br className="hidden md:block" />
                  Entire Enterprise Core.
               </h1>

               <p className="max-w-2xl text-zinc-500 text-lg md:text-xl mb-10 font-medium leading-relaxed" data-aos="fade-up" data-aos-delay="200">
                  The intelligent supply chain OS for Bharat’s rising giants.
                  From MSMEs to Startups and Conglomerates, our cloud-native <strong>WMS</strong> and <strong>MDM</strong> deliver world-class automation at every scale.
               </p>

               <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-lg mx-auto">
                  <button
                     onClick={onStart}
                     className="w-full sm:w-auto bg-zinc-950 text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 glow-button"
                  >
                     Get Started
                  </button>
               </div>
            </div>

            {/* Visual Composition: Intelligent Cloud Terminal */}
            <div className="mt-16 relative max-w-6xl mx-auto group">
               <div className="absolute -inset-10 bg-blue-600/5 blur-[120px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity"></div>
               <div className="relative bg-white border border-zinc-200 rounded-[2.5rem] shadow-2xl overflow-hidden shadow-zinc-200/50">
                  <div className="flex items-center space-x-2 px-6 py-4 border-b border-zinc-100 bg-zinc-50/50">
                     <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                     <div className="flex-1 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-[-40px]">
                        Intelligent Cloud Terminal v1.2.0
                     </div>
                  </div>
                  <div className="grid grid-cols-12 h-[500px] md:h-[650px] bg-white">
                     {/* Sidebar Nav UI */}
                     <div className="col-span-12 md:col-span-3 border-r border-zinc-100 p-6 bg-zinc-50/20 hidden md:flex flex-col justify-between">
                        <div className="space-y-6">
                           <div className="flex items-center space-x-3 p-3 bg-zinc-100 rounded-xl">
                              <div className="w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/20"></div>
                              <span className="text-zinc-900 font-bold text-[11px] uppercase tracking-wider">Dashboard</span>
                           </div>
                           <div className="flex items-center space-x-3 p-3 opacity-60">
                              <i className="fa-solid fa-warehouse text-zinc-400 text-xs"></i>
                              <span className="text-zinc-500 font-bold text-[11px] uppercase tracking-wider">Inventory</span>
                           </div>
                           <div className="flex items-center space-x-3 p-3 opacity-60">
                              <i className="fa-solid fa-truck-ramp-box text-zinc-400 text-xs"></i>
                              <span className="text-zinc-500 font-bold text-[11px] uppercase tracking-wider">Shipments</span>
                           </div>
                           <div className="flex items-center space-x-3 p-3 opacity-60">
                              <i className="fa-solid fa-shield-halved text-zinc-400 text-xs"></i>
                              <span className="text-zinc-500 font-bold text-[11px] uppercase tracking-wider">Security</span>
                           </div>
                           <div className="flex items-center space-x-3 p-3 opacity-60">
                              <i className="fa-solid fa-code text-zinc-400 text-xs"></i>
                              <span className="text-zinc-500 font-bold text-[11px] uppercase tracking-wider">API Hub</span>
                           </div>
                        </div>
                        <div className="p-4 bg-zinc-100/50 rounded-2xl border border-zinc-200/50">
                           <div className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-2">Cloud Storage</div>
                           <div className="h-1.5 bg-zinc-200 rounded-full w-full mb-3">
                              <div className="h-full bg-blue-600 w-2/3 rounded-full"></div>
                           </div>
                           <div className="text-[10px] font-bold text-zinc-900">42.8 GB / 100 GB</div>
                        </div>
                     </div>

                     {/* Main Terminal UI */}
                     <div className="col-span-12 md:col-span-9 relative overflow-hidden p-8 flex flex-col">
                        <div className="flex justify-between items-start mb-12">
                           <div className="space-y-2">
                              <h2 className="text-2xl font-black text-zinc-950 tracking-tight">Enterprise Intelligence</h2>
                              <div className="flex items-center space-x-2">
                                 <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                 <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Global Node Health: 100% Operational</p>
                              </div>
                           </div>
                           <div className="flex space-x-3">
                              <div className="px-4 py-2 bg-zinc-950 text-white text-[10px] font-black rounded-xl shadow-lg border border-white/10">WMS LIVE</div>
                              <div className="px-4 py-2 bg-zinc-100 text-zinc-500 text-[10px] font-black rounded-xl border border-zinc-200">MDM CORE</div>
                           </div>
                        </div>

                        {/* Real Data & Charts Composition */}
                        <div className="grid grid-cols-12 gap-6 flex-grow">
                           <div className="col-span-12 md:col-span-8 flex flex-col space-y-6">
                              <div className="bg-zinc-50/50 border border-zinc-100 rounded-[2rem] p-8 flex-grow relative overflow-hidden group/chart flex flex-col justify-between">
                                 <div className="relative z-10 flex justify-between items-start mb-4">
                                    <div className="text-zinc-400 text-[10px] font-black uppercase tracking-widest">Operational Throughput (LTM)</div>
                                    <div className="text-blue-600 font-black text-xl">+42.8% YoY</div>
                                 </div>
                                 <div className="relative z-10 flex items-end justify-between h-40 pt-10 px-2">
                                    {[35, 55, 45, 70, 60, 85, 55, 95, 75, 88, 65, 82].map((h, i) => (
                                       <div
                                          key={i}
                                          style={{ height: `${h}%` }}
                                          className="w-full mx-0.5 md:mx-1 bg-zinc-200 group-hover/chart:bg-blue-600 transition-all duration-700 rounded-t-lg shadow-sm"
                                       ></div>
                                    ))}
                                 </div>
                              </div>
                              <div className="grid grid-cols-2 gap-6">
                                 <div className="bg-white border border-zinc-100 rounded-[2rem] p-6 shadow-sm">
                                    <div className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">Sync Latency</div>
                                    <div className="text-2xl font-black">0.82ms <span className="text-[10px] text-green-500 font-bold ml-2">EXCELLENT</span></div>
                                 </div>
                                 <div className="bg-white border border-zinc-100 rounded-[2rem] p-6 shadow-sm">
                                    <div className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">Master Records</div>
                                    <div className="text-2xl font-black">2.41M <span className="text-[10px] text-blue-500 font-bold ml-2">VERIFIED</span></div>
                                 </div>
                              </div>
                           </div>
                           <div className="col-span-12 md:col-span-4 bg-zinc-950 rounded-[2rem] p-8 text-white relative overflow-hidden flex flex-col">
                              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-3xl pointer-events-none"></div>
                              <div className="flex items-center justify-between mb-8">
                                 <h3 className="text-xl font-black tracking-tight">Active Logs</h3>
                                 <i className="fa-solid fa-terminal text-zinc-700 text-sm"></i>
                              </div>
                              <div className="space-y-4 font-mono text-[10px] opacity-80 flex-grow">
                                 <div className="flex items-start space-x-3">
                                    <span className="text-green-400 shrink-0">[200 OK]</span>
                                    <span>Node-ASIA-SOUTH Synchronized successfully.</span>
                                 </div>
                                 <div className="flex items-start space-x-3">
                                    <span className="text-blue-400 shrink-0">[SCM_WMS]</span>
                                    <span>Picking Wave #8841 Initiated: 1240 SKUs.</span>
                                 </div>
                                 <div className="flex items-start space-x-3 opacity-40">
                                    <span className="text-zinc-500 shrink-0">[AUTO]</span>
                                    <span>Diverter-3 Vibration Stabilized.</span>
                                 </div>
                                 <div className="flex items-start space-x-3">
                                    <span className="text-green-400 shrink-0">[200 OK]</span>
                                    <span>MDM Master Record 0xFA92 Updated.</span>
                                 </div>
                                 <div className="flex items-start space-x-3">
                                    <span className="text-purple-400 shrink-0">[WEB_HOOK]</span>
                                    <span>ERP Callback Received: SAP S/4HANA.</span>
                                 </div>
                              </div>
                              <div className="mt-8 pt-8 border-t border-white/5">
                                 <div className="flex justify-between items-center mb-4">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Security Clearance</div>
                                    <div className="text-[10px] font-bold text-green-500">LEVEL 4</div>
                                 </div>
                                 <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-white w-full animate-shimmer"></div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Hero;
