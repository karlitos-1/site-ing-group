import React, { useState } from 'react';
import { Calendar, MapPin, Users, Trophy, Code, Lightbulb, Target, ArrowRight, CheckCircle2 } from 'lucide-react';

const HackatonPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    experience: '',
    motivation: '',
    teamSize: 'solo'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  const prizes = [
    { place: '1er Prix', amount: '5 000 000 FCFA', description: 'Prix principal + accompagnement personnalisé' },
    { place: '2ème Prix', amount: '3 000 000 FCFA', description: 'Prix d\'excellence + mentorat' },
    { place: '3ème Prix', amount: '2 000 000 FCFA', description: 'Prix innovation + formation' },
    { place: 'Prix Spéciaux', amount: '1 000 000 FCFA', description: 'Catégories: Impact social, Éco-innovation, Accessibilité' }
  ];

  const schedule = [
    { time: '08:00 - 09:00', event: 'Accueil et petit-déjeuner' },
    { time: '09:00 - 09:30', event: 'Cérémonie d\'ouverture' },
    { time: '09:30 - 10:00', event: 'Présentation des défis' },
    { time: '10:00 - 13:00', event: 'Phase de développement (Session 1)' },
    { time: '13:00 - 14:00', event: 'Pause déjeuner' },
    { time: '14:00 - 17:00', event: 'Phase de développement (Session 2)' },
    { time: '17:00 - 18:00', event: 'Présentations intermédiaires' },
    { time: '18:00 - 19:00', event: 'Dîner et networking' },
    { time: '19:00 - 22:00', event: 'Phase de développement (Session 3)' },
    { time: '22:00 - 23:00', event: 'Présentations finales' },
    { time: '23:00 - 00:00', event: 'Cérémonie de clôture et remise des prix' }
  ];

  return (
    <div className="pt-40 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden text-white" style={{backgroundColor: '#0F172A'}}>
        <div className="absolute inset-0">
          <img
            src="Me.jpeg"
            alt="Hackaton ING Group"
            className="w-full h-full object-cover opacity-30"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40" />
        </div>

        <div className="relative z-10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 px-4 py-2 rounded-full mb-6">
                <Code size={16} />
                <span className="text-orange-300 text-sm font-semibold">Événement Technologique</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                HACKATON <span style={{color: '#F97316'}}>ING Group</span>
              </h1>

              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Rejoignez-nous pour 48h d'innovation intensive ! Développeurs, designers et entrepreneurs,
                venez créer des solutions technologiques qui transformeront l'avenir du Congo.
              </p>

              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar size={20} />
                  <span>15-17 Mars 2026</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin size={20} />
                  <span>Brazzaville, Congo</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Users size={20} />
                  <span>Jusqu'à 100 participants</span>
                </div>
              </div>

              <button
                onClick={() => {
                  const element = document.getElementById('register');
                  element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                S'inscrire maintenant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">À propos du Hackaton</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Le Hackaton ING Group est bien plus qu'un simple concours de programmation.
              C'est un événement qui rassemble les talents congolais pour résoudre des défis concrets
              et contribuer au développement technologique de notre pays.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Lightbulb style={{color: '#F97316'}} size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Innovation</h3>
              <p className="text-slate-600">
                Créez des solutions innovantes répondant aux défis réels du Congo dans les domaines
                de la santé, l'éducation, l'agriculture et les services publics.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users style={{color: '#1E40AF'}} size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Collaboration</h3>
              <p className="text-slate-600">
                Travaillez en équipe avec des développeurs, designers, experts métier et mentors
                pour créer des projets complets et viables.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Trophy style={{color: '#10B981'}} size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Récompenses</h3>
              <p className="text-slate-600">
                Gagnez des prix attractifs et bénéficiez d'un accompagnement personnalisé
                pour développer votre projet après l'événement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Programme Détaillé</h2>
            <p className="text-lg text-slate-600">48h intenses d'innovation et de création</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div key={index} className="flex gap-6 p-6 bg-white rounded-xl shadow-sm border border-slate-200">
                  <div className="flex-shrink-0 w-24 text-sm font-bold text-orange-600">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 font-medium">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Prix et Récompenses</h2>
            <p className="text-lg text-slate-600">Des récompenses exceptionnelles pour les meilleurs projets</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {prizes.map((prize, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-2xl border border-slate-200 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Trophy style={{color: '#F97316'}} size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{prize.place}</h3>
                <p className="text-2xl font-bold text-orange-600 mb-4">{prize.amount}</p>
                <p className="text-sm text-slate-600">{prize.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section - Enhanced */}
      <section id="register" className="py-20 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #0F172A 0%, #1e293b 50%, #334155 100%)'}}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}} />
        </div>
        
        {/* Accent Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border-2 border-orange-500/30 px-6 py-3 rounded-full mb-6 animate-pulse">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              <span className="text-orange-300 text-sm font-bold uppercase tracking-wider">Inscriptions Ouvertes</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Inscription au Hackaton</h2>
            <p className="text-xl text-slate-300">
              Rejoignez-nous pour cet événement exceptionnel ! L'inscription est <span className="text-green-400 font-bold">gratuite</span>.
            </p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 style={{color: '#10B981'}} size={40} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Inscription réussie !</h3>
              <p className="text-slate-300 mb-8">
                Merci pour votre inscription. Vous recevrez un email de confirmation dans les prochaines 24h
                avec tous les détails pratiques pour l'événement.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-bold transition-all"
              >
                Retour au formulaire
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-white/20 shadow-2xl">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="Votre prénom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="Votre nom"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="votre.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="+242 XX XX XX XX"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Entreprise / Organisation
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                  placeholder="Nom de votre entreprise ou organisation"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Niveau d'expérience
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px center',
                      backgroundSize: '20px'
                    }}
                  >
                    <option value="" style={{backgroundColor: '#1e293b', color: '#94a3b8'}}>Sélectionnez votre niveau</option>
                    <option value="beginner" style={{backgroundColor: '#1e293b', color: 'white'}}>Débutant</option>
                    <option value="intermediate" style={{backgroundColor: '#1e293b', color: 'white'}}>Intermédiaire</option>
                    <option value="advanced" style={{backgroundColor: '#1e293b', color: 'white'}}>Avancé</option>
                    <option value="expert" style={{backgroundColor: '#1e293b', color: 'white'}}>Expert</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Participation
                  </label>
                  <select
                    name="teamSize"
                    value={formData.teamSize}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px center',
                      backgroundSize: '20px'
                    }}
                  >
                    <option value="solo" style={{backgroundColor: '#1e293b', color: 'white'}}>Solo</option>
                    <option value="team" style={{backgroundColor: '#1e293b', color: 'white'}}>En équipe (2-4 personnes)</option>
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Motivation et expérience (optionnel)
                </label>
                <textarea
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                  placeholder="Parlez-nous de vos motivations, de vos compétences et de vos expériences passées..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl flex items-center gap-2 mx-auto"
                >
                  S'inscrire au Hackaton
                  <ArrowRight size={20} />
                </button>
                <p className="text-sm text-slate-400 mt-4">
                  * Champs obligatoires
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default HackatonPage;
