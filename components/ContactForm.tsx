
import React, { useState } from 'react';
import { Send, CheckCircle, Bot, Loader2, Sparkles, AlertCircle, Star } from 'lucide-react';
import { ContactFormData } from '../types';
import { analyzeContactRequest } from '../geminiService';
import { apiService } from '../services/apiService';

const ContactForm: React.FC = () => {
  const [formType, setFormType] = useState<'contact' | 'testimonial'>('contact');

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [testimonialData, setTestimonialData] = useState({
    client_name: '',
    email: '',
    client_company: '',
    client_position: '',
    content: '',
    rating: 5,
    project_type: ''
  });

  const [status, setStatus] = useState<'idle' | 'analyzing' | 'sending' | 'success'>('idle');
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formType === 'testimonial') {
      await handleTestimonialSubmit();
      return;
    }

    setStatus('analyzing');

    try {
      // Étape 1 : Analyse par l'IA
      const analysis = await analyzeContactRequest(formData);
      setAiAnalysis(analysis);

      // Étape 2 : Envoi des données au backend
      setStatus('sending');

      // Préparer les données pour l'API (ajouter phone si nécessaire)
      const submitData = {
        name: formData.name,
        email: formData.email,
        phone: '', // Peut être ajouté plus tard
        subject: formData.subject,
        message: formData.message
      };

      const response = await apiService.submitMessage(submitData);

      if (response.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        console.error('Erreur lors de l\'envoi:', response.error);
        alert('Erreur lors de l\'envoi du message. Veuillez réessayer.');
        setStatus('idle');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'envoi du message. Veuillez réessayer.');
      setStatus('idle');
    }
  };

  const handleTestimonialSubmit = async () => {
    setStatus('sending');

    try {
      const response = await apiService.submitTestimonial(testimonialData);

      if (response.success) {
        setStatus('success');
        setTestimonialData({
          client_name: '',
          email: '',
          client_company: '',
          client_position: '',
          content: '',
          rating: 5,
          project_type: ''
        });
      } else {
        console.error('Erreur lors de l\'envoi du témoignage:', response.error);
        alert('Erreur lors de l\'envoi du témoignage. Veuillez réessayer.');
        setStatus('idle');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'envoi du témoignage. Veuillez réessayer.');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white p-12 rounded-3xl shadow-xl text-center space-y-6 animate-in fade-in zoom-in duration-500 border border-emerald-100">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full">
          <CheckCircle size={40} />
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-bold text-slate-900">
            {formType === 'testimonial' ? 'Témoignage Envoyé !' : 'Demande Enregistrée !'}
          </h3>
          <p className="text-slate-600 max-w-sm mx-auto">
            {formType === 'testimonial'
              ? 'Merci pour votre témoignage ! Il sera visible sur notre site après validation.'
              : `L'IA d'ING-GROUPE a catégorisé votre demande comme ${aiAnalysis?.detectedCategory || "Prioritaire"}.`
            }
          </p>
        </div>

        {formType === 'contact' && aiAnalysis?.aiFeedback && (
          <div className="p-6 rounded-2xl border text-left" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)'}}>
            <div className="flex items-center gap-2 mb-2 font-bold text-sm" style={{color: '#0F172A'}}>
              <Bot size={18} style={{color: '#F97316'}} /> Feedback de l'Assistant
            </div>
            <p className="text-sm text-slate-700 italic">"{aiAnalysis.aiFeedback}"</p>
          </div>
        )}

        <button
          onClick={() => { setStatus('idle'); setAiAnalysis(null); }}
          className="font-semibold hover:underline transition-colors"
          style={{color: '#F97316'}}
          onMouseEnter={(e) => e.currentTarget.style.color = '#FB923C'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#F97316'}
        >
          {formType === 'testimonial' ? 'Envoyer un autre témoignage' : 'Envoyer un autre message'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
      {/* Form Type Toggle */}
      <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
        <button
          type="button"
          onClick={() => setFormType('contact')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
            formType === 'contact'
              ? 'text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
          style={formType === 'contact' ? {backgroundColor: '#0F172A'} : {}}
        >
          Message de Contact
        </button>
        <button
          type="button"
          onClick={() => setFormType('testimonial')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
            formType === 'testimonial'
              ? 'text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
          style={formType === 'testimonial' ? {backgroundColor: '#0F172A'} : {}}
        >
          Témoignage Client
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Overlay de traitement IA */}
        {(status === 'analyzing' || status === 'sending') && (
          <div className="absolute inset-0 z-10 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
            <div className="relative mb-6">
              <div className="absolute inset-0 rounded-full blur-2xl animate-pulse" style={{backgroundColor: 'rgba(249, 115, 22, 0.2)'}}></div>
              {status === 'analyzing' ? (
                <div className="text-white p-6 rounded-full relative" style={{backgroundColor: '#0F172A'}}>
                  <Sparkles size={48} className="animate-pulse" />
                </div>
              ) : (
                <div className="text-white p-6 rounded-full relative" style={{backgroundColor: '#F97316'}}>
                  <Loader2 size={48} className="animate-spin" />
                </div>
              )}
            </div>
            <h4 className="text-2xl font-bold mb-2" style={{color: '#0F172A'}}>
              {status === 'analyzing' ? "Analyse Intelligente..." : "Finalisation de l'envoi..."}
            </h4>
            <p className="text-slate-600 max-w-xs">
              {status === 'analyzing'
                ? "Notre IA identifie l'expert le plus qualifié pour répondre à votre problématique."
                : "Transmission sécurisée vers nos serveurs à Brazzaville."}
            </p>

            {status === 'analyzing' && (
              <div className="mt-8 flex gap-1">
                <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:-0.3s]" style={{backgroundColor: '#F97316'}}></span>
                <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:-0.15s]" style={{backgroundColor: '#F97316'}}></span>
                <span className="w-2 h-2 rounded-full animate-bounce" style={{backgroundColor: '#F97316'}}></span>
              </div>
            )}
          </div>
        )}

        {formType === 'contact' ? (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Nom Complet</label>
                <input
                  required
                  type="text"
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Professionnel</label>
                <input
                  required
                  type="email"
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  placeholder="jean@entreprise.cg"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Sujet de la demande</label>
              <div className="relative">
                <select
                  required
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all appearance-none"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                >
                  <option value="">Sélectionnez un domaine</option>
                  <option value="BTP">Génie Civil / BTP</option>
                  <option value="IT">Technologie & IT</option>
                  <option value="Consulting">Conseil Stratégique</option>
                  <option value="Logistique">Logistique & Transport</option>
                  <option value="Autre">Autre demande</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <Loader2 size={16} className="hidden" />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Votre Message</label>
              <textarea
                required
                rows={5}
                disabled={status !== 'idle'}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all resize-none"
                placeholder="Décrivez votre projet ou votre question..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
              />
            </div>

            <div className="p-4 rounded-xl border flex gap-3" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)'}}>
              <Bot size={20} className="flex-shrink-0" style={{color: '#F97316'}} />
              <p className="text-xs leading-relaxed" style={{color: '#0F172A'}}>
                <span className="font-bold">Analyse Intelligente :</span> En cliquant sur envoyer, notre IA analysera vos besoins pour vous mettre en relation avec l'expert ING-GROUPE le plus approprié.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Votre Nom</label>
                <input
                  required
                  type="text"
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  placeholder="Jean Dupont"
                  value={testimonialData.client_name}
                  onChange={(e) => setTestimonialData({...testimonialData, client_name: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email</label>
                <input
                  type="email"
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  placeholder="jean@entreprise.cg"
                  value={testimonialData.email || ''}
                  onChange={(e) => setTestimonialData({...testimonialData, email: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Entreprise (optionnel)</label>
                <input
                  type="text"
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  placeholder="ING-GROUPE Congo"
                  value={testimonialData.client_company}
                  onChange={(e) => setTestimonialData({...testimonialData, client_company: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Poste (optionnel)</label>
                <input
                  type="text"
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  placeholder="Directeur IT"
                  value={testimonialData.client_position}
                  onChange={(e) => setTestimonialData({...testimonialData, client_position: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Votre Témoignage</label>
              <textarea
                required
                rows={5}
                disabled={status !== 'idle'}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all resize-none"
                placeholder="Partagez votre expérience avec ING-GROUPE..."
                value={testimonialData.content}
                onChange={(e) => setTestimonialData({...testimonialData, content: e.target.value})}
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Note (sur 5 étoiles)</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      disabled={status !== 'idle'}
                      onClick={() => setTestimonialData({...testimonialData, rating: star})}
                      className="text-2xl transition-colors"
                      style={{color: star <= testimonialData.rating ? '#F97316' : '#E2E8F0'}}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Type de Projet</label>
                <select
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all"
                  value={testimonialData.project_type}
                  onChange={(e) => setTestimonialData({...testimonialData, project_type: e.target.value})}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                >
                  <option value="">Sélectionnez un type</option>
                  <option value="BTP">Génie Civil / BTP</option>
                  <option value="IT">Technologie & IT</option>
                  <option value="Consulting">Conseil Stratégique</option>
                  <option value="Logistique">Logistique & Transport</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl border flex gap-3" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)'}}>
              <Star size={20} className="flex-shrink-0" style={{color: '#F97316'}} />
              <p className="text-xs leading-relaxed" style={{color: '#0F172A'}}>
                <span className="font-bold">Témoignage Client :</span> Votre retour nous aide à améliorer nos services. Tous les témoignages sont vérifiés avant publication.
              </p>
            </div>
          </>
        )}

        <button
          disabled={status !== 'idle'}
          className="w-full text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-xl"
          style={{backgroundColor: '#0F172A'}}
          onMouseEnter={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.backgroundColor = '#F97316'; }}
          onMouseLeave={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.backgroundColor = '#0F172A'; }}
        >
          {formType === 'testimonial' ? 'Envoyer le Témoignage' : 'Lancer l\'analyse & Envoyer'} <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
