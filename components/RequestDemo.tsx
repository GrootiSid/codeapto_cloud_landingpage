import React, { useState, useEffect } from 'react';
import CustomSelect from './CustomSelect';

interface RequestDemoProps {
    onClose: () => void;
    title?: string;
}

type FormStep = 'PROFILE' | 'PROCESSING' | 'SUCCESS' | 'ERROR';

const RequestDemo: React.FC<RequestDemoProps> = ({ onClose, title = "Schedule Platform Demo" }) => {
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
                    form_type: 'Request Demo',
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

    return (
        <div className="fixed top-20 inset-x-0 bottom-0 z-[2000] flex items-start justify-center p-4 pt-[50px] bg-zinc-950/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl md:rounded-3xl w-full max-w-6xl overflow-hidden shadow-2xl flex flex-col lg:flex-row animate-scale-in border border-zinc-100 h-auto max-h-[85vh] md:max-h-[700px]">

                {/* Left Pane - Branding & Value Props */}
                <div className="hidden lg:flex bg-zinc-50 p-8 lg:p-12 text-zinc-950 lg:w-2/5 flex-col justify-between relative overflow-hidden shrink-0 border-r border-zinc-100">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] pointer-events-none"></div>

                    <div className="relative z-10 flex-1 flex flex-col justify-center">
                        {/* Logo */}
                        <div className="mb-8">
                            <img src="/onlyLogo.png" alt="CodeApto" className="h-10 w-auto" />
                        </div>

                        <div className="space-y-4 mb-8">
                            <h3 className="text-2xl lg:text-3xl font-black tracking-tighter leading-none text-zinc-950">
                                Experience<br />Genesis
                            </h3>
                            <p className="text-zinc-500 font-medium text-sm leading-relaxed max-w-xs">
                                See how our autonomous intelligence platform orchestrates your global supply chain operations in real-time.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                                    <i className="fa-solid fa-laptop-code text-xs"></i>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-950 mb-0.5">Live Walkthrough</div>
                                    <div className="text-[10px] text-zinc-400 font-medium">Tailored to your specific use cases</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                                    <i className="fa-solid fa-users-gear text-xs"></i>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-950 mb-0.5">Solution Architect Q&A</div>
                                    <div className="text-[10px] text-zinc-400 font-medium">Deep dive into technical implementation</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 pt-6 border-t border-zinc-200 mt-auto">
                        <div className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Trusted by Market Leaders</div>
                        <div className="flex space-x-4 opacity-40 hover:opacity-100 transition-all duration-700">
                            <i className="fa-brands fa-microsoft text-base"></i>
                            <i className="fa-brands fa-aws text-base"></i>
                            <i className="fa-brands fa-google text-base"></i>
                            <i className="fa-brands fa-apple text-base"></i>
                        </div>
                    </div>
                </div>

                {/* Right Pane - Form & Interaction */}
                <div className="flex-1 relative bg-white flex flex-col h-full overflow-hidden">
                    <div className="absolute top-4 right-4 z-30">
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-950 transition-all"
                        >
                            <i className="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col justify-center">


                        {step === 'PROFILE' && (
                            <div className="animate-fade-in-up max-w-lg mx-auto w-full">
                                <div className="mb-8 text-center md:text-left">
                                    <h4 className="text-xl md:text-2xl font-black text-zinc-950 mb-2 tracking-tighter">{title}</h4>
                                    <div className="flex items-center justify-center md:justify-start space-x-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                                        <p className="text-zinc-400 font-bold uppercase tracking-widest text-[9px]">Demo Slots Available</p>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Identity</label>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-sm placeholder:text-zinc-300"
                                                placeholder="Full Name"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Work Email</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-sm placeholder:text-zinc-300"
                                                placeholder="name@company.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <CustomSelect
                                            label="Company Size"
                                            name="organization"
                                            value={formData.organization}
                                            options={[
                                                'Hyper-Growth (Series B+)',
                                                'Mid-Market Operations',
                                                'Fortune 500 Global Hub',
                                                'Government/Public Agency'
                                            ]}
                                            onChange={handleInputChange}
                                            className="w-full bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-sm flex items-center justify-between"
                                        />
                                        <CustomSelect
                                            label="Interest Area"
                                            name="initiative"
                                            value={formData.initiative}
                                            options={[
                                                'WMS Optimization',
                                                'MDM Consolidation',
                                                'Omnichannel Expansion',
                                                'Legacy Modernization'
                                            ]}
                                            onChange={handleInputChange}
                                            className="w-full bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-sm flex items-center justify-between"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Demo Requirements</label>
                                        <textarea
                                            name="notes"
                                            value={formData.notes}
                                            onChange={handleInputChange}
                                            rows={2}
                                            className="w-full bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-zinc-950/5 focus:bg-white focus:border-zinc-950 outline-none transition-all font-bold text-zinc-950 text-sm placeholder:text-zinc-300 resize-none"
                                            placeholder="Tell us what you want to see..."
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <button type="submit" className="w-full bg-zinc-950 text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 glow-button">
                                            Book Demo Session
                                        </button>
                                        <p className="text-center text-[8px] text-zinc-400 mt-3 font-bold uppercase tracking-widest max-w-xs mx-auto leading-relaxed">
                                            Our team will contact you shortly to confirm a time.
                                        </p>
                                    </div>
                                </form>
                            </div>
                        )}

                        {step === 'PROCESSING' && (
                            <div className="text-center animate-fade-in flex flex-col items-center justify-center h-full">
                                <div className="relative mb-10">
                                    <div className="w-24 h-24 border-4 border-zinc-50 rounded-full"></div>
                                    <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-zinc-950 tracking-tighter">
                                        {Math.floor(progress)}%
                                    </div>
                                    <div className="absolute top-0 left-0 w-24 h-24 border-4 border-t-zinc-950 border-transparent rounded-full animate-spin"></div>
                                </div>
                                <h4 className="text-2xl font-black text-zinc-950 mb-4 tracking-tight">Scheduling Priority Slot</h4>
                                <div className="space-y-3 max-w-sm mx-auto w-full">
                                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400">
                                        <span>Calendar Sync Status</span>
                                        <span className={progress > 30 ? 'text-green-500' : 'text-zinc-300'}>
                                            {progress > 30 ? 'CONFIRMED' : 'PENDING'}
                                        </span>
                                    </div>
                                    <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-zinc-950 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                                    </div>
                                    <p className="text-zinc-400 font-medium text-xs">
                                        {progress < 40 ? 'Checking regional availability...' :
                                            progress < 80 ? 'Matching with industry expert...' :
                                                'Finalizing demo request details...'}
                                    </p>
                                </div>
                            </div>
                        )}

                        {step === 'SUCCESS' && (
                            <div className="text-center animate-scale-in flex flex-col items-center justify-center h-full">
                                <div className="w-20 h-20 bg-zinc-950 text-white rounded-3xl flex items-center justify-center text-3xl mb-8 shadow-2xl shadow-zinc-200 rotate-12 group hover:rotate-0 transition-transform cursor-pointer">
                                    <i className="fa-solid fa-check"></i>
                                </div>
                                <h4 className="text-3xl font-black text-zinc-950 mb-4 tracking-tighter">Request Received</h4>
                                <p className="text-zinc-500 font-medium text-sm leading-relaxed max-w-sm mb-10">
                                    We've received your demo request. A product specialist will reach out within 2 hours to coordinate a time.
                                </p>
                                <button
                                    onClick={onClose}
                                    className="bg-zinc-100 text-zinc-950 px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-zinc-200 transition-all"
                                >
                                    Return to Homepage
                                </button>
                            </div>
                        )}

                        {step === 'ERROR' && (
                            <div className="text-center animate-fade-in flex flex-col items-center justify-center h-full">
                                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center text-3xl mb-8 shadow-xl shadow-red-100">
                                    <i className="fa-solid fa-exclamation"></i>
                                </div>
                                <h4 className="text-3xl font-black text-zinc-950 mb-4 tracking-tighter">Submission Failed</h4>
                                <p className="text-zinc-500 font-medium text-sm leading-relaxed max-w-sm mb-10">
                                    We encountered an issue processing your request. Please check your connection and try again.
                                </p>
                                <button
                                    onClick={() => setStep('PROFILE')}
                                    className="bg-zinc-950 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-zinc-800 transition-all shadow-lg"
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

export default RequestDemo;
