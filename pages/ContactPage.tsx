
import React from 'react';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const ContactPage: React.FC = () => {
  const offices = [
    { city: "Brazzaville (Siège)", address: COMPANY_INFO.addressBrazzaville, phone: COMPANY_INFO.phone, email: COMPANY_INFO.email },
    { city: "Pointe-Noire", address: COMPANY_INFO.addressPointeNoire, phone: COMPANY_INFO.phone, email: COMPANY_INFO.email }
  ];

  return (
    <div className="pt-40 pb-20" style={{backgroundColor: '#F8FAFC'}}>
      {/* Hero Contact plus premium */}
      <section className="relative py-20 text-white overflow-hidden" style={{background: 'linear-gradient(135deg, #334155 0%, #1e293b 50%, #334155 100%)'}}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-10" />
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 20% 50%, rgba(249, 115, 22, 0.3), transparent 60%)'}} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-[3fr,2fr] gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-[0.25em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{backgroundColor: '#F97316'}} />
                <span>Contact & Devis</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Parlez-nous de
                <span className="block" style={{color: '#FB923C'}}>votre prochain chantier.</span>
              </h1>
              <p className="text-lg md:text-xl max-w-2xl" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                Une question technique, un appel d'offres, un besoin urgent sur site&nbsp;? Nos équipes à Brazzaville et
                Pointe-Noire répondent sous 24 à 48h avec un premier diagnostic.
              </p>
              <div className="flex flex-wrap gap-6 text-[11px] font-black uppercase tracking-[0.25em]" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20">
                  BTP & Infrastructures
                </span>
                <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20">
                  IT & Réseaux
                </span>
                <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20">
                  Conseil & Audit
                </span>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="rounded-[3rem] bg-white/5 border border-white/10 p-6 backdrop-blur-xl shadow-2xl space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981'}}>
                    <Clock size={20} />
                  </div>
                  <div className="text-sm" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                    <p className="font-semibold uppercase tracking-[0.2em] text-xs">Délai moyen de réponse</p>
                    <p className="text-lg font-bold">Sous 24h ouvrées</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                  « Chaque demande est analysée par nos ingénieurs avant de vous répondre, afin de vous proposer une
                  approche réaliste, adaptée au terrain congolais et à vos contraintes de délai. »
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone principale */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Info Column */}
            <div className="lg:col-span-1 space-y-12">
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-900">Coordonnées</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl h-fit" style={{backgroundColor: 'rgba(15, 23, 42, 0.1)', color: '#1E40AF'}}><Phone size={20} /></div>
                    <div>
                      <h4 className="font-bold text-slate-900">Téléphone</h4>
                      <p className="text-slate-500">{COMPANY_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl h-fit" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}><Mail size={20} /></div>
                    <div>
                      <h4 className="font-bold text-slate-900">Email</h4>
                      <p className="text-slate-500">{COMPANY_INFO.email}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600 h-fit"><Clock size={20} /></div>
                    <div>
                      <h4 className="font-bold text-slate-900">Heures d'ouverture</h4>
                      <p className="text-slate-500">Lun - Ven: 08:00 - 18:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-900">Nos Bureaux</h2>
                <div className="grid gap-6">
                  {offices.map((office, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                      <h4 className="font-bold mb-3 flex items-center gap-2" style={{color: '#0F172A'}}>
                        <MapPin size={18} style={{color: '#F97316'}} /> {office.city}
                      </h4>
                      <p className="text-sm text-slate-600 mb-2">{office.address}</p>
                      <p className="text-xs text-slate-400 font-medium">{office.email}</p>
                    </div>
                  ))}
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
                  href="https://wa.me/242061379292"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  style={{backgroundColor: '#25D366'}}
                >
                  Écrire sur WhatsApp
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[2.5rem] p-2 shadow-2xl border border-slate-100" style={{boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.1)'}}>
                <ContactForm />
              </div>
              <div className="mt-6 grid sm:grid-cols-3 gap-4 text-xs text-slate-500">
                <div>
                  <p className="font-semibold text-slate-700 mb-1">Confidentialité</p>
                  <p>Vos données ne sont utilisées que pour analyser votre demande et vous répondre.</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700 mb-1">Langues</p>
                  <p>Échanges possibles en français, anglais et lingala selon vos équipes.</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700 mb-1">Projets publics & privés</p>
                  <p>Habitués aux procédures administratives et aux grands comptes privés.</p>
                </div>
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
              title="Localisation ING-GROUPE"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Quick FAQ Section */}
      <section className="py-20" style={{backgroundColor: '#F8FAFC'}}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold" style={{color: '#0F172A'}}>Questions Fréquentes</h3>
          </div>
          <div className="grid gap-6">
            {[
              { q: "Quels sont vos délais pour un devis BTP ?", a: "Pour les projets standards, nous fournissons un chiffrage préliminaire sous 3 à 5 jours ouvrés après visite du site." },
              { q: "Intervenez-vous en dehors de Brazzaville ?", a: "Oui, ING-GROUPE dispose d'équipes mobiles capables d'intervenir sur l'ensemble du territoire national congolais." },
              { q: "Proposez-vous du support technique 24/7 ?", a: "Nous proposons des contrats de maintenance IT et réseau incluant une astreinte 24h/24 pour nos clients stratégiques." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-3">
                  <MessageCircle style={{color: '#F97316'}} size={20} /> {item.q}
                </h4>
                <p className="text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
