import React from 'react';
import { Filter, Settings } from 'lucide-react';
import { PROJECTS } from '../../../constants';
import { THEME } from '../../../constants/theme';

const ProjectsTab: React.FC = () => {
  return (
    <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-8 ${THEME.spacing.card}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
        <div>
          <h3 className={THEME.typography.sectionTitle}>Projets du Groupe</h3>
          <p className="text-slate-500 text-sm">Gérez les réalisations affichées sur le site public.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            className={`flex items-center gap-2 text-sm font-semibold text-slate-600 bg-slate-50 px-4 py-2 ${THEME.borderRadius.button} border border-slate-200 ${THEME.transitions.normal} hover:bg-slate-100`}
            aria-label="Filtrer les projets"
          >
            <Filter size={14} /> Filtrer
          </button>
          <button
            className={`text-white px-6 py-3 ${THEME.borderRadius.button} font-bold flex items-center gap-2 ${THEME.transitions.normal} hover:shadow-lg hover:scale-105`}
            style={{ backgroundColor: THEME.colors.secondary }}
            aria-label="Ajouter un nouveau projet"
          >
            + Nouveau Projet
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className={`bg-slate-50 ${THEME.borderRadius.card} border border-slate-100 overflow-hidden group hover:shadow-lg ${THEME.transitions.normal}`}
          >
            <div className="h-44 overflow-hidden relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  className={`p-2 bg-white/90 backdrop-blur-md ${THEME.borderRadius.small} text-slate-600 ${THEME.transitions.normal} ${THEME.shadows.card} hover:scale-110`}
                  style={{ color: THEME.colors.neutral[600] }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = THEME.colors.primary)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = THEME.colors.neutral[600])}
                  aria-label={`Modifier le projet ${project.title}`}
                >
                  <Settings size={16} />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h4 className="font-bold text-slate-900">{project.title}</h4>
              <p className="text-xs text-slate-500">
                {project.location} • {project.year}
              </p>
              <p className="text-xs text-slate-600 line-clamp-2">{project.description}</p>
              <div className="flex items-center justify-between pt-2">
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded`}
                  style={{ color: THEME.colors.primary, backgroundColor: 'rgba(249, 115, 22, 0.1)' }}
                >
                  {project.category}
                </span>
                <button
                  className={`text-sm font-bold hover:underline ${THEME.transitions.normal}`}
                  style={{ color: THEME.colors.secondary }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = THEME.colors.primary)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = THEME.colors.secondary)}
                  aria-label={`Modifier ${project.title}`}
                >
                  Modifier
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsTab;
