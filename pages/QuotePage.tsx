
import React, { useState } from 'react';
import { QuoteFormData } from '../types';
import { analyzeQuoteRequest } from '../geminiService';
import { apiService } from '../services/apiService';
import { Send, CheckCircle2, Loader2, Sparkles, Building2, Phone, Mail, ArrowRight, Bot, ShieldCheck, MessageCircle } from 'lucide-react';

const QuotePage: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: '',
    budgetRange: '',
    timeline: '',
    description: ''
  });

  const [status, setStatus] = useState<'idle' | 'analyzing' | 'sending' | 'success'>('idle');
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('analyzing');

    try {
      // Étape 1 : Analyse par l'IA
      const analysis = await analyzeQuoteRequest(formData);
      setAiAnalysis(analysis);

      // Étape 2 : Envoi des données au backend
      setStatus('sending');

      // Adapter les noms de champs pour l'API backend
      const apiData = {
        full_name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        service_type: formData.serviceType,
        budget_range: formData.budgetRange,
        timeline: formData.timeline,
        description: formData.description
      };

      const response = await apiService.submitQuote(apiData);

      if (response.success) {
        setStatus('success');
      } else {
        console.error('Erreur lors de l\'envoi:', response.error);
        alert('Erreur lors de l\'envoi de la demande. Veuillez réessayer.');
        setStatus('idle');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'envoi de la demande. Veuillez réessayer.');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 px-4">
        <div className="max-w-3xl w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full mb-4">
            <CheckCircle2 size={48} />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-slate-900">Demande Reçue !</h1>
            <p className="text-xl text-slate-600">
              Merci de votre confiance. Notre équipe technique va étudier votre dossier.
            </p>
          </div>

          {aiAnalysis && (
            <div className="rounded-[2.5rem] p-8 border text-left space-y-6" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)'}}>
              <div className="flex items-center gap-3 font-bold" style={{color: '#0F172A'}}>
                <Bot size={24} style={{color: '#F97316'}} />
                <span>Premier Diagnostic IA (Beta)</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest mb-2" style={{color: 'rgba(15, 23, 42, 0.5)'}}>Complexité</h4>
                  <p className="font-bold" style={{color: '#0F172A'}}>{aiAnalysis.complexity}</p>
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest mb-2" style={{color: 'rgba(15, 23, 42, 0.5)'}}>Diagnostic Initial</h4>
                  <p className="text-sm text-slate-700">{aiAnalysis.technicalDiagnosis}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-3" style={{color: 'rgba(15, 23, 42, 0.5)'}}>Points d'Attention</h4>
                <div className="flex flex-wrap gap-2">
                  {aiAnalysis.keyFocusPoints.map((point: string, i: number) => (
                    <span key={i} className="bg-white border px-4 py-2 rounded-xl text-sm font-medium shadow-sm" style={{borderColor: 'rgba(249, 115, 22, 0.2)', color: '#0F172A'}}>
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-slate-100">
            <a href="#home" className="font-bold transition-colors flex items-center justify-center gap-2" style={{color: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>
              Retour à l'accueil <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 min-h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200">
      <section className="py-24 text-white relative overflow-hidden" style={{background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e293b 100%)'}}>
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-10" />
          <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 30% 50%, rgba(249, 115, 22, 0.25), transparent 60%)'}} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            Devis <span style={{color: '#FB923C'}}>Gratuit</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto leading-relaxed" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
            Décrivez votre projet et recevez une estimation technique détaillée sous 48 heures ouvrées.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-[11px] font-black uppercase tracking-[0.25em]" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20">BTP & Infrastructures</span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20">IT & Réseaux</span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20">Audit & Conseil</span>
          </div>
        </div>
      </section>

      <section className="py-20" style={{backgroundColor: '#F8FAFC'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16">
            {/* Left side: Context & Trust */}
            <div className="lg:col-span-4 space-y-12">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-8">
                <h3 className="text-2xl font-bold" style={{color: '#0F172A'}}>Pourquoi ING-GROUPE ?</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="p-3 rounded-2xl h-fit" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}>
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Garantie Décennale</h4>
                      <p className="text-sm text-slate-500">Toutes nos infrastructures BTP sont couvertes par des assurances de premier plan.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="p-3 rounded-2xl h-fit" style={{backgroundColor: 'rgba(15, 23, 42, 0.1)', color: '#1E40AF'}}>
                      <Bot size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Expertise Augmentée</h4>
                      <p className="text-sm text-slate-500">Utilisation d'outils IA pour optimiser les coûts et les délais de réalisation.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group" style={{backgroundColor: '#0F172A'}}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <Building2 size={120} />
                </div>
                <h3 className="text-xl font-bold mb-6">Assistance Directe</h3>
                <p className="mb-8 text-sm" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Préferez-vous parler à un expert maintenant ?</p>
                <div className="space-y-4">
                  <a href="tel:+242061234567" className="flex items-center gap-4 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#FB923C'} onMouseLeave={(e) => e.currentTarget.style.color = 'white'}>
                    <Phone size={20} style={{color: '#FB923C'}} />
                    <span className="font-bold">+242 06 530 22 35</span>
                  </a>
                  <a href="mailto:contact@ing-groupe.cg" className="flex items-center gap-4 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#FB923C'} onMouseLeave={(e) => e.currentTarget.style.color = 'white'}>
                    <Mail size={20} style={{color: '#FB923C'}} />
                    <span className="font-bold">contact@ing-groupe.cg</span>
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="p-6 rounded-xl border" style={{backgroundColor: 'rgba(37, 211, 102, 0.1)', borderColor: 'rgba(37, 211, 102, 0.2)'}}>
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle className="w-6 h-6" style={{color: '#25D366'}} />
                  <h3 className="font-semibold text-slate-900">WhatsApp</h3>
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Pour une réponse rapide, contactez-nous directement sur WhatsApp.
                </p>
                <a 
                  href="https://wa.me/+242 06 137 9292" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  style={{backgroundColor: '#25D366'}}
                >
                  Écrire sur WhatsApp
                </a>
              </div>
            </div>

            {/* Right side: The Form */}
            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden">
                {/* AI Processing Overlay */}
                {(status === 'analyzing' || status === 'sending') && (
                  <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-500">
                    <div className="relative mb-8">
                      <div className="absolute inset-0 rounded-full blur-3xl animate-pulse" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}}></div>
                      <div className="text-white p-8 rounded-full relative" style={{backgroundColor: '#0F172A'}}>
                        {status === 'analyzing' ? <Sparkles size={64} className="animate-pulse" /> : <Loader2 size={64} className="animate-spin" />}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold mb-4" style={{color: '#0F172A'}}>
                      {status === 'analyzing' ? "Analyse Technique en Cours..." : "Transmission Sécurisée..."}
                    </h2>
                    <p className="text-slate-500 max-w-sm">
                      {status === 'analyzing' 
                        ? "Notre système évalue les pré-requis techniques de votre projet pour un chiffrage précis."
                        : "Votre demande est en cours d'enregistrement sur nos serveurs sécurisés."}
                    </p>
                  </div>
                )}

                <div className="space-y-10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-slate-400">Nom & Prénom</label>
                      <input 
                        required
                        type="text"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                        placeholder="Ex: Christian Mbemba"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-slate-400">Entreprise / Organisation</label>
                      <input 
                        required
                        type="text"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                        placeholder="Ex: Congo Tech Services"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-slate-400">Email Professionnel</label>
                      <input 
                        required
                        type="email"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                        placeholder="christian@entreprise.cg"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-slate-400">Téléphone</label>
                      <input 
                        required
                        type="tel"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                        placeholder="+242 06 XXX XX XX"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-slate-400">Type de Service</label>
                      <select 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                        value={formData.serviceType}
                        onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                      >
                        <option value="">Sélectionnez...</option>
                        <option value="BTP">Construction / Génie Civil</option>
                        <option value="IT">Infrastructures IT / Réseau</option>
                        <option value="Consulting">Audit & Conseil</option>
                        <option value="Logistics">Logistique & Supply Chain</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-slate-400">Budget Estimé (FCFA)</label>
                      <select 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({...formData, budgetRange: e.target.value})}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                      >
                        <option value="">Sélectionnez une tranche...</option>
                        <option value="<5M">Moins de 5 Millions</option>
                        <option value="5M-25M">5 - 25 Millions</option>
                        <option value="25M-100M">25 - 100 Millions</option>
                        <option value=">100M">Plus de 100 Millions</option>
                        <option value="Confidential">A discuter</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-widest text-slate-400">Délai Souhaité</label>
                    <select 
                      required
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all"
                      value={formData.timeline}
                      onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                      onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                      onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                    >
                      <option value="">Quand voulez-vous commencer ?</option>
                      <option value="Urgent">Immédiatement (Urgent)</option>
                      <option value="1Month">Dans 1 mois</option>
                      <option value="3Months">Dans 3 mois</option>
                      <option value="LongTerm">Plus de 6 mois</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-widest text-slate-400">Description du Projet</label>
                    <textarea 
                      required
                      rows={6}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none transition-all resize-none"
                      style={{focusRing: '2px solid #F97316'}}
                      placeholder="Donnez-nous le plus de détails possibles (Surface, objectifs, contraintes...)"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                      onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                    />
                  </div>

                  <div className="flex items-center gap-4 p-6 rounded-3xl border" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)'}}>
                    <Bot className="flex-shrink-0" size={28} style={{color: '#F97316'}} />
                    <p className="text-sm leading-relaxed" style={{color: 'rgba(15, 23, 42, 0.7)'}}>
                      Notre <span className="font-bold">Assistant IA technique</span> va générer une première analyse de complexité pour accélérer le traitement de votre demande par nos ingénieurs.
                    </p>
                  </div>

                  {/* CTA */}
                  <button 
                    type="submit"
                    className="w-full text-white py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all shadow-2xl transform active:scale-[0.98]"
                    style={{backgroundColor: '#0F172A'}}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
                  >
                    Envoyer ma demande de devis <Send size={24} />
                  </button>
                </div>
              </form>

              {/* Étapes de traitement */}
              <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm">
                {[
                  { step: '01', title: 'Réception', desc: 'Votre demande est enregistrée et vérifiée par notre équipe commerciale.' },
                  { step: '02', title: 'Analyse technique', desc: 'Les ingénieurs BTP / IT évaluent la faisabilité et les risques.' },
                  { step: '03', title: 'Retour sous 48h', desc: 'Vous recevez une estimation et les prochaines étapes proposées.' },
                ].map((item) => (
                  <div key={item.step} className="bg-white/70 border border-slate-200 rounded-2xl px-4 py-4 flex gap-3">
                    <span className="text-xs font-black rounded-xl px-3 py-1 tracking-[0.25em]" style={{color: '#F97316', backgroundColor: 'rgba(249, 115, 22, 0.1)'}}>
                      {item.step}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-800">{item.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12" style={{backgroundColor: '#F1F5F9'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-3" style={{color: '#0F172A'}}>Nous Localiser</h3>
            <p className="text-slate-600">Siège social à Brazzaville, République du Congo</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127491.54567816!2d15.2047!3d-4.2634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a6a33c2d9d8e2e7%3A0x7c3c3c3c3c3c3c3c!2sBrazzaville%2C%20Republic%20of%20the%20Congo!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation ING-GROUP"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuotePage;
