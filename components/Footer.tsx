
import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone, Shield, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-24 pb-12 border-t border-white/5" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <a href="#home" className="inline-block transition-transform hover:scale-105">
              <div className="inline-flex items-center justify-center rounded-2xl bg-white px-3 py-2 shadow-lg shadow-slate-900/50">
                <img 
                  src="INGLOGO.jpg" 
                  alt="ING-GROUPE Logo" 
                  className="h-14 w-auto"
                />
              </div>
            </a>
            <p className="text-slate-400 leading-relaxed text-sm font-medium">
              L'excellence en ingénierie et services technologiques au cœur du Bassin du Congo. Partenaire stratégique du développement national depuis 10 ans.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Facebook size={18} />, label: 'Facebook' },
                { icon: <Twitter size={18} />, label: 'Twitter' },
                { icon: <Linkedin size={18} />, label: 'LinkedIn' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-all duration-300 border border-white/5" 
                  style={{color: 'rgba(255, 255, 255, 0.6)'}}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F97316'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'; e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'; }}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.map(item => (
                <li key={item.label}>
                  <a 
                    href={`#${item.view}`}
                    className="group flex items-center justify-between text-sm hover:text-white transition-colors"
                    style={{color: 'rgba(255, 255, 255, 0.7)'}}
                  >
                    {item.label}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{color: '#F97316'}} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Expertises</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#F97316'}}></div> Génie Civil & BTP
              </li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#1E40AF'}}></div> Services Technologiques
              </li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#10B981'}}></div> Conseil Stratégique
              </li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#F97316'}}></div> Logistique & Supply
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Siège Social</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0" style={{color: '#F97316'}}>
                  <MapPin size={20} />
                </div>
                <address className="not-italic text-sm leading-relaxed" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                  <strong className="text-white">Brazzaville:</strong><br/>
                  {COMPANY_INFO.addressBrazzaville}<br/>
                  <strong className="text-white mt-2 block">Pointe-Noire:</strong><br/>
                  {COMPANY_INFO.addressPointeNoire}
                </address>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0" style={{color: '#F97316'}}>
                  <Phone size={20} />
                </div>
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="text-sm font-bold hover:text-white transition-colors" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0" style={{color: '#F97316'}}>
                  <Mail size={20} />
                </div>
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-bold hover:text-white transition-colors truncate" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[11px] font-black uppercase tracking-widest" style={{color: 'rgba(255, 255, 255, 0.6)'}}>
            <p>© 2026 ING-GROUPE CONGO. TOUS DROITS RÉSERVÉS.</p>
            <div className="flex gap-10 items-center">
              <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
              <a href="#admin" className="flex items-center gap-2 hover:transition-colors" style={{color: 'rgba(255, 255, 255, 0.6)'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}>
                <Shield size={14} /> Console Accès
              </a>
            </div>
          </div>
          <div className="text-[10px] text-slate-500/80 font-medium space-y-1">
            <p><strong className="text-slate-400">RCCM:</strong> {COMPANY_INFO.rccm} | <strong className="text-slate-400">SCIEN:</strong> {COMPANY_INFO.scien}</p>
            <p><strong className="text-slate-400">SCIET:</strong> {COMPANY_INFO.sciet} | <strong className="text-slate-400">NIU:</strong> {COMPANY_INFO.niu}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
