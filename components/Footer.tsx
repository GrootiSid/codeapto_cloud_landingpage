
import React from 'react';
import NewsletterForm from './NewsletterForm';

interface FooterProps {
  onNavigate: (id: string) => void;
  onLead: (title: string) => void;
  onHome: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, onLead, onHome }) => {


  return (
    <footer className="bg-black pt-20 pb-10 text-zinc-500 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-1">
            {/* Logo/Home Trigger */}
            <div className="flex items-center mb-6 group cursor-pointer" onClick={onHome}>
              <img src="/onlyLogo.png" alt="CodeApto" className="h-16 w-auto" />
            </div>
            <p className="mb-6 leading-relaxed font-medium text-sm">
              Empowering Bharat's retail and supply chain evolution through autonomous intelligence and world-class cloud infrastructure.
            </p>
            <div className="flex space-x-5">
              <a href="https://www.linkedin.com/company/codeapto" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-all"><i className="fa-brands fa-linkedin-in text-lg"></i></a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-black mb-5 uppercase text-[10px] tracking-[0.4em]">Products</h5>
            <ul className="space-y-3 text-sm font-bold">
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors text-left">Warehouse (WMS)</button></li>
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors text-left">Master Data (MDM)</button></li>
              <li><button onClick={() => onLead('Financial Hub Early Access Inquiry')} className="hover:text-white transition-colors text-left">Financial Hub</button></li>
              <li><button onClick={() => onLead('HCM & Talent Beta Partnership')} className="hover:text-white transition-colors text-left">HCM & Talent</button></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-black mb-5 uppercase text-[10px] tracking-[0.4em]">Governance</h5>
            <ul className="space-y-3 text-sm font-bold">
              <li><button onClick={() => onLead('Request Privacy Policy')} className="hover:text-white transition-colors text-left">Privacy Policy</button></li>
              <li><button onClick={() => onLead('Request Terms of Service')} className="hover:text-white transition-colors text-left">Terms of Use</button></li>
              <li><button onClick={() => onLead('Data Residency Compliance Report')} className="hover:text-white transition-colors text-left">Data Residency</button></li>
              <li><button onClick={() => onLead('Enterprise SLA Request')} className="hover:text-white transition-colors text-left">SLA Agreement</button></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-black mb-5 uppercase text-[10px] tracking-[0.4em]">Company</h5>
            <ul className="space-y-3 text-sm font-bold">
              <li><button onClick={() => onLead('Platform Strategic Vision Document')} className="hover:text-white transition-colors text-left">Our Vision</button></li>
              <li><button onClick={() => onLead('Talent Acquisition Inquiry')} className="hover:text-white transition-colors text-left">Careers</button></li>
              <li><button onClick={() => onLead('Integrator Partnership Program')} className="hover:text-white transition-colors text-left">Partner Hub</button></li>
              <li><button onClick={() => onLead('Corporate Contact Request')} className="hover:text-white transition-colors text-left">Contact</button></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h5 className="text-white font-black mb-5 uppercase text-[10px] tracking-[0.4em]">Updates</h5>
            <p className="text-sm font-medium mb-4">Receive strategic supply chain insights.</p>

            <NewsletterForm />
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-[9px] font-black uppercase tracking-[0.3em]">
          <p>© 2025 CodeApto Cloud Bharat. Genesis Edition. All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="opacity-40">Certified Infrastructure:</span>
            <div className="flex space-x-3">
              <span className="text-white border border-white/10 px-2.5 py-1 rounded-md text-[8px]">ISO 27001</span>
              <span className="text-white border border-white/10 px-2.5 py-1 rounded-md text-[8px]">SOC 2 TYPE II</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
