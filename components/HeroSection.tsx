import React, { useState, useEffect } from 'react';
import { CheckCircle, TrendingUp, Users } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const backgroundImages = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=70&w=1600",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&q=70&w=1600",
    "Me.jpeg",
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=70&w=1600",
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=70&w=1600"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 6000); // Change every 6 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center text-white">
      {/* Animated Background Carousel */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-2000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`ING-GROUPE Background ${index + 1}`}
              className="w-full h-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{background: 'linear-gradient(to right, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.7))'}} />
        <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 20% 50%, rgba(249, 115, 22, 0.15), transparent 60%)'}} />
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-12 h-2.5'
                : 'w-2.5 h-2.5 hover:w-4'
            }`}
            style={{backgroundColor: index === currentIndex ? '#F97316' : 'rgba(255, 255, 255, 0.5)'}}
            aria-label={`Image ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
                <span className="h-2 w-2 rounded-full animate-pulse" style={{backgroundColor: '#10B981'}} />
                <span className="text-xs font-bold tracking-[0.25em] uppercase">Leader en Ingénierie & Technologies</span>
              </div>

              {/* Main Title */}
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
                Bâtir l'Avenir du Congo
                <span className="block mt-4 animate-in fade-in slide-in-from-left-8 duration-1000 delay-300" style={{color: '#FB923C'}}>
                  avec Excellence.
                </span>
              </h1>

              {/* Description */}
              <p className="text-xl md:text-2xl leading-relaxed max-w-3xl animate-in fade-in slide-in-from-left-8 duration-1000 delay-500" style={{color: 'rgba(255, 255, 255, 0.9)'}}>
                De l'ingénierie BTP aux infrastructures IT, ING-GROUPE transforme vos projets en réalité avec des standards internationaux sur le sol congolais.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-6 animate-in fade-in slide-in-from-left-8 duration-1000 delay-700">
                <a 
                  href="#services" 
                  className="group px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 active:scale-95"
                  style={{backgroundColor: '#F97316', color: 'white'}}
                >
                  <span className="flex items-center gap-2">
                    Découvrir nos Services
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </a>
                <a 
                  href="#contact" 
                  className="group px-10 py-5 rounded-2xl font-bold text-lg bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all transform hover:scale-105 active:scale-95"
                >
                  <span className="flex items-center gap-2">
                    Nous Contacter
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </a>
                <a 
                  href="https://wa.me/242061379292"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 active:scale-95 flex items-center gap-3"
                  style={{backgroundColor: '#25D366', color: 'white'}}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>WhatsApp</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              {/* Trust indicators with enhanced hover effects */}
              <div className="flex flex-wrap gap-6 pt-8 border-t border-white/10 animate-in fade-in slide-in-from-left-8 duration-1000 delay-1000">
                <div className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}}>
                    <CheckCircle size={28} style={{color: '#FB923C'}} />
                  </div>
                  <div>
                    <p className="font-bold text-2xl">150+</p>
                    <p className="text-sm" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Projets Réalisés</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}}>
                    <TrendingUp size={28} style={{color: '#FB923C'}} />
                  </div>
                  <div>
                    <p className="font-bold text-2xl">12+</p>
                    <p className="text-sm" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Années d'Excellence</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}}>
                    <Users size={28} style={{color: '#FB923C'}} />
                  </div>
                  <div>
                    <p className="font-bold text-2xl">45</p>
                    <p className="text-sm" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Collaborateurs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-white/70 uppercase tracking-widest font-bold">Défiler</span>
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
