import React, { useState, useEffect } from 'react';
import { apiService } from '../../../services/apiService';
import { THEME } from '../../../constants/theme';

interface Testimonial {
  id: string;
  client_name: string;
  client_company: string;
  client_position: string;
  content: string;
  rating: number;
  project_type: string;
  is_featured: boolean;
  is_approved: boolean;
  is_active: boolean;
  created_at: string;
}

const TestimonialsTab: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    setLoading(true);
    const response = await apiService.getAdminTestimonials({ limit: 50 });
    if (response.success && response.data) {
      setTestimonials(response.data);
    }
    setLoading(false);
  };

  const handleToggleApproval = async (testimonial: Testimonial) => {
    const newStatus = !testimonial.is_approved;
    const response = await apiService.updateTestimonial(testimonial.id, { is_approved: newStatus });
    
    if (response.success) {
      // Clear homepage testimonials cache
      localStorage.removeItem('testimonials_cache');
      localStorage.removeItem('testimonials_cache_time');
      loadTestimonials();
      alert(newStatus ? 'Témoignage approuvé' : 'Témoignage désapprouvé');
    } else {
      alert(response.error || 'Erreur lors de la mise à jour');
    }
  };

  const handleToggleFeatured = async (testimonial: Testimonial) => {
    const newFeatured = !testimonial.is_featured;
    const response = await apiService.updateTestimonial(testimonial.id, { is_featured: newFeatured });
    
    if (response.success) {
      // Clear homepage testimonials cache
      localStorage.removeItem('testimonials_cache');
      localStorage.removeItem('testimonials_cache_time');
      loadTestimonials();
      alert(newFeatured ? 'Témoignage mis en avant' : 'Témoignage retiré des favoris');
    } else {
      alert(response.error || 'Erreur lors de la mise à jour');
    }
  };

  const handleDelete = async (testimonial: Testimonial) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce témoignage ?')) return;

    const response = await apiService.deleteTestimonial(testimonial.id);
    if (response.success) {
      // Clear homepage testimonials cache
      localStorage.removeItem('testimonials_cache');
      localStorage.removeItem('testimonials_cache_time');
      loadTestimonials();
      alert('Témoignage supprimé');
    } else {
      alert(response.error || 'Erreur lors de la suppression');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className={THEME.spacing.card}>
      {/* Header avec statistiques */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`${THEME.typography.sectionTitle} text-slate-900 mb-2`}>
              Gestion des Témoignages
            </h2>
            <p className="text-slate-500 text-sm">
              {testimonials.filter((t) => t.is_approved).length} approuvés •{' '}
              {testimonials.filter((t) => !t.is_approved).length} en attente
            </p>
          </div>
        </div>
      </div>

      {/* Liste des témoignages */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 overflow-hidden`}>
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div
              className="animate-spin rounded-full h-12 w-12 border-b-2"
              style={{ borderColor: THEME.colors.primary }}
              aria-label="Chargement..."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <tr>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Contenu</th>
                  <th className="px-6 py-4">Note</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {testimonials.map((testimonial) => (
                  <tr key={testimonial.id} className={`hover:bg-slate-50/50 ${THEME.transitions.colors} group`}>
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-900">{testimonial.client_name}</p>
                      <p className="text-xs text-slate-400">{testimonial.client_company || 'N/A'}</p>
                      {testimonial.client_position && (
                        <p className="text-xs text-slate-500">{testimonial.client_position}</p>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm text-slate-600 line-clamp-2 max-w-xs">
                        {testimonial.content}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${
                              i < testimonial.rating ? 'text-yellow-400' : 'text-slate-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                        <span className="text-xs text-slate-500 ml-1">({testimonial.rating})</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`text-[10px] font-black uppercase px-3 py-1 ${THEME.borderRadius.badge} ${
                          testimonial.is_featured
                            ? 'bg-orange-50 text-orange-600'
                            : testimonial.is_approved
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-amber-50 text-amber-600'
                        }`}
                      >
                        {testimonial.is_featured
                          ? 'Mis en avant'
                          : testimonial.is_approved
                          ? 'Approuvé'
                          : 'En attente'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs text-slate-500">{formatDate(testimonial.created_at)}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`flex items-center gap-2 opacity-0 group-hover:opacity-100 ${THEME.transitions.normal}`}>
                        <button
                          onClick={() => handleToggleApproval(testimonial)}
                          className={`p-2 ${THEME.borderRadius.small} ${THEME.transitions.normal} ${
                            testimonial.is_approved
                              ? 'hover:bg-red-50 text-red-400'
                              : 'hover:bg-emerald-50 text-emerald-400'
                          }`}
                          title={testimonial.is_approved ? 'Désapprouver' : 'Approuver'}
                          aria-label={
                            testimonial.is_approved
                              ? `Désapprouver le témoignage de ${testimonial.client_name}`
                              : `Approuver le témoignage de ${testimonial.client_name}`
                          }
                        >
                          {testimonial.is_approved ? '✗' : '✓'}
                        </button>
                        <button
                          onClick={() => handleToggleFeatured(testimonial)}
                          className={`p-2 ${THEME.borderRadius.small} ${THEME.transitions.normal} ${
                            testimonial.is_featured
                              ? 'hover:bg-slate-50 text-slate-400'
                              : 'hover:bg-yellow-50 text-yellow-400'
                          }`}
                          title={testimonial.is_featured ? 'Retirer des favoris' : 'Mettre en avant'}
                          aria-label={
                            testimonial.is_featured
                              ? `Retirer des favoris le témoignage de ${testimonial.client_name}`
                              : `Mettre en avant le témoignage de ${testimonial.client_name}`
                          }
                        >
                          {testimonial.is_featured ? '⭐' : '☆'}
                        </button>
                        <button
                          onClick={() => handleDelete(testimonial)}
                          className={`p-2 hover:bg-red-50 ${THEME.borderRadius.small} ${THEME.transitions.normal} text-red-400`}
                          title="Supprimer"
                          aria-label={`Supprimer le témoignage de ${testimonial.client_name}`}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestimonialsTab;
