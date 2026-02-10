import React, { useState } from 'react';

interface NewsletterFormProps {
    className?: string; // Allow external styling overrides
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({ className }) => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    // Enterprise-grade email regex
    const validateEmail = (email: string) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');

        // 1. Client-side Validation
        if (!email) {
            setStatus('error');
            setMessage('Email address is required.');
            return;
        }

        if (!validateEmail(email)) {
            setStatus('error');
            setMessage('Please enter a valid business email.');
            return;
        }

        // 2. State: Loading
        setStatus('submitting');

        try {
            // 3. API Call
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: '85110650-3c0f-4532-a513-c1de8ffaf6b1', // Stored safely (env var recommended for real prod)
                    email: email,
                    subject: 'New Newsletter Subscriber',
                    from_name: 'CodeApto Website',
                    botcheck: false, // Honeypot
                }),
            });

            const result = await response.json();

            // 4. Handle Response
            if (response.status === 200 && result.success) {
                setStatus('success');
                setEmail('');
                setMessage(''); // Clear any previous errors
            } else {
                setStatus('error');
                setMessage(result.message || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            setStatus('error');
            setMessage('Connection failed. Check your network.');
        }
    };

    return (
        <div className={`w-full ${className}`}>
            {status === 'success' ? (
                <div
                    className="bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl px-5 py-4 text-xs font-bold flex items-center animate-fade-in"
                    role="alert"
                    aria-live="polite"
                >
                    <i className="fa-solid fa-check-circle mr-3 text-sm"></i>
                    <div>
                        <span className="block text-sm mb-0.5">Subscription Active</span>
                        <span className="opacity-80 font-medium">Strategic insights incoming.</span>
                    </div>
                </div>
            ) : (
                <form
                    onSubmit={handleSubscribe}
                    className={`flex flex-col sm:flex-row bg-zinc-900 border ${status === 'error' ? 'border-red-500/50' : 'border-white/5 focus-within:border-white/20'} rounded-xl overflow-hidden transition-all relative`}
                    noValidate
                    aria-label="Newsletter Subscription"
                >
                    <div className="relative flex-grow">
                        <i className="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm"></i>
                        <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (status === 'error') setStatus('idle'); // Clear error on type
                            }}
                            placeholder="business@enterprise.com"
                            className="bg-transparent border-none pl-12 pr-4 py-4 w-full outline-none text-white text-sm placeholder:text-zinc-600 font-medium"
                            disabled={status === 'submitting'}
                            aria-invalid={status === 'error'}
                            aria-label="Email Address"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="bg-white text-black px-6 py-4 sm:py-0 hover:bg-zinc-200 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[60px]"
                        aria-label="Subscribe"
                    >
                        {status === 'submitting' ? (
                            <i className="fa-solid fa-circle-notch fa-spin text-sm"></i>
                        ) : (
                            <i className="fa-solid fa-arrow-right text-sm"></i>
                        )}
                    </button>
                </form>
            )}

            {/* Live Error Region */}
            {status === 'error' && message && (
                <div className="mt-3 flex items-center space-x-2 text-red-400 animate-fade-in" role="alert" aria-live="assertive">
                    <i className="fa-solid fa-circle-exclamation text-[10px]"></i>
                    <p className="text-[11px] font-bold tracking-wide">{message}</p>
                </div>
            )}
        </div>
    );
};

export default NewsletterForm;
