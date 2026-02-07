import React, { useState, useEffect } from 'react';
import { ChevronRight, AlertCircle, Clock, ArrowUpRight, MoreVertical } from 'lucide-react';
import { THEME, STATUS_COLORS } from '../../../constants/theme';
import { SERVICES, CAREERS } from '../../../constants';
import { apiService } from '../../../services/apiService';

interface DashboardStats {
  pending_quotes: number;
  new_messages: number;
  active_projects: number;
  open_positions: number;
  won_quotes: number;
  messages_last_week: number;
  quotes_last_month: number;
}

interface OverviewTabProps {
  stats: DashboardStats | null;
  loading: boolean;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ stats, loading }) => {
  const [recentQuotes, setRecentQuotes] = useState<any[]>([]);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);

  useEffect(() => {
    const loadRecent = async () => {
      const [quotesRes, messagesRes] = await Promise.all([
        apiService.getRecentQuotes(5),
        apiService.getRecentMessages(5),
      ]);

      if (quotesRes.success) setRecentQuotes(quotesRes.data || []);
      if (messagesRes.success) setRecentMessages(messagesRes.data || []);
    };

    loadRecent();
  }, []);

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'En attente',
      analyzed: 'Analysé',
      contacted: 'Contacté',
      quoted: 'Devisé',
      won: 'Gagné',
      lost: 'Perdu',
      new: 'Nouveau',
      read: 'Lu',
      replied: 'Répondu',
    };
    return labels[status] || status;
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
    if (diffDays === 0) return 'Aujourd\'hui';
    if (diffDays === 1) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className={THEME.spacing.sectionLarge}>
      {/* Recent Activity Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Quotes Table */}
        <div className={`lg:col-span-2 bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 overflow-hidden`}>
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className={`${THEME.typography.cardTitle} text-slate-900`}>
              Demandes de Devis Récentes
            </h3>
            <button
              className={`text-sm font-bold flex items-center gap-1 hover:underline ${THEME.transitions.colors}`}
              style={{ color: THEME.colors.secondary }}
              onMouseEnter={(e) => (e.currentTarget.style.color = THEME.colors.primary)}
              onMouseLeave={(e) => (e.currentTarget.style.color = THEME.colors.secondary)}
              onClick={() => window.location.hash = '#admin-quotes'}
            >
              Tout voir <ChevronRight size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className={`px-6 py-4 ${THEME.typography.badge} text-slate-600`}>
                    Client / Entreprise
                  </th>
                  <th className={`px-6 py-4 ${THEME.typography.badge} text-slate-600`}>
                    Service
                  </th>
                  <th className={`px-6 py-4 ${THEME.typography.badge} text-slate-600`}>
                    Budget
                  </th>
                  <th className={`px-6 py-4 ${THEME.typography.badge} text-slate-600`}>
                    Statut
                  </th>
                  <th className={`px-6 py-4 ${THEME.typography.badge} text-slate-600`}></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentQuotes.slice(0, 5).map((quote) => {
                  const statusColor = STATUS_COLORS[quote.status as keyof typeof STATUS_COLORS] || STATUS_COLORS.pending;

                  return (
                    <tr key={quote.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <p className="font-bold text-slate-900">{quote.full_name}</p>
                        <p className="text-xs text-slate-500">{quote.company || 'N/A'}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 ${THEME.borderRadius.small}`}>
                          {quote.service_type || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-slate-900">{quote.budget_range || 'N/A'}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span
                          className={`${THEME.typography.badge} px-3 py-1 ${THEME.borderRadius.small} ${statusColor.bg} ${statusColor.text}`}
                        >
                          {getStatusLabel(quote.status)}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="p-2 hover:bg-white rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                          <MoreVertical size={16} className="text-slate-400" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar Info */}
        <div className={THEME.spacing.section}>
          {/* System Update Card */}
          <div
            className={`${THEME.borderRadius.card} p-6 text-white relative overflow-hidden`}
            style={{ backgroundColor: THEME.colors.secondary }}
          >
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-4">Mise à jour Système</h3>
              <p className="text-sm leading-relaxed mb-6 text-white/80">
                L'Assistant IA technique a été mis à jour pour mieux analyser les projets de type "Datacenter".
              </p>
              <button
                className={`text-white px-6 py-3 ${THEME.borderRadius.button} text-sm font-bold flex items-center gap-2 ${THEME.transitions.normal} ${THEME.shadows.button}`}
                style={{ backgroundColor: THEME.colors.primary }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = THEME.colors.primaryLight)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = THEME.colors.primary)}
              >
                Voir les logs <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <Clock size={160} />
            </div>
          </div>

          {/* Pending Tasks */}
          <div className={`bg-white ${THEME.borderRadius.card} p-6 ${THEME.shadows.card} border border-slate-200`}>
            <h3 className="text-lg font-bold mb-6 text-slate-900">Tâches en attente</h3>
            <div className={THEME.spacing.cardSmall}>
              {[
                { label: 'Valider projet Pont Brazza', time: 'Il y a 2h', urgent: false },
                { label: 'Répondre demande SNPC', time: 'Il y a 5h', urgent: false },
                { label: 'Mise à jour offre Carrière', time: 'Urgent', urgent: true },
              ].map((task, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 p-4 ${THEME.borderRadius.button} hover:bg-slate-50 ${THEME.transitions.colors} border border-transparent hover:border-slate-100 group`}
                >
                  <div className="mt-1">
                    <AlertCircle
                      size={18}
                      style={{ color: task.urgent ? THEME.colors.danger : THEME.colors.primary }}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{task.label}</p>
                    <p className={`${THEME.typography.badge} text-slate-500`}>{task.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services & Careers Summary */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className={`bg-white ${THEME.borderRadius.card} p-6 ${THEME.shadows.card} border border-slate-200`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Services en vitrine</h3>
            <span className={`${THEME.typography.badge} text-slate-500`}>{SERVICES.length} actifs</span>
          </div>
          <ul className={THEME.spacing.list}>
            {SERVICES.slice(0, 4).map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0"
              >
                <span className="font-semibold text-slate-800 truncate text-sm">{s.title}</span>
                <span
                  className={`${THEME.typography.badge} px-2 py-1 ${THEME.borderRadius.small}`}
                  style={{ color: THEME.colors.primary, backgroundColor: 'rgba(249, 115, 22, 0.1)' }}
                >
                  PUBLIC
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`bg-white ${THEME.borderRadius.card} p-6 ${THEME.shadows.card} border border-slate-200`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Carrières</h3>
            <span className={`${THEME.typography.badge} text-slate-500`}>{CAREERS.length} postes</span>
          </div>
          <ul className={THEME.spacing.list}>
            {CAREERS.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0"
              >
                <div className="truncate">
                  <p className="font-semibold text-slate-800 truncate text-sm">{c.title}</p>
                  <p className="text-xs text-slate-500">
                    {c.location} • {c.department}
                  </p>
                </div>
                <span
                  className={`${THEME.typography.badge} text-green-600 bg-green-50 px-2 py-1 ${THEME.borderRadius.small}`}
                >
                  {c.type}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
