
import React from 'react';
import { MapPin, Calendar, ArrowUpRight, ChevronRight, CheckCircle, ShieldCheck, Users } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ id, title, category, location, year, image }) => {
  const baseUrl = image.split('?')[0];
  const generateSrc = (width: number) => `${baseUrl}?auto=format,compress&fit=crop&q=75&w=${width}&fm=webp`;
  
  const srcSet = `
    ${generateSrc(400)} 400w,
    ${generateSrc(600)} 600w,
    ${generateSrc(800)} 800w,
    ${generateSrc(1200)} 1200w
  `;

  return (
    <a 
      href={`#project-${id}`}
      className="group relative block overflow-hidden rounded-[3rem] bg-slate-900 shadow-xl hover:shadow-cyan-900/20 transition-all duration-700"
    >
      {/* Background Image Optimized */}
      <img 
        src={generateSrc(800)} 
        srcSet={srcSet}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        alt={`Projet ING-GROUPE : ${title}`}
        className="w-full aspect-[4/5] object-cover opacity-60 group-hover:opacity-30 transition-all duration-700 group-hover:scale-110"
        loading="lazy"
        decoding="async"
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end">
        {/* Top elements */}
        <div className="absolute top-10 left-10 right-10 flex justify-between items-start">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] px-5 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/10" style={{color: '#FB923C'}}>
            {category}
          </span>
          <div className="bg-white/20 backdrop-blur-xl p-3 rounded-full opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <ArrowUpRight size={24} className="text-white" />
          </div>
        </div>

        {/* Bottom Details */}
        <div className="transform translate-y-12 group-hover:translate-y-0 transition-transform duration-700 ease-out">
          <h4 className="text-3xl font-bold text-white mb-4 transition-colors leading-tight" onMouseEnter={(e) => e.currentTarget.style.color = '#FB923C'} onMouseLeave={(e) => e.currentTarget.style.color = 'white'}>
            {title}
          </h4>
          
          <div className="flex items-center gap-6 text-slate-300 text-sm mb-8">
            <div className="flex items-center gap-2">
              <MapPin size={16} style={{color: '#FB923C'}} />
              {location}
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} style={{color: '#FB923C'}} />
              {year}
            </div>
          </div>

          {/* KEY STATS STRIP - Visible on Hover */}
          <div className="grid grid-cols-2 gap-4 mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-150">
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/5">
              <ShieldCheck size={18} style={{color: '#FB923C'}} />
              <div className="leading-none">
                <p className="text-[10px] text-white/50 font-black uppercase tracking-tighter">Sécurité</p>
                <p className="text-xs font-bold text-white">Zéro Accident</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/5">
              <CheckCircle size={18} style={{color: '#10B981'}} />
              <div className="leading-none">
                <p className="text-[10px] text-white/50 font-black uppercase tracking-titter">Impact</p>
                <p className="text-xs font-bold text-white">100% Réussi</p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-300">
            <div className="inline-flex items-center gap-3 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl transition-all active:scale-95" style={{backgroundColor: '#F97316', boxShadow: '0 20px 25px -5px rgba(249, 115, 22, 0.3)'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FB923C'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F97316'}>
              Explorer l'étude de cas <ChevronRight size={18} strokeWidth={3} />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

export default ProjectCard;
