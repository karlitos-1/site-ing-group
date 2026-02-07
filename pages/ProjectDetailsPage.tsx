
import React from 'react';
import { PROJECTS, COMPANY_INFO } from '../constants';
import { MapPin, Calendar, User, ArrowLeft, CheckCircle2, ChevronRight, Share2 } from 'lucide-react';

interface ProjectDetailsPageProps {
  projectId: string;
}

const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({ projectId }) => {
  const project = PROJECTS.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Projet Introuvable</h2>
        <a href="#projects" className="font-bold hover:underline flex items-center gap-2 transition-colors" style={{color: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>
          <ArrowLeft size={20} /> Retour aux projets
        </a>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Header */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-end">
        <div className="absolute inset-0">
          <img 
            src={`${project.image}&fm=webp&q=80&w=1600`} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <a 
            href="#projects" 
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Retour à la galerie
          </a>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="inline-block text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-lg" style={{backgroundColor: '#F97316', boxShadow: '0 10px 15px -3px rgba(249, 115, 22, 0.2)'}}>
                {project.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                {project.title}
              </h1>
            </div>
            
            <button className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/20 transition-all h-fit">
              <Share2 size={18} /> Partager
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-20">
            {/* Left Column: Details */}
            <div className="lg:col-span-2 space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold" style={{color: '#0F172A'}}>À Propos du Projet</h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  {project.description}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  L'engagement d'ING-GROUPE sur ce projet témoigne de notre volonté d'allier innovation technologique et robustesse structurelle. Nous avons mobilisé nos meilleures ressources pour répondre aux exigences spécifiques du climat congolais tout en respectant les standards internationaux les plus stricts.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                  <h3 className="font-bold mb-6 flex items-center gap-2" style={{color: '#0F172A'}}>
                    <CheckCircle2 style={{color: '#F97316'}} /> Points Clés
                  </h3>
                  <ul className="space-y-4">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#F97316'}}></div>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8 rounded-[2rem] border" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)'}}>
                  <h3 className="font-bold mb-6 flex items-center gap-2" style={{color: '#0F172A'}}>
                    <ChevronRight style={{color: '#F97316'}} /> Impact Local
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Ce projet a permis la création d'emplois locaux directs et a contribué au transfert de compétences vers les ingénieurs stagiaires de l'Université Marien Ngouabi.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white sticky top-32 shadow-2xl">
                <h3 className="text-xl font-bold mb-8 pb-4 border-b border-white/10">Fiche Technique</h3>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="bg-white/10 p-3 rounded-xl h-fit">
                      <User style={{color: '#F97316'}} size={20} />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Client</p>
                      <p className="font-bold">{project.client}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="bg-white/10 p-3 rounded-xl h-fit">
                      <MapPin style={{color: '#F97316'}} size={20} />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Localisation</p>
                      <p className="font-bold">{project.location}, Congo</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="bg-white/10 p-3 rounded-xl h-fit">
                      <Calendar style={{color: '#F97316'}} size={20} />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Année</p>
                      <p className="font-bold">{project.year}</p>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/10">
                    <p className="text-white/60 text-sm mb-6">
                      Vous avez un projet similaire ? Nos experts sont à votre disposition pour une étude personnalisée.
                    </p>
                    <a 
                      href="#contact" 
                      className="block w-full text-white text-center py-4 rounded-xl font-bold transition-all shadow-lg"
                      style={{backgroundColor: '#F97316', boxShadow: '0 10px 15px -3px rgba(249, 115, 22, 0.2)'}}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FB923C'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F97316'}
                    >
                      Nous contacter
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects or Call to Action */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8" style={{color: '#0F172A'}}>Prêt à bâtir l'avenir ?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#projects" 
              className="bg-white border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
              style={{color: '#0F172A'}}
            >
              Voir d'autres projets
            </a>
            <a 
              href={`mailto:${COMPANY_INFO.email}?subject=Demande d'information - ${project.title}`}
              className="text-white px-8 py-4 rounded-xl font-bold transition-all"
              style={{backgroundColor: '#0F172A'}}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
            >
              Demander des détails techniques
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailsPage;
