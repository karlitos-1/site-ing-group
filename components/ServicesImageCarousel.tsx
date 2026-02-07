import React, { useState, useEffect } from 'react';

const ServicesImageCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    {
      src: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&q=70&w=1600",
      alt: "Salle de contrôle et équipements technologiques"
    },
    {
      src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&q=70&w=1600",
      alt: "Data center et infrastructure IT"
    },
    {
      src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=70&w=1600",
      alt: "Réseaux de télécommunication"
    },
    {
      src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=70&w=1600",
      alt: "Construction et génie civil"
    },
    {
      src: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&q=70&w=1600",
      alt: "Formation et développement des compétences"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-full">
      {images.map((image, index) => (
        <img
          key={index}
          src={image.src}
          srcSet={`
            ${image.src.replace('w=1600', 'w=600')} 600w,
            ${image.src.replace('w=1600', 'w=1200')} 1200w,
            ${image.src} 1600w,
            ${image.src.replace('w=1600', 'w=2000')} 2000w
          `}
          sizes="100vw"
          alt={image.alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-30' : 'opacity-0'
          }`}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-orange-500 scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Voir image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicesImageCarousel;
