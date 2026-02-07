
import React, { useState } from 'react';
import { CAREERS } from '../constants';
import { Briefcase, MapPin, Clock, ArrowUpRight, CheckCircle, Mail, Upload, X, FileText, AlertCircle } from 'lucide-react';

const CareersPage: React.FC = () => {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [applicationData, setApplicationData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    coverLetter: '',
    linkedinUrl: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState<{cv?: File, motivation?: File}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'cv' | 'motivation') => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type and size
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!validTypes.includes(file.type)) {
        alert('Type de fichier non valide. Veuillez télécharger un PDF ou un document Word.');
        return;
      }

      if (file.size > maxSize) {
        alert('Le fichier est trop volumineux. La taille maximale est de 5MB.');
        return;
      }

      setUploadedFiles(prev => ({ ...prev, [type]: file }));
    }
  };

  const handleRemoveFile = (type: 'cv' | 'motivation') => {
    setUploadedFiles(prev => {
      const newFiles = { ...prev };
      delete newFiles[type];
      return newFiles;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setApplicationData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!uploadedFiles.cv) {
      alert('Veuillez télécharger votre CV.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setShowApplicationForm(false);
        setSubmitSuccess(false);
        setApplicationData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          coverLetter: '',
          linkedinUrl: ''
        });
        setUploadedFiles({});
        setSelectedJob(null);
      }, 3000);
    }, 2000);
  };

  const handleApply = (jobId: string) => {
    setSelectedJob(jobId);
    setShowApplicationForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-40 pb-20 bg-slate-50">
      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl my-8">
            <div className="p-8 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Postuler à cette offre</h2>
                <p className="text-slate-600 mt-1">
                  {selectedJob && CAREERS.find(j => j.id === selectedJob)?.title}
                </p>
              </div>
              <button
                onClick={() => setShowApplicationForm(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Fermer"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle style={{color: '#10B981'}} size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Candidature envoyée !</h3>
                <p className="text-slate-600">
                  Merci pour votre candidature. Notre équipe RH examinera votre dossier et vous contactera sous 7 jours ouvrables.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="p-8 space-y-6">
                {/* Personal Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={applicationData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Nom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={applicationData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={applicationData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="votre.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={applicationData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="+242 XX XX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    LinkedIn (optionnel)
                  </label>
                  <input
                    type="url"
                    name="linkedinUrl"
                    value={applicationData.linkedinUrl}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="https://linkedin.com/in/votre-profil"
                  />
                </div>

                {/* CV Upload */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    CV <span className="text-red-500">*</span>
                  </label>
                  {!uploadedFiles.cv ? (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all">
                      <Upload size={32} className="text-slate-400 mb-2" />
                      <p className="text-sm font-medium text-slate-600">Cliquez pour télécharger votre CV</p>
                      <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX - Max 5MB</p>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleFileUpload(e, 'cv')}
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <FileText size={24} className="text-green-600" />
                        <div>
                          <p className="font-medium text-slate-900">{uploadedFiles.cv.name}</p>
                          <p className="text-sm text-slate-500">{(uploadedFiles.cv.size / 1024).toFixed(2)} KB</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile('cv')}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <X size={20} className="text-red-600" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Cover Letter Upload */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Lettre de motivation (optionnel)
                  </label>
                  {!uploadedFiles.motivation ? (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all">
                      <Upload size={32} className="text-slate-400 mb-2" />
                      <p className="text-sm font-medium text-slate-600">Cliquez pour télécharger votre lettre</p>
                      <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX - Max 5MB</p>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleFileUpload(e, 'motivation')}
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <FileText size={24} className="text-green-600" />
                        <div>
                          <p className="font-medium text-slate-900">{uploadedFiles.motivation.name}</p>
                          <p className="text-sm text-slate-500">{(uploadedFiles.motivation.size / 1024).toFixed(2)} KB</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile('motivation')}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <X size={20} className="text-red-600" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Additional Message */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Message additionnel (optionnel)
                  </label>
                  <textarea
                    name="coverLetter"
                    value={applicationData.coverLetter}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                    placeholder="Parlez-nous de votre motivation et de vos compétences..."
                  />
                </div>

                {/* Info Banner */}
                <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-900">
                    Vos données personnelles seront traitées de manière confidentielle et utilisées uniquement dans le cadre de votre candidature.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowApplicationForm(false)}
                    className="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-bold hover:bg-slate-100 transition-all"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !uploadedFiles.cv}
                    className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Mail size={20} />
                        Envoyer ma candidature
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}>
                Recrutement
              </div>
              <h1 className="text-4xl md:text-6xl font-bold" style={{color: '#0F172A'}}>Rejoignez l'Aventure ING-GROUPE</h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Vous êtes passionné par l'ingénierie, l'innovation et le développement du Congo ? Nous recherchons des talents prêts à bâtir le futur avec nous.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {['Culture d\'excellence', 'Impact réel au Congo', 'Formation continue', 'Environnement moderne'].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <CheckCircle style={{color: '#F97316'}} size={20} />
                    <span className="font-semibold text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000" alt="Équipe au travail" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Listing + culture */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2" style={{color: '#0F172A'}}>Postes Ouverts</h2>
              <p className="text-slate-500">Trouvez votre prochaine opportunité de carrière.</p>
            </div>
            <div className="bg-slate-100 p-1 rounded-xl flex">
              <button className="px-6 py-2 bg-white rounded-lg shadow-sm text-sm font-bold" style={{color: '#0F172A'}}>Tout voir</button>
              <button className="px-6 py-2 text-sm font-medium text-slate-500 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#0F172A'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}>Technique</button>
              <button className="px-6 py-2 text-sm font-medium text-slate-500 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#0F172A'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}>Support</button>
            </div>
          </div>

          <div className="space-y-4">
            {CAREERS.map((job) => (
              <div key={job.id} className="group bg-white border border-slate-100 p-6 md:p-8 rounded-3xl hover:shadow-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-6" onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.3)'} onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}>
                <div className="flex gap-6 items-center">
                  <div className="p-4 rounded-2xl transition-colors" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F97316'; e.currentTarget.style.color = 'white'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(249, 115, 22, 0.1)'; e.currentTarget.style.color = '#F97316'; }}>
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:transition-colors" style={{transition: 'color 0.3s'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                      <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                      <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600">{job.department}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleApply(job.id)}
                  className="flex items-center justify-center gap-2 text-white px-6 py-3 rounded-xl font-bold transition-colors" 
                  style={{backgroundColor: '#0F172A'}} 
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'} 
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
                >
                  Postuler <ArrowUpRight size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Culture & avantages */}
          <div className="mt-24 grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 space-y-4">
              <h3 className="text-2xl font-bold" style={{color: '#0F172A'}}>La vie chez ING-GROUPE</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Rejoindre ING-GROUPE, c'est évoluer dans une structure à taille humaine, avec des projets de grande
                envergure partout au Congo&nbsp;: chantiers BTP, data centers, réseaux gouvernementaux, logistique…
              </p>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
              {[
                'Parcours de formation continue',
                'Projets à fort impact local',
                'Encadrement technique senior',
                'Culture sécurité & qualité',
                'Mobilité Brazzaville / Pointe-Noire',
                'Environnement de travail moderne',
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-100 px-4 py-4 text-sm text-slate-700 flex items-start gap-3 shadow-sm"
                >
                  <CheckCircle style={{color: '#F97316'}} className="mt-0.5" size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Spontaneous Application */}
          <div className="mt-20 rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden" style={{backgroundColor: '#0F172A'}}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <h3 className="text-3xl font-bold mb-6">Candidature Spontanée</h3>
            <p className="max-w-2xl mx-auto mb-10 text-lg" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
              Aucun poste ne correspond à votre profil ? Envoyez-nous votre CV et une lettre de motivation. Nous sommes toujours à la recherche de nouveaux talents.
            </p>
            <a href="mailto:rh@ing-groupe.cg" className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl" style={{backgroundColor: '#F97316', color: 'white'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FB923C'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F97316'}>
              Envoyer mon dossier <Mail size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
