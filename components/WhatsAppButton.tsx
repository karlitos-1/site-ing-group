import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "242061379292";
  const message = encodeURIComponent("Bonjour ING-GROUPE, je souhaite avoir plus d'informations sur vos services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-50 group"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <div className="relative">
        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full animate-ping opacity-25" style={{backgroundColor: '#25D366'}}></div>
        
        {/* Button */}
        <div 
          className="relative flex items-center gap-3 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          style={{backgroundColor: '#25D366'}}
        >
          <MessageCircle className="w-6 h-6" />
          <span className="hidden sm:inline font-medium">WhatsApp</span>
        </div>
      </div>

      {/* Tooltip on hover */}
      <div 
        className="absolute bottom-full right-0 mb-2 px-3 py-2 text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none"
        style={{backgroundColor: '#0F172A', color: 'white'}}
      >
        Écrivez-nous sur WhatsApp
      </div>
    </a>
  );
};

export default WhatsAppButton;
