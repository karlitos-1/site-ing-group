import React from 'react';
import { SERVICES, getIcon } from '../constants';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import ServicesImageCarousel from '../components/ServicesImageCarousel';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-40 pb-20">
      {/* Hero Expertises amélioré avec Carousel */}
      <section className="relative overflow-hidden text-white" style={{background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e293b 100%)'}}>
        <div className="absolute inset-0 -z-10">
          <ServicesImageCarousel />
          <div className="absolute inset-0" style={{background: 'linear-gradient(to right, rgba(30, 41, 59, 0.95), rgba(30, 41, 59, 0.85), rgba(30, 41, 59, 0.6))'}} />
          <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 30% 50%, rgba(249, 115, 22, 0.25), transparent 60%)'}} />
        </div>
        <div className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[3fr,2fr] gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-[0.25em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Nos expertises</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Ingénierie, IT & logistique
                <span className="block" style={{color: '#FB923C'}}>réunies sous un même toit.</span>
              </h1>
              <p className="text-lg md:text-xl max-w-2xl leading-relaxed" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                De l'étude de faisabilité au déploiement terrain, nos équipes couvrent l'ensemble de la chaîne de valeur :
                BTP, infrastructures critiques, réseaux, cybersécurité et supply chain.
              </p>
              <div className="flex flex-wrap gap-4 text-[11px] font-black uppercase tracking-[0.25em]" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10">BTP & Infrastructures</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10">IT & Cybersécurité</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10">Conseil & Audit</span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative max-w-md ml-auto">
                <div className="rounded-[3rem] bg-white/5 border border-white/10 p-6 backdrop-blur-xl shadow-2xl space-y-4">
                  <p className="text-sm" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                    « Chaque projet est traité comme un dossier stratégique : analyse des risques, scénarios techniques et
                    plan de déploiement sont construits avec nos experts métiers. »
                  </p>
                  <ul className="space-y-3 text-sm" style={{color: 'rgba(255, 255, 255, 0.9)'}}>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 style={{color: '#10B981'}} size={18} />
                      Études techniques & modélisation
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 style={{color: '#10B981'}} size={18} />
                      Intégration d'outils digitaux & IA
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 style={{color: '#10B981'}} size={18} />
                      Maintenance & accompagnement long terme
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{backgroundColor: '#F8FAFC'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {SERVICES.map((service, i) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2 relative">
                  <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-900/80">
                    {/* Image de service optimisée */}
                    <img
                      src={service.imageUrl + '&w=1000'}
                      srcSet={`
                        ${service.imageUrl}&w=600 600w,
                        ${service.imageUrl}&w=900 900w,
                        ${service.imageUrl}&w=1400 1400w
                      `}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="absolute -top-6 -left-6 bg-white p-6 rounded-3xl shadow-xl">
                    {getIcon(service.icon, "w-10 h-10")}
                  </div>
                </div>
                <div className="lg:w-1/2 space-y-8">
                  <h2 className="text-3xl md:text-4xl font-bold" style={{color: '#0F172A'}}>{service.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {service.description} Nous mettons à profit notre connaissance approfondie des normes locales et internationales pour garantir la réussite de chaque intervention.
                  </p>
                  <ul className="space-y-4">
                    {['Étude de faisabilité', 'Gestion de projet clé en main', 'Maintenance & Support'].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                        <CheckCircle2 style={{color: '#F97316'}} size={20} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`#service-${service.id}`}
                    className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-xl font-bold transition-all"
                    style={{backgroundColor: '#0F172A'}}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1E40AF'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
                  >
                    En savoir plus <ArrowRight size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical FAQ / Helper Section */}
      <section className="py-20 text-white" style={{backgroundColor: '#0F172A'}}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-8">Besoin d'une solution sur mesure ?</h3>
          <p className="text-lg mb-10" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
            Nos ingénieurs sont prêts à relever vos défis les plus complexes. Contactez-nous pour une analyse personnalisée de votre cahier des charges.
          </p>
          <a href="#contact" className="inline-block px-10 py-5 rounded-full font-bold text-lg transition-all" style={{backgroundColor: '#F97316', color: 'white'}} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FB923C'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#F97316'; }}>
            Démarrer la discussion
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
