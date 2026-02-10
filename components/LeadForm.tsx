

import React, { useState, useEffect } from 'react';
import CustomSelect from './CustomSelect';

interface LeadFormProps {
  onClose: () => void;
  title: string;
}

type FormStep = 'PROFILE' | 'PROCESSING' | 'SUCCESS' | 'ERROR';

const LeadForm: React.FC<LeadFormProps> = ({ onClose, title }) => {
  const [step, setStep] = useState<FormStep>('PROFILE');
  const [progress, setProgress] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: 'Hyper-Growth (Series B+)',
    initiative: 'WMS Optimization',
    notes: '',
  });

  // W3Forms Access Key - Replace with your actual key
  const W3FORMS_ACCESS_KEY = '85110650-3c0f-4532-a513-c1de8ffaf6b1';

  useEffect(() => {
    if (step === 'PROCESSING') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1.5;
        });
      }, 25);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('PROCESSING');
    setProgress(0);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: W3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          organization: formData.organization,
          initiative: formData.initiative,
          notes: formData.notes,
          form_type: title,
          subject: `${title} - ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Wait for progress to complete
        setTimeout(() => setStep('SUCCESS'), 2500);
      } else {
        setStep('ERROR');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStep('ERROR');
    }
  };

  const isDevDocs = title.toLowerCase().includes('docs') || title.toLowerCase().includes('developer');
  const isStrategy = title.toLowerCase().includes('strategy');

  return (
    <div className="fixed top-24 md:top-32 inset-x-0 bottom-0 z-[2000] flex items-center justify-center p-4 md:p-8 bg-zinc-950/40 backdrop-blur-3xl animate-fade-in">
      <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] w-full max-w-6xl overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)] flex flex-col lg:flex-row animate-scale-in border border-white/20 h-auto max-h-[calc(100vh-140px)] md:max-h-[850px]">

        {/* Left Pane - Branding & Value Props */}
        <div className="hidden lg:flex bg-zinc-100 p-8 lg:p-12 text-zinc-950 lg:w-2/5 flex-col justify-between relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] pointer-events-none"></div>

          <div className="relative z-10 flex-1 flex flex-col justify-center">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <img src="/onlyLogo.png" alt="CodeApto" className="h-14 w-auto" />
            </div>

            <div className="space-y-3 mb-8">
              <h3 className="text-2xl lg:text-3xl xl:text-4xl font-extrabold tracking-tight leading-[0.95] whitespace-nowrap">
                {isDevDocs ? 'Provisioning Developer Nodes' : isStrategy ? 'Strategic Alignment' : 'Executive Gateway'}
              </h3>
              <p className="text-zinc-600 font-medium text-sm lg:text-base leading-relaxed max-w-sm">
                {isDevDocs
                  ? 'Access the CodeApto SDK ecosystem. Private GraphQL endpoints and real-time SCM webhooks.'
                  : 'Collaborate with senior architects to deploy autonomous intelligence across your global operations.'}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                  <i className="fa-solid fa-fingerprint text-sm"></i>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-950 mb-0.5">Zero-Trust Auth</div>
                  <div className="text-[11px] text-zinc-500 font-medium">Single Sign-On (SSO) Ready Implementation</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                  <i className="fa-solid fa-microchip text-sm"></i>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-950 mb-0.5">Compute Allocation</div>
                  <div className="text-[11px] text-zinc-500 font-medium">Dedicated Genesis Sandbox Provisioning</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-zinc-200 mt-auto">
            <div className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.4em] mb-4">Certified Enterprise Backbone</div>
            <div className="flex space-x-5 opacity-40 hover:opacity-100 transition-all duration-700">
              <i className="fa-brands fa-microsoft text-lg"></i>
              <i className="fa-brands fa-aws text-lg"></i>
              <i className="fa-brands fa-google text-lg"></i>
              <i className="fa-brands fa-apple text-lg"></i>
            </div>
          </div>
        </div>

        {/* Right Pane - Form & Interaction */}
        <div className="flex-1 relative bg-white flex flex-col h-full overflow-hidden">
          <div className="absolute top-0 right-0 p-4 md:p-10 z-30">
            <button
              onClick={onClose}
              className="w-8 h-8 md:w-14 md:h-14 rounded-full hover:bg-zinc-50 flex items-center justify-center text-zinc-300 hover:text-zinc-950 transition-all border border-transparent hover:border-zinc-100"
            >
              <i className="fa-solid fa-xmark text-lg md:text-2xl"></i>
            </button>
          </div>

          <div className="flex-1 overflow-hidden p-3 md:p-12 lg:p-20 flex flex-col justify-center">


            {step === 'PROFILE' && (
              <div className="animate-fade-in-up">
                <div className="mb-2 md:mb-10">
                  <h4 className="text-xl md:text-3xl lg:text-4xl font-black text-zinc-950 mb-1 md:mb-3 tracking-tighter">{title}</h4>
                  <div className="flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    <p className="text-zinc-400 font-bold uppercase tracking-widest text-[8px] md:text-[9px]">Secure Genesis Session Active</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2 md:space-y-6">
                  <div className="grid grid-cols-2 gap-2 md:gap-6">
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[8px] md:text-[9px] font-black text-zinc-400 uppercase tracking-[0.3em] ml-1">Identity</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-50 border border-zinc-100 rounded-lg md:rounded-2xl px-3 py-2 md:px-8 md:py-5 focus:ring-4 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-xs md:text-lg"
                        placeholder="Full Name"
                      />
                    </div>
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[8px] md:text-[9px] font-black text-zinc-400 uppercase tracking-[0.3em] ml-1">Email</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-50 border border-zinc-100 rounded-lg md:rounded-2xl px-3 py-2 md:px-8 md:py-5 focus:ring-4 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-xs md:text-lg"
                        placeholder="name@corp.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6">
                    <CustomSelect
                      label="Organization Scope"
                      name="organization"
                      value={formData.organization}
                      options={[
                        'Hyper-Growth (Series B+)',
                        'Mid-Market Operations',
                        'Fortune 500 Global Hub',
                        'Government/Public Agency'
                      ]}
                      onChange={handleInputChange}
                    />
                    <CustomSelect
                      label="Strategic Initiative"
                      name="initiative"
                      value={formData.initiative}
                      options={[
                        'WMS Optimization',
                        'MDM Consolidation',
                        'Omnichannel Expansion',
                        'Legacy Modernization'
                      ]}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <label className="text-[8px] md:text-[9px] font-black text-zinc-400 uppercase tracking-[0.3em] ml-1">Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={2}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg md:rounded-2xl px-3 py-2 md:px-6 md:py-3.5 focus:ring-4 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-xs md:text-base resize-none"
                      placeholder="Requirements..."
                    />
                  </div>

                  <div className="pt-2 md:pt-6">
                    <button type="submit" className="w-full bg-zinc-950 text-white py-3 md:py-5 rounded-xl md:rounded-[2rem] font-black text-[10px] md:text-xs uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.15)] glow-button">
                      Initialize
                    </button>
                    <p className="text-center text-[7px] md:text-[9px] text-zinc-400 mt-2 md:mt-6 font-bold uppercase tracking-[0.4em] max-w-xs mx-auto leading-relaxed">
                      Access is subject to CodeApto's sovereign governance framework.
                    </p>
                  </div>
                </form>
              </div>
            )}

            {step === 'PROCESSING' && (
              <div className="text-center animate-fade-in flex flex-col items-center">
                <div className="relative mb-6 md:mb-20">
                  <div className="w-24 h-24 md:w-40 md:h-40 border-8 border-zinc-50 rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center font-black text-2xl md:text-4xl text-zinc-950 tracking-tighter">
                    {Math.floor(progress)}%
                  </div>
                  <div className="absolute top-0 left-0 w-24 h-24 md:w-40 md:h-40 border-8 border-t-zinc-950 border-transparent rounded-full animate-spin"></div>
                </div>
                <h4 className="text-xl md:text-4xl font-black text-zinc-950 mb-3 md:mb-6 tracking-tight">Validating Core Architecture</h4>
                <div className="space-y-4 max-w-sm mx-auto">
                  <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-zinc-400">
                    <span>Sovereign Link Status</span>
                    <span className={progress > 30 ? 'text-green-500' : 'text-zinc-300'}>
                      {progress > 30 ? 'ENCRYPTED' : 'PENDING'}
                    </span>
                  </div>
                  <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-950 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                  <p className="text-zinc-500 font-medium text-sm">
                    {progress < 40 ? 'Securing regional data endpoints...' :
                      progress < 80 ? 'Mapping organizational hierarchy...' :
                        'Provisioning sovereign executive token...'}
                  </p>
                </div>
              </div>
            )}

            {step === 'SUCCESS' && (
              <div className="text-center animate-scale-in flex flex-col items-center">
                <div className="w-16 h-16 md:w-28 md:h-28 bg-zinc-950 text-white rounded-[1.5rem] md:rounded-[2.5rem] flex items-center justify-center text-3xl md:text-5xl mb-6 md:mb-12 shadow-2xl shadow-zinc-200 rotate-12 group hover:rotate-0 transition-transform cursor-pointer">
                  <i className="fa-solid fa-check"></i>
                </div>
                <h4 className="text-2xl md:text-5xl font-black text-zinc-950 mb-3 md:mb-6 tracking-tighter">Transmission Successful</h4>
                <p className="text-zinc-500 font-medium text-sm md:text-xl leading-relaxed max-w-md mb-6 md:mb-16">
                  Your request has been prioritized in our executive queue. A senior orchestration expert will connect via your secure channel within 4 hours.
                </p>
                <button
                  onClick={onClose}
                  className="bg-zinc-100 text-zinc-950 px-8 py-4 md:px-16 md:py-6 rounded-full font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-zinc-200 transition-all shadow-sm"
                >
                  Return to Platform
                </button>
              </div>
            )}

            {step === 'ERROR' && (
              <div className="text-center animate-fade-in flex flex-col items-center">
                <div className="w-28 h-28 bg-red-500 text-white rounded-[2.5rem] flex items-center justify-center text-5xl mb-12 shadow-2xl shadow-red-200">
                  <i className="fa-solid fa-exclamation"></i>
                </div>
                <h4 className="text-5xl font-black text-zinc-950 mb-6 tracking-tighter">Submission Failed</h4>
                <p className="text-zinc-500 font-medium text-xl leading-relaxed max-w-md mb-16">
                  We encountered an issue processing your request. Please check your connection and try again, or contact us directly.
                </p>
                <button
                  onClick={() => setStep('PROFILE')}
                  className="bg-zinc-950 text-white px-16 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-zinc-800 transition-all shadow-xl"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadForm;
