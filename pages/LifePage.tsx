import React, { useState } from 'react';
import { Users, HeartHandshake, Globe2, Coffee, MapPin, Briefcase, ChevronDown } from 'lucide-react';

const LifePage: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "Comment se déroule le processus de recrutement ?",
      answer: "Notre processus de recrutement comprend généralement 3 étapes : un premier entretien RH pour évaluer votre profil et vos motivations, un entretien technique avec le chef de département pour évaluer vos compétences, et enfin un entretien final avec la direction. Le processus complet prend généralement 2 à 3 semaines."
    },
    {
      question: "Quelles sont les opportunités de formation et de développement ?",
      answer: "Nous offrons un parcours de formation continue à tous nos collaborateurs. Cela inclut des formations techniques régulières (sécurité, nouvelles technologies, certifications professionnelles), des formations en gestion de projet, et des opportunités de mentorat avec nos experts seniors. Nous investissons activement dans le développement des compétences de nos équipes."
    },
    {
      question: "Y a-t-il des possibilités de mobilité géographique ?",
      answer: "Oui, nous avons des bureaux à Brazzaville et Pointe-Noire, ainsi que des sites de projets dans plusieurs régions du Congo. Les collaborateurs ont l'opportunité de travailler sur différents sites selon les besoins des projets et leurs préférences personnelles. Nous facilitons les déplacements et assurons un accompagnement logistique."
    },
    {
      question: "Quelle est la culture d'entreprise chez ING-GROUPE ?",
      answer: "Notre culture repose sur trois piliers : l'esprit d'équipe, le respect mutuel et l'impact local. Nous valorisons la collaboration entre nos équipes BTP et IT, nous encourageons l'initiative et l'innovation, et nous sommes fiers de contribuer au développement du Congo. Nous maintenons un environnement de travail convivial avec un management accessible."
    },
    {
      question: "Quels sont les avantages offerts aux employés ?",
      answer: "Nous offrons un package compétitif incluant une rémunération attractive alignée sur le marché, une assurance santé, des opportunités de formation continue, un environnement de travail moderne et équipé, et la possibilité de travailler sur des projets d'envergure nationale. Nous organisons également des événements d'équipe réguliers pour renforcer la cohésion."
    },
    {
      question: "Comment ING-GROUPE favorise-t-il l'équilibre vie professionnelle-vie personnelle ?",
      answer: "Nous comprenons l'importance d'un bon équilibre de vie. Nous offrons des horaires de travail structurés, nous limitons les heures supplémentaires sauf exceptions critiques sur projets, et nous encourageons nos équipes à prendre leurs congés. Sur certains postes administratifs et IT, nous proposons également des arrangements de travail flexibles."
    },
    {
      question: "Y a-t-il des opportunités pour les jeunes diplômés ?",
      answer: "Absolument ! Nous accueillons régulièrement des jeunes diplômés et stagiaires. Nous avons un programme d'intégration structuré qui permet aux nouveaux talents d'apprendre aux côtés de professionnels expérimentés. C'est une excellente opportunité pour développer ses compétences sur des projets concrets et d'envergure."
    },
    {
      question: "Comment ING-GROUPE contribue-t-il au développement du Congo ?",
      answer: "Nous sommes profondément engagés dans le développement national. Tous nos projets visent à améliorer les infrastructures critiques du pays (routes, ponts, data centers, réseaux). Nous privilégions l'embauche locale, nous formons les talents congolais aux standards internationaux, et nous travaillons en étroite collaboration avec les institutions publiques et privées pour répondre aux besoins du pays."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const pillars = [
    {
      icon: <Users size={26} />,
      iconColor: '#0F172A',
      title: "Esprit d'équipe",
      desc: "Des équipes pluridisciplinaires BTP & IT qui travaillent ensemble, sur le terrain et au bureau.",
    },
    {
      icon: <HeartHandshake size={26} />,
      iconColor: '#F97316',
      title: "Respect & confiance",
      desc: "Une culture de proximité où chaque collaborateur peut s'exprimer et proposer des améliorations.",
    },
    {
      icon: <Globe2 size={26} />,
      iconColor: '#10B981',
      title: "Impact local",
      desc: "Des projets qui transforment concrètement le quotidien au Congo, du pont aux infrastructures IT.",
    },
  ];

  const highlights = [
    'Parcours d’intégration structuré pour chaque nouveau collaborateur',
    'Formations internes régulières (sécurité, nouvelles technologies, gestion de projet)',
    'Opportunités de mobilité entre Brazzaville, Pointe-Noire et sites projets',
    'Management accessible et disponible sur les sujets techniques et humains',
  ];

  return (
    <div className="pt-40 pb-20 bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200">
      {/* Hero Vie d'entreprise */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[3fr,2fr] gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm text-xs font-semibold tracking-[0.25em] uppercase" style={{color: '#0F172A'}}>
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{backgroundColor: '#F97316'}} />
              <span>Vie d'entreprise</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{color: '#0F172A'}}>
              Travailler chez <span style={{color: '#F97316'}}>ING-GROUPE</span>,
              <span className="block">c'est grandir avec le Congo.</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              Nous combinons l’exigence des grands groupes internationaux avec la souplesse d’une entreprise congolaise
              proche de ses équipes. Sur chaque projet, les talents juniors apprennent aux côtés de profils expérimentés.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-2xl border border-slate-100 px-4 py-4 flex items-center gap-3 shadow-sm">
                <Briefcase style={{color: '#0F172A'}} size={18} />
                <div>
                  <p className="font-semibold text-slate-800">Projets variés</p>
                  <p className="text-xs text-slate-500">BTP, IT, logistique, conseil…</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 px-4 py-4 flex items-center gap-3 shadow-sm">
                <Coffee style={{color: '#F97316'}} size={18} />
                <div>
                  <p className="font-semibold text-slate-800">Ambiance conviviale</p>
                  <p className="text-xs text-slate-500">Moments d'équipe réguliers.</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 px-4 py-4 flex items-center gap-3 shadow-sm">
                <MapPin style={{color: '#10B981'}} size={18} />
                <div>
                  <p className="font-semibold text-slate-800">Ancrage local</p>
                  <p className="text-xs text-slate-500">Présence à Brazzaville & Pointe-Noire.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Carte ambiance / photo */}
          <div className="hidden md:block">
            <div className="relative max-w-md ml-auto">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl border border-slate-200 bg-slate-900/5">
                <img
                  src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=1200"
                  alt="Équipe ING-GROUPE en réunion"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Piliers culturels */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{color: '#0F172A'}}>Nos 3 piliers au quotidien</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              La vie au sein d'ING-GROUPE s'organise autour de trois principes simples, appliqués sur l'ensemble de nos
              projets et de nos sites.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-5" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)'}}>
                  {React.cloneElement(p.icon, { style: { color: p.iconColor } })}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 md:p-10 shadow-md">
            <h2 className="text-2xl font-bold mb-6" style={{color: '#0F172A'}}>Ce que nous offrons à nos équipes</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-slate-700">
                  <span className="mt-1 h-2 w-2 rounded-full" style={{backgroundColor: '#F97316'}} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              FAQ
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{color: '#0F172A'}}>Questions Fréquentes</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Vous vous posez des questions sur la vie chez ING-GROUPE ? Voici les réponses aux questions les plus fréquentes.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl border-2 border-slate-200 overflow-hidden hover:border-orange-500/30 transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-100 transition-colors"
                >
                  <span className="font-bold text-slate-900 pr-4">{faq.question}</span>
                  <ChevronDown
                    size={24}
                    className={`flex-shrink-0 text-orange-600 transition-transform duration-300 ${
                      openFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFAQ === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-200 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl text-white">
            <h3 className="text-2xl font-bold mb-4">Vous avez d'autres questions ?</h3>
            <p className="text-slate-300 mb-6">
              Notre équipe RH est disponible pour répondre à toutes vos interrogations.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              style={{backgroundColor: '#F97316', color: 'white'}}
            >
              Contactez-nous
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LifePage;


