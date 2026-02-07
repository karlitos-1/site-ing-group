import React, { useState, useEffect } from 'react';
import { Download, Eye, Edit, Trash2, Mail, Phone } from 'lucide-react';
import { apiService } from '../../../services/apiService';
import { THEME, STATUS_COLORS } from '../../../constants/theme';

interface Quote {
  id: string;
  full_name: string;
  company: string;
  email: string;
  phone: string;
  service_type: string;
  budget_range: string;
  status: string;
  ai_complexity_score: string;
  created_at: string;
  assigned_admin_name?: string;
}

const QuotesTab: React.FC = () => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [quoteFilter, setQuoteFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuotes();
  }, [quoteFilter]);

  const loadQuotes = async () => {
    setLoading(true);
    const response = await apiService.getQuotes({
      status: quoteFilter === 'all' ? undefined : quoteFilter,
      limit: 50
    });
    if (response.success && response.data) {
      setQuotes(response.data);
    }
    setLoading(false);
  };

  const handleViewQuote = (quote: Quote) => {
    alert(`Voir devis de ${quote.full_name}\n\nEmail: ${quote.email}\nTéléphone: ${quote.phone}\nService: ${quote.service_type}\nBudget: ${quote.budget_range}\nComplexité IA: ${quote.ai_complexity_score}`);
  };

  const handleEditQuote = (quote: Quote) => {
    alert(`Édition du devis de ${quote.full_name} - Cette fonctionnalité sera ajoutée prochainement`);
  };

  const handleDeleteQuote = async (quote: Quote) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le devis de ${quote.full_name} ?`)) return;

    const response = await apiService.deleteQuote(quote.id);
    if (response.success) {
      loadQuotes();
      alert('Devis supprimé avec succès');
    } else {
      alert(response.error || 'Erreur lors de la suppression');
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: 'En attente',
      analyzed: 'Analysé',
      contacted: 'Contacté',
      quoted: 'Devisé',
      won: 'Gagné',
      lost: 'Perdu',
      cancelled: 'Annulé'
    };
    return statusMap[status] || status;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className={THEME.spacing.card}>
      {/* Header avec filtres */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`${THEME.typography.sectionTitle} text-slate-900 mb-2`}>Gestion des Devis</h2>
            <p className="text-slate-500 text-sm">{quotes.length} demandes au total</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex bg-slate-50 ${THEME.borderRadius.button} p-1 border border-slate-200`}>
              {['all', 'pending', 'analyzed', 'contacted', 'quoted'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setQuoteFilter(filter)}
                  className={`px-4 py-2 ${THEME.borderRadius.small} text-xs font-bold ${THEME.transitions.normal} ${
                    quoteFilter === filter
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  style={quoteFilter === filter ? { backgroundColor: THEME.colors.secondary } : {}}
                  aria-pressed={quoteFilter === filter}
                >
                  {filter === 'all' ? 'Tous' : getStatusLabel(filter)}
                </button>
              ))}
            </div>
            <button
              className={`text-white px-4 py-2 ${THEME.borderRadius.button} text-xs font-bold flex items-center gap-2 ${THEME.transitions.normal} hover:shadow-lg`}
              style={{ backgroundColor: THEME.colors.secondary }}
              aria-label="Exporter les devis"
            >
              <Download size={14} /> Exporter
            </button>
          </div>
        </div>
      </div>

      {/* Liste des devis */}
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
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4">Budget</th>
                  <th className="px-6 py-4">Complexité IA</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotes.map((quote) => (
                  <tr key={quote.id} className={`hover:bg-slate-50/50 ${THEME.transitions.colors} group`}>
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-900">{quote.full_name}</p>
                      <p className="text-xs text-slate-400">{quote.company || 'N/A'}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <a
                          href={`mailto:${quote.email}`}
                          className="text-[10px] text-slate-500 hover:text-slate-900 transition-colors"
                          aria-label={`Envoyer un email à ${quote.email}`}
                        >
                          <Mail size={12} className="inline mr-1" />
                        </a>
                        {quote.phone && (
                          <a
                            href={`tel:${quote.phone}`}
                            className="text-[10px] text-slate-500 hover:text-slate-900 transition-colors"
                            aria-label={`Appeler ${quote.phone}`}
                          >
                            <Phone size={12} className="inline mr-1" />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                        {quote.service_type || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold" style={{ color: THEME.colors.secondary }}>
                        {quote.budget_range || 'N/A'}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded text-slate-600 bg-slate-100">
                          {quote.ai_complexity_score || 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`text-[10px] font-black uppercase px-3 py-1 ${THEME.borderRadius.badge} ${
                          STATUS_COLORS[quote.status as keyof typeof STATUS_COLORS]?.bg || 'bg-gray-50'
                        } ${STATUS_COLORS[quote.status as keyof typeof STATUS_COLORS]?.text || 'text-gray-600'}`}
                      >
                        {getStatusLabel(quote.status)}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs text-slate-500">{formatDate(quote.created_at)}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`flex items-center gap-2 opacity-0 group-hover:opacity-100 ${THEME.transitions.normal}`}>
                        <button
                          onClick={() => handleViewQuote(quote)}
                          className={`p-2 hover:bg-white ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                          title="Voir détails"
                          aria-label={`Voir les détails de ${quote.full_name}`}
                        >
                          <Eye size={14} className="text-slate-400" />
                        </button>
                        <button
                          onClick={() => handleEditQuote(quote)}
                          className={`p-2 hover:bg-white ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                          title="Modifier"
                          aria-label={`Modifier le devis de ${quote.full_name}`}
                        >
                          <Edit size={14} className="text-slate-400" />
                        </button>
                        <button
                          onClick={() => handleDeleteQuote(quote)}
                          className={`p-2 hover:bg-red-50 ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                          title="Supprimer"
                          aria-label={`Supprimer le devis de ${quote.full_name}`}
                        >
                          <Trash2 size={14} className="text-red-400" />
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

export default QuotesTab;
