import React, { useState, useEffect } from 'react';
import { Mail, Clock, Trash2 } from 'lucide-react';
import { apiService } from '../../../services/apiService';
import { THEME, STATUS_COLORS, URGENCY_COLORS } from '../../../constants/theme';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  urgency_level: string;
  detected_category: string;
  created_at: string;
}

const MessagesTab: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageFilter, setMessageFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, [messageFilter]);

  const loadMessages = async () => {
    setLoading(true);
    const response = await apiService.getMessages({
      status: messageFilter === 'all' ? undefined : messageFilter,
      limit: 50
    });
    if (response.success && response.data) {
      setMessages(response.data);
    }
    setLoading(false);
  };

  const handleViewMessage = (msg: Message) => {
    alert(`Message de ${msg.name}\n\nEmail: ${msg.email}\nSujet: ${msg.subject}\n\nMessage:\n${msg.message}`);
  };

  const handleArchiveMessage = async (msg: Message) => {
    if (!confirm('Êtes-vous sûr de vouloir archiver ce message ?')) return;

    const response = await apiService.updateMessage(msg.id, { status: 'archived' });
    if (response.success) {
      loadMessages();
      alert('Message archivé avec succès');
    } else {
      alert(response.error || "Erreur lors de l'archivage");
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      new: 'Nouveau',
      read: 'Lu',
      replied: 'Répondu',
      archived: 'Archivé'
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

  const getUrgencyLabel = (urgency: string) => {
    const urgencyMap: Record<string, string> = {
      high: 'Urgent',
      medium: 'Moyen',
      low: 'Faible'
    };
    return urgencyMap[urgency] || urgency;
  };

  return (
    <div className={THEME.spacing.card}>
      {/* Header avec filtres */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`${THEME.typography.sectionTitle} text-slate-900 mb-2`}>Messages Clients</h2>
            <p className="text-slate-500 text-sm">{messages.length} messages au total</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex bg-slate-50 ${THEME.borderRadius.button} p-1 border border-slate-200`}>
              {['all', 'new', 'read'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setMessageFilter(filter)}
                  className={`px-4 py-2 ${THEME.borderRadius.small} text-xs font-bold ${THEME.transitions.normal} ${
                    messageFilter === filter
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  style={messageFilter === filter ? { backgroundColor: THEME.colors.secondary } : {}}
                  aria-pressed={messageFilter === filter}
                >
                  {filter === 'all' ? 'Tous' : filter === 'new' ? 'Non lus' : 'Lus'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Liste des messages */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div
            className="animate-spin rounded-full h-12 w-12 border-b-2"
            style={{ borderColor: THEME.colors.primary }}
            aria-label="Chargement..."
          />
        </div>
      ) : (
        <div className={THEME.spacing.cardSmall}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6 hover:shadow-md ${THEME.transitions.normal} group`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-slate-900">{msg.name}</h3>
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        URGENCY_COLORS[msg.urgency_level as keyof typeof URGENCY_COLORS]?.bg ||
                        'bg-slate-50'
                      } ${
                        URGENCY_COLORS[msg.urgency_level as keyof typeof URGENCY_COLORS]?.text ||
                        'text-slate-600'
                      }`}
                    >
                      {getUrgencyLabel(msg.urgency_level)}
                    </span>
                    {msg.detected_category && (
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {msg.detected_category}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">
                    {msg.subject || 'Sans sujet'}
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-3">{msg.message}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <a
                      href={`mailto:${msg.email}`}
                      className={`flex items-center gap-1 hover:text-slate-900 ${THEME.transitions.colors}`}
                      aria-label={`Envoyer un email à ${msg.email}`}
                    >
                      <Mail size={12} /> {msg.email}
                    </a>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {formatDate(msg.created_at)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-black uppercase px-3 py-1 ${THEME.borderRadius.badge} ${
                      STATUS_COLORS[msg.status as keyof typeof STATUS_COLORS]?.bg || 'bg-gray-50'
                    } ${STATUS_COLORS[msg.status as keyof typeof STATUS_COLORS]?.text || 'text-gray-600'}`}
                  >
                    {getStatusLabel(msg.status)}
                  </span>
                  <div className={`flex items-center gap-1 opacity-0 group-hover:opacity-100 ${THEME.transitions.normal}`}>
                    <button
                      onClick={() => handleViewMessage(msg)}
                      className={`p-2 hover:bg-slate-50 ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                      title="Répondre"
                      aria-label={`Répondre à ${msg.name}`}
                    >
                      <Mail size={14} className="text-slate-400" />
                    </button>
                    <button
                      onClick={() => handleArchiveMessage(msg)}
                      className={`p-2 hover:bg-red-50 ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                      title="Archiver"
                      aria-label={`Archiver le message de ${msg.name}`}
                    >
                      <Trash2 size={14} className="text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesTab;
