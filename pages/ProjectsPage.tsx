
import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';

const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState('Tous');
  const categories = ['Tous', 'BTP', 'IT', 'Logistique', 'Conseil'];

  const filteredProjects = filter === 'Tous' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-40 pb-20">
      <section className="py-24 text-white relative overflow-hidden" style={{backgroundColor: '#0F172A'}}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Nos Réalisations</h1>
          <p className="text-xl max-w-2xl mx-auto" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
            Des infrastructures critiques aux solutions digitales, découvrez comment ING-GROUPE transforme le paysage du Congo.
          </p>
        </div>
      </section>

      <section className="py-20" style={{backgroundColor: '#F8FAFC'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  filter === cat 
                  ? 'text-white shadow-xl scale-105' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                style={filter === cat ? {backgroundColor: '#0F172A'} : {}}
                onMouseEnter={filter !== cat ? (e) => e.currentTarget.style.backgroundColor = '#E2E8F0' : undefined}
                onMouseLeave={filter !== cat ? (e) => e.currentTarget.style.backgroundColor = '#F1F5F9' : undefined}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((p, i) => (
              <div key={i} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                <ProjectCard {...p} />
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-400 text-xl italic">Aucun projet trouvé dans cette catégorie pour le moment.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
