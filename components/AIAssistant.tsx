
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { askAssistant } from '../geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Bienvenue chez ING-GROUPE. Je suis votre assistant virtuel. Comment puis-je vous renseigner sur nos services d'ingénierie au Congo ?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const botResponse = await askAssistant(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse || "Désolé, je ne parviens pas à traiter votre demande. Contactez-nous au +242 06 123 4567." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center"
        style={{backgroundColor: '#0F172A'}}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
        aria-label="Assistant IA"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[550px] bg-white rounded-3xl shadow-2xl flex flex-col border border-slate-100 animate-in slide-in-from-bottom-4 duration-300 overflow-hidden">
          <div className="p-6 text-white" style={{backgroundColor: '#0F172A'}}>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl" style={{backgroundColor: '#F97316'}}>
                <Bot size={24} className="text-white" />
              </div>
              <div>
                <h4 className="font-bold">Expert IA ING</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{backgroundColor: '#10B981'}}></span>
                  <p className="text-[10px] uppercase tracking-widest font-bold" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Disponible</p>
                </div>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'text-white rounded-tr-none shadow-md' 
                  : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                }`}
                style={msg.role === 'user' ? {backgroundColor: '#0F172A'} : {}}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 rounded-tl-none flex items-center gap-3">
                  <Loader2 size={18} className="animate-spin" style={{color: '#F97316'}} />
                  <span className="text-xs text-slate-400">Analyse de votre demande...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="Votre message..."
                className="flex-grow px-4 py-3 bg-slate-100 border-none rounded-xl text-sm transition-all outline-none"
                style={{focusRing: '2px solid #F97316'}}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'transparent'}
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="text-white p-3 rounded-xl disabled:opacity-50 transition-colors"
                style={{backgroundColor: '#0F172A'}}
                onMouseEnter={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.backgroundColor = '#F97316'; }}
                onMouseLeave={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.backgroundColor = '#0F172A'; }}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
