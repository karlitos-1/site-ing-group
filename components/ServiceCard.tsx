
import React, { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Service } from '../types';
import { getIcon } from '../constants';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  // Append WebP and resizing parameters to the Unsplash URL
  const optimizedImageUrl = `${service.imageUrl}&fm=webp&q=75&w=600`;

  return (
    <div className="group bg-white rounded-[2.5rem] overflow-hidden shadow-[0_4px_20px_-4px_rgba(30,58,138,0.05)] hover:shadow-[0_40px_80px_-15px_rgba(30,58,138,0.15)] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col h-full hover:scale-[1.02] hover:-translate-y-2 border border-slate-100">
      {/* Image Container with Loader Animation */}
      <div className={`relative h-60 overflow-hidden bg-slate-100 ${!isLoaded ? 'animate-pulse' : ''}`}>
        <img 
          src={optimizedImageUrl} 
          alt={service.title}
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          decoding="async"
        />
        
        {/* Placeholder gradient when not loaded */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
            <div className="w-12 h-12 border-4 rounded-full animate-spin" style={{borderColor: 'rgba(15, 23, 42, 0.1)', borderTopColor: '#0F172A'}}></div>
          </div>
        )}
        
        {/* Gradient Overlay for better contrast */}
        <div className={`absolute inset-0 transition-opacity duration-700 ${isLoaded ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'}`} style={{background: 'linear-gradient(to top, rgba(15, 23, 42, 0.6), transparent)'}}></div>

        {/* Icon Floating Badge - Enhanced with Glassmorphism */}
        <div className="absolute top-6 left-6 z-10">
          <div className="bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 border border-white/50" onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0F172A'; e.currentTarget.style.borderColor = '#1E40AF'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)'; }}>
            {getIcon(service.icon, "w-7 h-7 transition-colors duration-500")}
          </div>
        </div>

        {/* Action Button Overlay - Subtle indicator */}
        <div className={`absolute bottom-6 right-6 z-10 transition-all duration-500 delay-100 ${isLoaded ? 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0' : 'opacity-0'}`}>
          <div className="text-white p-3 rounded-full shadow-2xl" style={{backgroundColor: '#F97316', boxShadow: '0 20px 25px -5px rgba(249, 115, 22, 0.4)'}}>
            <Plus size={20} strokeWidth={2.5} />
          </div>
        </div>
      </div>
      
      <div className="p-10 flex flex-col flex-grow relative bg-white">
        {/* Animated Accent Bar */}
        <div className="absolute top-0 left-10 w-16 h-1 transform -translate-y-1/2 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left ease-out" style={{backgroundColor: '#F97316'}}></div>

        <h3 className="text-2xl font-bold mb-4 transition-colors leading-tight" style={{color: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.color = '#1E40AF'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>
          {service.title}
        </h3>
        
        <p className="text-slate-600 mb-10 flex-grow leading-relaxed line-clamp-3 group-hover:text-slate-700 transition-colors">
          {service.description}
        </p>

        <div className="mt-auto">
          <button className="inline-flex items-center gap-3 font-bold transition-all duration-300 group/btn" style={{color: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>
            <span className="relative">
              Détails du service
              <span className="absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left" style={{backgroundColor: '#F97316'}}></span>
            </span>
            <div className="bg-slate-50 p-2 rounded-full transition-all duration-300 group-hover/btn:translate-x-2" onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(249, 115, 22, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F1F5F9'}>
              <ArrowRight size={18} strokeWidth={2.5} className="group-hover/btn:" style={{transition: 'color 0.3s'}} />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
