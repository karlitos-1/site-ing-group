import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServiceCard from './components/ServiceCard';
import ProjectCard from './components/ProjectCard';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import WhatsAppButton from './components/WhatsAppButton';
import { SERVICES, PROJECTS, STATS, COMPANY_INFO, PARTNERS } from './constants';
import { Users, TrendingUp, Award, CheckCircle, ShieldCheck, Zap, BarChart3, Globe, Star, Quote } from 'lucide-react';
import { apiService } from './services/apiService';

// Importing pages
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import CareersPage from './pages/CareersPage';
import LifePage from './pages/LifePage';
import ContactPage from './pages/ContactPage';
import AccountPage from './pages/AccountPage';
import HackatonPage from './pages/HackatonPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import QuotePage from './pages/QuotePage';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';
import { authService } from './services/authService';

// Compteur animé pour les stats
const StatCounter: React.FC<{ value: string }> = ({ value }) => {
  const [display, setDisplay] = useState<string>('0');

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const target = parseInt(match[1], 10);
    const suffix = match[2] ?? '';
    let current = 0;
    const duration = 1000;
    const steps = 40;
    const increment = target / steps;
    const interval = duration / steps;

    const id = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplay(target.toString() + suffix);
        window.clearInterval(id);
      } else {
        setDisplay(Math.round(current).toString() + suffix);
      }
    }, interval);

    return () => window.clearInterval(id);
  }, [value]);

  return <>{display}</>;
};

