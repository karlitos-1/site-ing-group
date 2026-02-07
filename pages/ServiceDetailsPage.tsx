import React from 'react';
import { SERVICES, getIcon } from '../constants';
import { ArrowLeft, CheckCircle2, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

interface ServiceDetailsPageProps {
  serviceId: string;
}

const ServiceDetailsPage: React.FC<ServiceDetailsPageProps> = ({ serviceId }) => {
  const navigate = (hash: string) => {
    window.location.hash = hash;
  };

  const service = SERVICES.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Service non trouvé</h1>
        <p className="text-slate-600 mb-8">Le service demandé n'existe pas.</p>
        <button
          onClick={() => navigate('#services')}
          className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
        >
          Retour aux services
        </button>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden text-white" style={{backgroundColor: '#0F172A'}}>
        <div className="absolute inset-0">
          <img
            src={service.imageUrl + '&w=1200'}
            srcSet={`${service.imageUrl}&w=600 600w, ${service.imageUrl}&w=1200 1200w`}
            sizes="100vw"
            alt={service.title}
            className="w-full h-full object-cover opacity-30"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40" />
        </div>

        <div className="relative z-10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => navigate('#services')}
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft size={20} />
              Retour aux services
            </button>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                    {getIcon(service.icon, "w-12 h-12")}
                  </div>
                  <div className="px-4 py-2 bg-orange-500/20 rounded-full text-sm font-semibold text-orange-300">
                    Service Expert
                  </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold mb-6">{service.title}</h1>
                <p className="text-xl text-slate-300 leading-relaxed">{service.description}</p>
              </div>

              <div className="lg:text-right">
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                  <h3 className="text-2xl font-bold mb-6">Prêt à commencer ?</h3>
                  <p className="text-slate-300 mb-8">Notre équipe d'experts analyse votre projet sous 48h.</p>
                  <button
                    onClick={() => navigate('#quote')}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
                  >
                    Demander un devis gratuit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Notre approche</h2>

              <div className="space-y-8 mb-12">
                <div className="bg-slate-50 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Étude et diagnostic</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Nous commençons par une analyse approfondie de vos besoins et contraintes.
                    Notre équipe d'experts réalise un audit complet pour identifier les meilleures solutions.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Conception et planification</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Sur la base de notre analyse, nous élaborons une solution sur mesure avec un planning détaillé
                    et une estimation précise des ressources nécessaires.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Exécution et suivi</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Notre équipe assure la mise en œuvre avec un suivi rigoureux des délais et de la qualité.
                    Nous maintenons une communication transparente tout au long du projet.
                  </p>
                </div>
              </div>

              {/* Benefits */}
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Avantages de notre service</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "Expertise locale et internationale",
                  "Équipe certifiée et expérimentée",
                  "Suivi personnalisé et transparent",
                  "Garantie de qualité et délais",
                  "Support technique continu",
                  "Solutions adaptées au contexte congolais"
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 style={{color: '#F97316'}} size={24} />
                    <span className="text-slate-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Contact Info */}
              <div className="bg-slate-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Contactez-nous</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone style={{color: '#F97316'}} size={20} />
                    <div>
                      <p className="font-semibold text-slate-900">Téléphone</p>
                      <p className="text-slate-600">+242 06 687 54 22</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail style={{color: '#F97316'}} size={20} />
                    <div>
                      <p className="font-semibold text-slate-900">Email</p>
                      <p className="text-slate-600">contact@ing-groupe.cg</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin style={{color: '#F97316'}} size={20} />
                    <div>
                      <p className="font-semibold text-slate-900">Adresse</p>
                      <p className="text-slate-600 text-sm">17 Rue de la Mission<br/>Centre-ville, Brazzaville</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Besoin d'une consultation ?</h3>
                <p className="mb-6 opacity-90">Notre équipe technique est disponible pour répondre à vos questions.</p>
                <button
                  onClick={() => navigate('#contact')}
                  className="w-full bg-white text-orange-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                >
                  Nous contacter <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailsPage;
