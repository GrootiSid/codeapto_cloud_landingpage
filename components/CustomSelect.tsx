import React, { useState, useRef, useEffect } from 'react';

interface CustomSelectProps {
    label: string;
    name: string;
    value: string;
    options: string[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    className?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ label, name, value, options, onChange, className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (option: string) => {
        const syntheticEvent = {
            target: { name, value: option },
        } as React.ChangeEvent<HTMLSelectElement>;
        onChange(syntheticEvent);
        setIsOpen(false);
    };

    return (
        <div className="space-y-1.5">
            <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">{label}</label>
            <div className="relative" ref={dropdownRef}>
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={className || "w-full bg-white border-2 border-zinc-200 rounded-lg md:rounded-2xl px-3 py-2 md:px-6 md:py-3.5 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 hover:border-zinc-300 outline-none transition-all font-bold text-zinc-950 text-xs md:text-base text-left shadow-sm flex items-center justify-between"}
                >
                    <span className="truncate">{value}</span>
                    <i className={`fa-solid fa-chevron-down text-zinc-400 text-xs md:text-sm transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}></i>
                </button>

                {isOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-white border-2 border-zinc-200 rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
                        <div className="max-h-60 overflow-y-auto">
                            {options.map((option, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => handleSelect(option)}
                                    className={`w-full px-6 py-3.5 text-left font-bold text-base transition-all ${value === option
                                        ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500'
                                        : 'text-zinc-700 hover:bg-zinc-50 border-l-4 border-transparent'
                                        }`}
                                >
                                    {option}
                                    {value === option && (
                                        <i className="fa-solid fa-check ml-2 text-blue-500"></i>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomSelect;