const App: React.FC = () => {
  const [hash, setHash] = useState<string>(window.location.hash || '#home');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState<boolean>(true);

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash || '#home');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Vérifier l'authentification au montage
  useEffect(() => {
    const checkAuth = async () => {
      if (hash === '#admin') {
        const authenticated = await authService.verifyToken();
        setIsAuthenticated(authenticated);
      }
      setCheckingAuth(false);
    };

    checkAuth();
  }, [hash]);

  // Charger les témoignages au montage (avec cache)
  useEffect(() => {
    const loadTestimonials = async () => {
      // Vérifier le cache local (valide 5 minutes)
      const cached = localStorage.getItem('testimonials_cache');
      const cacheTime = localStorage.getItem('testimonials_cache_time');

      if (cached && cacheTime) {
        const age = Date.now() - parseInt(cacheTime);
        if (age < 5 * 60 * 1000) { // 5 minutes
          setTestimonials(JSON.parse(cached));
          setTestimonialsLoading(false);
          return;
        }
      }

      try {
        const response = await apiService.getTestimonials({ featured: true, limit: 6 });
        if (response.success && response.data) {
          setTestimonials(response.data);
          // Mettre en cache
          localStorage.setItem('testimonials_cache', JSON.stringify(response.data));
          localStorage.setItem('testimonials_cache_time', Date.now().toString());
        }
      } catch (error) {
        console.error('Erreur chargement témoignages:', error);
        // En cas d'erreur, utiliser le cache même s'il est vieux
        if (cached) {
          setTestimonials(JSON.parse(cached));
        }
      } finally {
        setTestimonialsLoading(false);
      }
    };

    if (hash === '#home') {
      loadTestimonials();
    }
  }, [hash]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    window.location.hash = '#admin';
  };

  const renderContent = () => {
    if (hash === '#admin') {
      if (checkingAuth) {
        return (
          <div className="min-h-screen flex items-center justify-center" style={{backgroundColor: '#F8FAFC'}}>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{borderColor: '#F97316'}}></div>
          </div>
        );
      }

      if (!isAuthenticated) {
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      }

      return <AdminDashboard />;
    }
    if (hash === '#hackaton') {
      return <HackatonPage />;
    }
    if (hash.startsWith('#service-')) {
      const serviceId = hash.replace('#service-', '');
      return <ServiceDetailsPage serviceId={serviceId} />;
    }
    if (hash.startsWith('#project-')) {
      const projectId = hash.replace('#project-', '');
      return <ProjectDetailsPage projectId={projectId} />;
    }

    switch (hash) {
      case '#about': return <AboutPage />;
      case '#services': return <ServicesPage />;
      case '#projects': return <ProjectsPage />;
      case '#careers': return <CareersPage />;
      case '#life': return <LifePage />;
      case '#account': return <AccountPage />;
      case '#contact': return <ContactPage />;
      case '#quote': return <QuotePage />;
      case '#home':
      default:
        return (
          <>
            <HeroSection />

            {/* TRUST SIGNALS - CAROUSEL PARTENAIRES (logos réels) */}
            <section className="py-16 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-20" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white border border-slate-200 shadow-sm mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-700">
                      Ils nous font confiance
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Nos Partenaires Stratégiques</h2>
                  <p className="text-slate-600">Institutions publiques et entreprises privées de référence</p>
                </div>
                <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-200 shadow-xl p-8">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
                  <div className="group flex gap-16 items-center animate-[partners-marquee_35s_linear_infinite] hover:[animation-play-state:paused]">
                    {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
                      <div
                        key={`${partner.id}-${idx}`}
                        className="flex flex-col items-center gap-4 min-w-[180px] md:min-w-[220px] group/item"
                      >
                        <div className="relative flex items-center justify-center w-40 h-24 md:w-48 md:h-28 rounded-2xl bg-white border-2 border-slate-100 shadow-md group-hover/item:shadow-2xl group-hover/item:border-orange-500/30 group-hover/item:scale-110 transition-all duration-500">
                          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover/item:opacity-100 transition-opacity" style={{background: 'radial-gradient(circle at center, rgba(249, 115, 22, 0.05), transparent 70%)'}} />
                          <img
                            src={partner.logo}
                            alt={partner.name}
                            className="relative z-10 max-h-12 md:max-h-16 w-auto object-contain group-hover/item:scale-105 transition-transform"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const sibling = e.currentTarget.nextElementSibling as HTMLElement | null;
                              if (sibling) sibling.classList.remove('hidden');
                            }}
                          />
                          {/* Fallback texte si le logo n'est pas encore fourni */}
                          <span className="hidden relative z-10 text-xs md:text-sm font-black uppercase tracking-[0.25em] text-slate-700 px-4 text-center">
                            {partner.name}
                          </span>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] px-3 py-1 rounded-full" style={{color: '#F97316', backgroundColor: 'rgba(249, 115, 22, 0.1)'}}>
                            {partner.tag}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* STATS SECTION (Prestige) */}
            <section className="py-32 text-white relative overflow-hidden" style={{background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'}}>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 30% 50%, rgba(249, 115, 22, 0.2), transparent 60%)'}} />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col items-center gap-6 mb-16">
                  <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <span className="h-2 w-2 rounded-full animate-pulse" style={{backgroundColor: '#10B981'}} />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em]" style={{color: 'rgba(255, 255, 255, 0.9)'}}>
                      Indicateurs clés du groupe
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-center">Excellence en <span style={{color: '#FB923C'}}>Chiffres</span></h2>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                  {STATS.map((stat, i) => (
                    <div
                      key={i}
                      className="group bg-white/5 border-2 rounded-3xl px-8 py-10 flex flex-col items-center text-center shadow-2xl hover:bg-white/10 hover:scale-105 hover:shadow-orange-500/30 transition-all duration-700 cursor-default"
                      style={{borderColor: 'rgba(255, 255, 255, 0.1)'}}
                    >
                      <div className="relative mb-6">
                        <div className="absolute inset-0 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" style={{backgroundColor: '#F97316'}} />
                        <div className="relative w-24 h-24 rounded-full border-4 flex items-center justify-center group-hover:scale-110 group-hover:rotate-180 transition-all duration-700" style={{borderColor: 'rgba(249, 115, 22, 0.8)', borderTopColor: 'rgba(255, 255, 255, 0.6)', borderLeftColor: 'rgba(255, 255, 255, 0.6)', boxShadow: '0 0 30px rgba(249, 115, 22, 0.8)'}}>
                          <span className="text-3xl md:text-4xl font-black group-hover:rotate-180 transition-transform duration-700" style={{color: '#FB923C'}}>
                            <StatCounter value={stat.value} />
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-black uppercase tracking-[0.25em] leading-relaxed" style={{color: 'rgba(255, 255, 255, 0.9)'}}>
                        {stat.label}
                      </p>
                      <div className="mt-4 w-16 h-1 rounded-full group-hover:w-full transition-all duration-500" style={{backgroundColor: '#F97316'}} />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* PROCESS SECTION */}
            <section className="py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-24">
                  <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 border border-slate-200 mb-6">
                    <span className="h-2 w-2 rounded-full animate-pulse" style={{backgroundColor: '#F97316'}} />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-700">Notre Méthode</span>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
                    L'Excellence <span className="relative inline-block">
                      <span className="relative z-10" style={{color: '#F97316'}}>Maîtrisée</span>
                      <span className="absolute bottom-2 left-0 w-full h-3 -z-10" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}} />
                    </span>
                  </h3>
                  <p className="text-xl text-slate-600 leading-relaxed">Nous appliquons une rigueur scientifique et des méthodologies éprouvées à chaque étape de vos projets.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                  {[
                    { title: "Audit & Analyse", icon: <BarChart3 />, iconColor: '#F97316', desc: "Études de terrain rigoureuses et diagnostic technique approfondi avec méthodologies internationales." },
                    { title: "Conception Avancée", icon: <Zap />, iconColor: '#1E40AF', desc: "Modélisation 3D et optimisation des ressources avec outils de dernière génération." },
                    { title: "Déploiement Pro", icon: <Globe />, iconColor: '#0F172A', desc: "Exécution aux standards ISO avec suivi temps-réel et gestion qualité totale." }
                  ].map((step, i) => (
                    <div key={i} className="relative group">
                      <div className="bg-white p-10 rounded-3xl border-2 border-slate-100 group-hover:border-orange-500/50 group-hover:shadow-2xl group-hover:-translate-y-6 transition-all duration-700 h-full">
                        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{background: 'radial-gradient(circle at top left, rgba(249, 115, 22, 0.05), transparent 70%)'}} />
                        <div className="relative">
                          <div className="relative mb-8">
                            <div className="absolute inset-0 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity" style={{backgroundColor: step.iconColor}} />
                            <div className="relative bg-white p-6 rounded-2xl w-fit shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                              {React.cloneElement(step.icon as React.ReactElement<any>, { size: 44, style: { color: step.iconColor }, strokeWidth: 2 })}
                            </div>
                          </div>
                          <h4 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors">{step.title}</h4>
                          <p className="text-slate-600 leading-relaxed mb-6">{step.desc}</p>
                          <div className="flex items-center gap-2 text-orange-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <span>En savoir plus</span>
                            <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="absolute -top-6 -right-6 text-[8rem] font-black opacity-10 group-hover:opacity-20 transition-all duration-700 pointer-events-none" style={{color: step.iconColor}}>
                        0{i+1}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Process Flow Visualization */}
                <div className="mt-20 flex items-center justify-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: '#F97316'}} />
                    <span className="text-sm font-bold text-slate-700">Planification</span>
                  </div>
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: '#1E40AF'}} />
                    <span className="text-sm font-bold text-slate-700">Exécution</span>
                  </div>
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: '#0F172A'}} />
                    <span className="text-sm font-bold text-slate-700">Livraison</span>
                  </div>
                </div>
              </div>
            </section>

            {/* WHY CHOOSE US SECTION */}
            <section className="py-32 bg-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                  <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 border border-slate-200 mb-6">
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-700">Pourquoi ING-GROUPE</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Votre Partenaire de <span style={{color: '#F97316'}}>Confiance</span></h2>
                  <p className="text-xl text-slate-600 max-w-3xl mx-auto">Un engagement sans faille pour la qualité, la sécurité et le respect des délais</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      icon: <ShieldCheck size={40} />,
                      title: "Certifications & Normes",
                      description: "Conformité ISO et respect strict des standards internationaux de construction et IT.",
                      stats: "ISO 9001 • ISO 27001"
                    },
                    {
                      icon: <Users size={40} />,
                      title: "Équipe Multidisciplinaire",
                      description: "45 experts couvrant l'ingénierie, l'IT, les télécoms et la gestion de projets complexes.",
                      stats: "45 Experts • 12 Ans"
                    },
                    {
                      icon: <TrendingUp size={40} />,
                      title: "Track Record Prouvé",
                      description: "Plus de 150 projets livrés avec succès pour le secteur public et privé au Congo.",
                      stats: "150+ Projets • 98% Satisfaction"
                    }
                  ].map((item, i) => (
                    <div key={i} className="group bg-gradient-to-br from-white to-slate-50 p-8 rounded-3xl border-2 border-slate-100 hover:border-orange-500/30 hover:shadow-2xl transition-all duration-500">
                      <div className="relative mb-6">
                        <div className="absolute inset-0 rounded-2xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity" style={{backgroundColor: '#F97316'}} />
                        <div className="relative w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}>
                          {item.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed mb-6">{item.description}</p>
                      <div className="pt-4 border-t border-slate-200">
                        <span className="text-sm font-bold" style={{color: '#F97316'}}>{item.stats}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SERVICES & PROJECTS (Previews) */}
            <section className="py-32 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                  <div className="max-w-2xl">
                    <h2 className="font-bold text-sm uppercase tracking-[0.2em] mb-4" style={{color: '#0F172A'}}>Ingénierie & IT</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-slate-900">Solutions de <span className="underline decoration-8 underline-offset-8" style={{color: '#F97316', textDecorationColor: '#FB923C'}}>Rang Mondial</span></h3>
                  </div>
                  <a href="#services" className="bg-white px-8 py-4 rounded-xl font-bold border border-slate-200 transition-all shadow-sm" style={{color: '#0F172A'}} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0F172A'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; }}>
                    Tous nos services
                  </a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
                  {SERVICES.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>

                <div className="text-center mb-20">
                  <h3 className="text-4xl font-bold text-slate-900 mb-4">Derniers Chantiers Stratégiques</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-10">
                  {PROJECTS.slice(0, 3).map((p, i) => (
                    <ProjectCard key={i} {...p} />
                  ))}
                </div>
              </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-30" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
                    <span className="h-2 w-2 rounded-full" style={{backgroundColor: '#F97316'}} />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-700">Témoignages Clients</span>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8">
                    Ils nous <span className="relative inline-block">
                      <span className="relative z-10" style={{color: '#F97316'}}>font confiance</span>
                      <span className="absolute bottom-2 left-0 w-full h-3 -z-10" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}} />
                    </span>
                  </h3>
                  <p className="text-xl text-slate-600 leading-relaxed">Découvrez les retours de nos partenaires sur notre expertise technique et notre engagement envers l'excellence.</p>
                </div>

                {testimonialsLoading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="relative">
                      <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200" style={{borderTopColor: '#F97316'}}></div>
                      <div className="absolute inset-0 rounded-full blur-xl opacity-50" style={{backgroundColor: '#F97316'}} />
                    </div>
                  </div>
                ) : testimonials.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, i) => (
                      <div key={testimonial.id} className="group relative">
                        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" style={{backgroundColor: 'rgba(249, 115, 22, 0.15)'}} />
                        <div className="relative bg-white p-8 rounded-3xl border-2 border-slate-100 group-hover:border-orange-500/30 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
                          <div className="flex items-center gap-1 mb-6">
                            {[...Array(5)].map((_, starIndex) => (
                              <Star
                                key={starIndex}
                                size={20}
                                className={`transition-transform group-hover:scale-110 ${starIndex < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-slate-300'}`}
                                style={{transitionDelay: `${starIndex * 50}ms`}}
                              />
                            ))}
                          </div>

                          <div className="relative mb-6">
                            <Quote size={40} className="text-orange-500/20 absolute -top-2 -left-2" />
                            <Quote size={40} className="text-orange-500/20 absolute -bottom-2 -right-2 rotate-180" />
                          </div>

                          <p className="text-slate-700 leading-relaxed mb-8 italic text-lg relative z-10">"{testimonial.content}"</p>

                        <div className="border-t border-slate-200 pt-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-md"
                                 style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}>
                              {testimonial.client_name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">{testimonial.client_name}</p>
                              <p className="text-sm text-slate-500">
                                {testimonial.client_position && `${testimonial.client_position} • `}
                                {testimonial.client_company}
                              </p>
                            </div>
                          </div>
                        </div>

                        {testimonial.project_type && (
                          <div className="mt-4 pt-4 border-t border-slate-200">
                            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded" style={{color: '#F97316', backgroundColor: 'rgba(249, 115, 22, 0.1)'}}>
                              {testimonial.project_type}
                            </span>
                          </div>
                        )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <p className="text-slate-500">Aucun témoignage disponible pour le moment.</p>
                  </div>
                )}

                {/* Call to action for testimonials */}
                <div className="text-center mt-16">
                  <p className="text-slate-600 mb-6">Vous avez travaillé avec nous ? Partagez votre expérience !</p>
                  <button
                    onClick={() => window.location.hash = '#contact'}
                    className="bg-white px-8 py-4 rounded-xl font-bold border-2 transition-all shadow-sm"
                    style={{color: '#0F172A', borderColor: '#0F172A'}}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0F172A'; e.currentTarget.style.color = 'white'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = '#0F172A'; }}
                  >
                    Laisser un témoignage
                  </button>
                </div>
              </div>
            </section>

            {/* HACKATON PROMO SECTION */}
            <section className="py-20 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-20" />
              
              {/* Animated Background Elements */}
              <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse" />
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}} />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="text-white space-y-8">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 px-5 py-3 rounded-full">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                      </span>
                      <span className="text-sm font-bold uppercase tracking-wider">Événement à venir</span>
                    </div>
                    
                    <div>
                      <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        HACKATON<br/>
                        <span className="text-yellow-300">ING Group 2026</span>
                      </h2>
                      <p className="text-xl text-white/90 leading-relaxed mb-6">
                        48 heures d'innovation intensive pour créer des solutions technologiques qui transformeront l'avenir du Congo.
                      </p>
                      
                      <div className="flex flex-wrap gap-6 mb-8 text-white/90">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <span className="font-semibold">15-17 Mars 2024</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="font-semibold">Brazzaville, Congo</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="font-semibold">Jusqu'à 11M FCFA en prix</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <a
                        href="#hackaton"
                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-orange-600 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all transform hover:scale-105 shadow-2xl"
                      >
                        Découvrir le Hackaton
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                      <a
                        href="#hackaton"
                        onClick={(e) => {
                          e.preventDefault();
                          window.location.hash = '#hackaton';
                          setTimeout(() => {
                            const element = document.getElementById('register');
                            element?.scrollIntoView({ behavior: 'smooth' });
                          }, 100);
                        }}
                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all transform hover:scale-105 shadow-2xl"
                      >
                        S'inscrire maintenant
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Image/Visual */}
                  <div className="hidden lg:block relative">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-[3rem] backdrop-blur-sm" />
                      <img
                        src="Me.jpeg"
                        alt="Hackaton ING Group"
                        className="w-full h-auto rounded-[3rem] shadow-2xl border-4 border-white/20"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-slate-900 px-8 py-4 rounded-2xl shadow-2xl font-bold text-lg">
                        🏆 Inscription Gratuite
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA SECTION */}
            <section id="contact-home" className="py-32 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #334155 0%, #1e293b 100%)'}}>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-20" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                  <div className="text-white space-y-10">
                    <div className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest w-fit border-2" style={{backgroundColor: 'rgba(249, 115, 22, 0.15)', color: '#FFA500', borderColor: 'rgba(249, 115, 22, 0.4)'}}>
                      Congo Brazzaville & Pointe-Noire
                    </div>
                    <h3 className="text-5xl md:text-7xl font-bold leading-tight">Prêt pour la Prochaine Étape ?</h3>
                    <p className="text-xl max-w-lg leading-relaxed" style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                      Notre direction technique analyse chaque nouveau projet sous 48h. Profitez d'un premier diagnostic gratuit par nos experts.
                    </p>
                    <div className="flex gap-12">
                       <div>
                         <p className="text-4xl font-bold" style={{color: '#FB923C'}}>100%</p>
                         <p className="text-[10px] font-black uppercase tracking-widest" style={{color: 'rgba(255, 255, 255, 0.5)'}}>Disponibilité</p>
                       </div>
                       <div>
                         <p className="text-4xl font-bold" style={{color: '#FB923C'}}>48h</p>
                         <p className="text-[10px] font-black uppercase tracking-widest" style={{color: 'rgba(255, 255, 255, 0.5)'}}>Délai Réponse</p>
                       </div>
                    </div>
                  </div>

                  <div className="bg-white p-2 rounded-[3.5rem] shadow-3xl" style={{boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.5)'}}>
                    <ContactForm />
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  const isAdmin = hash === '#admin';

  return (
    <div className="min-h-screen scroll-smooth flex flex-col">
      {/* Global styles for animations */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.6s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-delay-100 { animation-delay: 0.1s; }
        .animate-delay-200 { animation-delay: 0.2s; }
        .animate-delay-300 { animation-delay: 0.3s; }
        .animate-delay-500 { animation-delay: 0.5s; }

        /* Smooth hover transitions */
        .transition-smooth {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        ::-webkit-scrollbar-thumb {
          background: #f97316;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #ea580c;
        }
      `}</style>

      {!isAdmin && <Navbar />}
      <main className="flex-grow">
        {renderContent()}
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <AIAssistant />}
      {!isAdmin && <WhatsAppButton />}
    </div>
  );
};

export default App;
