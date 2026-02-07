import React from 'react';
import { Award, Target, Eye, Users, Building2, TrendingUp, Shield, Lightbulb, Mail, Phone, Linkedin, Facebook, Twitter } from 'lucide-react';

const AboutPage: React.FC = () => {
  const team = [
    {
      name: 'M. Ilouoni Ngogninin',
      role: 'Directeur Général',
      bio: 'Expert en ingénierie et technologies avec plus de 20 ans d\'expérience dans le développement d\'infrastructures critiques au Congo.',
      image: 'Ilouoni Ngogninin.jpeg',
      location: 'Brazzaville, Congo',
      email: 'i.ngogninin@ing-groupe.cg',
      phone: '+242 06 687 54 22',
      linkedin: '#',
      facebook: '#'
    },
    {
      name: 'Mme. Esperiana ILOUONI',
      role: 'Directrice Technique',
      bio: 'Ingénieure civile spécialisée en infrastructures, diplômée de l\'École Polytechnique avec 15 ans d\'expérience en gestion de projets BTP.',
      image: 'Me.jpeg',
      location: 'Pointe-Noire, Congo',
      email: 'esperianailouoni@gmail.com',
      phone: '+242 06 530 22 35',
      linkedin: '#'
    },
    {
      name: 'M. Grace Mbondza',
      role: 'Responsable IT & Télécoms',
      bio: 'Expert en systèmes d\'information et réseaux, certifié CISCO et Microsoft, pilote de la transformation digitale des entreprises congolaises.',
      image: 'Me.jpeg',
      location: 'Brazzaville, Congo',
      email: 'd.makosso@ing-groupe.cg',
      phone: '+242 06 234 56 78',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Mme. Avé-Liorha ILOUONI',
      role: 'Chef de Département Formation',
      bio: 'Spécialiste en développement des compétences et formation professionnelle avec une expérience internationale de 10 ans.',
      image: 'Me.jpeg',
      location: 'Brazzaville, Congo',
      email: 's.bouesso@ing-groupe.cg',
      phone: '+242 06 345 67 89',
      linkedin: '#'
    }
  ];

  const values = [
    {
      icon: <Award className="w-10 h-10" />,
      title: 'Excellence',
      description: 'Nous visons la perfection dans chaque projet et chaque solution que nous délivrons.'
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Fiabilité',
      description: 'Notre engagement est notre parole. Nous respectons nos délais et nos promesses.'
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Collaboration',
      description: 'Le succès naît du travail d\'équipe et du partage des connaissances.'
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: 'Innovation',
      description: 'Nous anticipons les besoins futurs et créons des solutions durables.'
    }
  ];

  const achievements = [
    { icon: <Building2 />, value: '150+', label: 'Projets Réalisés' },
    { icon: <Users />, value: '45', label: 'Collaborateurs' },
    { icon: <TrendingUp />, value: '12+', label: 'Années d\'Expérience' },
    { icon: <Award />, value: '98%', label: 'Clients Satisfaits' }
  ];

  return (
    <div className="pt-40 pb-20 bg-slate-50">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-bold uppercase tracking-wider mb-6">
              À Propos d'ING-GROUPE
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{color: '#0F172A'}}>
              L'Excellence en Ingénierie au Congo
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Depuis 2012, ING-GROUPE est le partenaire stratégique privilégié du développement national au Congo. 
              Nous transformons les défis les plus complexes en opportunités durables.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {achievements.map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{backgroundColor: '#F97316'}}>
                  {React.cloneElement(item.icon as React.ReactElement, { 
                    className: 'text-white',
                    size: 28
                  })}
                </div>
                <p className="text-3xl font-bold mb-2" style={{color: '#F97316'}}>{item.value}</p>
                <p className="text-sm font-medium text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-lg">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{backgroundColor: '#F97316'}}>
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4" style={{color: '#0F172A'}}>Notre Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Fournir des solutions d'ingénierie et de technologies de classe mondiale qui contribuent 
                au développement durable du Congo. Nous nous engageons à livrer des projets d'infrastructure 
                critique et des solutions technologiques qui répondent aux standards internationaux.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-lg">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{backgroundColor: '#0F172A'}}>
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4" style={{color: '#0F172A'}}>Notre Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Être le leader incontesté en ingénierie et technologies au Congo, reconnu pour notre excellence 
                opérationnelle, notre innovation continue et notre impact positif sur le développement national. 
                Nous aspirons à être le partenaire de choix pour tous les grands projets d'infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{color: '#0F172A'}}>Nos Valeurs Fondamentales</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Les principes qui guident chacune de nos actions et décisions au quotidien.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-slate-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
              >
                <div className="text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{color: '#0F172A'}}>{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{color: '#0F172A'}}>Notre Direction</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Une équipe dirigeante expérimentée, passionnée et dévouée au succès de nos clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className={`bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${index === 0 ? 'md:col-span-2' : ''}`}>
                <div className={`flex flex-col ${index === 0 ? 'md:flex-row' : ''} items-center gap-6`}>
                  <div className="relative flex-shrink-0">
                    <div className={`${index === 0 ? 'w-40 h-40' : 'w-32 h-32'} rounded-2xl overflow-hidden shadow-lg`}>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className={`absolute -bottom-3 -right-3 ${index === 0 ? 'w-12 h-12' : 'w-10 h-10'} rounded-xl flex items-center justify-center`} style={{backgroundColor: '#F97316'}}>
                      <Award size={index === 0 ? 24 : 20} className="text-white" />
                    </div>
                  </div>
                  <div className={`flex-1 ${index === 0 ? 'text-center md:text-left' : 'text-center'}`}>
                    <h3 className={`${index === 0 ? 'text-3xl' : 'text-2xl'} font-bold mb-2`} style={{color: '#0F172A'}}>{member.name}</h3>
                    <p className={`${index === 0 ? 'text-xl' : 'text-lg'} font-semibold mb-3`} style={{color: '#F97316'}}>{member.role}</p>
                    <p className={`${index === 0 ? 'text-lg' : 'text-base'} text-slate-600 mb-4 leading-relaxed`}>{member.bio}</p>
                    
                    {/* Contact Information */}
                    <div className={`space-y-2 mb-4 ${index === 0 ? 'text-center md:text-left' : 'text-center'}`}>
                      <div className={`flex items-center ${index === 0 ? 'justify-center md:justify-start' : 'justify-center'} gap-2 text-slate-600`}>
                        <Eye size={16} />
                        <span className="text-sm font-medium">{member.location}</span>
                      </div>
                      <div className={`flex items-center ${index === 0 ? 'justify-center md:justify-start' : 'justify-center'} gap-2 text-slate-600`}>
                        <Mail size={16} />
                        <a href={`mailto:${member.email}`} className="text-sm font-medium hover:text-orange-600 transition-colors">{member.email}</a>
                      </div>
                      <div className={`flex items-center ${index === 0 ? 'justify-center md:justify-start' : 'justify-center'} gap-2 text-slate-600`}>
                        <Phone size={16} />
                        <a href={`tel:${member.phone}`} className="text-sm font-medium hover:text-orange-600 transition-colors">{member.phone}</a>
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className={`flex items-center ${index === 0 ? 'justify-center md:justify-start' : 'justify-center'} gap-3 pt-4 border-t border-slate-200`}>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
                          aria-label="LinkedIn"
                        >
                          <Linkedin size={18} />
                        </a>
                      )}
                      {member.facebook && (
                        <a
                          href={member.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
                          aria-label="Facebook"
                        >
                          <Facebook size={18} />
                        </a>
                      )}
                      {member.twitter && (
                        <a
                          href={member.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
                          aria-label="Twitter"
                        >
                          <Twitter size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{color: '#0F172A'}}>Notre Expertise</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Des compétences diversifiées au service de vos projets les plus ambitieux.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4" style={{color: '#0F172A'}}>Ingénierie & BTP</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Conception et réalisation de projets d'infrastructure</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Études techniques et supervision de travaux</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Ingénierie onshore et offshore</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Gestion de projets complexes</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4" style={{color: '#0F172A'}}>Technologies & IT</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Conseil en transformation digitale</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Développement d'applications sur mesure</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Infrastructure réseau et télécommunications</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#F97316'}} />
                  <span>Formation professionnelle et technique</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-12 text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à Collaborer avec Nous ?</h2>
            <p className="text-xl mb-8 text-slate-300">
              Discutons de votre prochain projet et découvrez comment nous pouvons vous aider à atteindre vos objectifs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105"
                style={{backgroundColor: '#F97316', color: 'white'}}
              >
                Nous Contacter
              </a>
              <a
                href="#services"
                className="px-8 py-4 rounded-xl font-bold text-lg bg-white text-slate-900 hover:bg-slate-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Nos Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
