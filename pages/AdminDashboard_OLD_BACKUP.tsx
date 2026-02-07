
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  FolderKanban,
  Users2,
  Settings,
  LogOut,
  Bell,
  Search,
  ChevronRight,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  Download,
  BarChart3,
  PieChart,
  Activity,
  Plus,
  Shield,
  ShieldCheck,
  UserX,
  UserCheck,
  Key
} from 'lucide-react';
import { PROJECTS, SERVICES, CAREERS } from '../constants';
import { authService } from '../services/authService';
import { apiService } from '../services/apiService';

type AdminTab = 'overview' | 'quotes' | 'projects' | 'messages' | 'users' | 'testimonials' | 'content' | 'settings';

interface DashboardStats {
  pending_quotes: number;
  new_messages: number;
  active_projects: number;
  open_positions: number;
  won_quotes: number;
  messages_last_week: number;
  quotes_last_month: number;
}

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

interface Admin {
  id: string;
  email: string;
  full_name: string;
  role: 'superadmin' | 'editor';
  last_login: string | null;
  is_active: boolean;
  created_at: string;
}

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

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [quoteFilter, setQuoteFilter] = useState<string>('all');
  const [messageFilter, setMessageFilter] = useState<string>('all');
  
  // États pour les données
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [siteContent, setSiteContent] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser());

  // Modal states for quotes
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [quoteModalMode, setQuoteModalMode] = useState<'view' | 'edit'>('view');

  // Modal states for messages
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');

  // Charger les données au montage
  useEffect(() => {
    loadDashboardData();
  }, []);

  // Charger les quotes quand le filtre change
  useEffect(() => {
    if (activeTab === 'quotes') {
      loadQuotes();
    }
  }, [quoteFilter, activeTab]);

  // Charger les messages quand le filtre change
  useEffect(() => {
    if (activeTab === 'messages') {
      loadMessages();
    }
  }, [messageFilter, activeTab]);

  // Charger les témoignages quand l'onglet est actif (avec cache)
  useEffect(() => {
    if (activeTab === 'testimonials') {
      const cached = sessionStorage.getItem('admin_testimonials');
      const cacheTime = sessionStorage.getItem('admin_testimonials_time');

      if (cached && cacheTime) {
        const age = Date.now() - parseInt(cacheTime);
        if (age < 30 * 1000) { // 30 secondes de cache
          setTestimonials(JSON.parse(cached));
          return;
        }
      }

      loadTestimonials();
    }
  }, [activeTab]);

  // Charger le contenu du site quand l'onglet est actif
  useEffect(() => {
    if (activeTab === 'content') {
      loadSiteContent();
      loadSiteSettings();
    }
  }, [activeTab]);

  // Mettre à jour le cache quand les témoignages changent
  useEffect(() => {
    if (activeTab === 'testimonials' && testimonials.length > 0) {
      sessionStorage.setItem('admin_testimonials', JSON.stringify(testimonials));
      sessionStorage.setItem('admin_testimonials_time', Date.now().toString());
    }
  }, [testimonials, activeTab]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, quotesRes, messagesRes] = await Promise.all([
        apiService.getDashboardStats(),
        apiService.getRecentQuotes(5),
        apiService.getRecentMessages(5)
      ]);

      if (statsRes.success && statsRes.data) {
        setStats(statsRes.data);
      }
      if (quotesRes.success && quotesRes.data) {
        setQuotes(quotesRes.data);
      }
      if (messagesRes.success && messagesRes.data) {
        setMessages(messagesRes.data);
      }
    } catch (error) {
      console.error('Erreur de chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadQuotes = async () => {
    const response = await apiService.getQuotes({ 
      status: quoteFilter === 'all' ? undefined : quoteFilter,
      limit: 50 
    });
    if (response.success && response.data) {
      setQuotes(response.data);
    }
  };

  const loadMessages = async () => {
    const response = await apiService.getMessages({
      status: messageFilter === 'all' ? undefined : messageFilter,
      limit: 50
    });
    if (response.success && response.data) {
      setMessages(response.data);
    }
  };

  const loadAdmins = async () => {
    const response = await apiService.getAdmins();
    if (response.success && response.data) {
      setAdmins(response.data);
    }
  };

  const loadTestimonials = async () => {
    const response = await apiService.getAdminTestimonials({ limit: 50 });
    if (response.success && response.data) {
      setTestimonials(response.data);
    }
  };

  const loadSiteContent = async () => {
    const response = await apiService.getAdminContent({ limit: 50 });
    if (response.success && response.data) {
      setSiteContent(response.data);
    }
  };

  const loadSiteSettings = async () => {
    const response = await apiService.getAdminSettings({ limit: 50 });
    if (response.success && response.data) {
      setSiteSettings(response.data);
    }
  };

  // Quote management functions
  const handleViewQuote = (quote: Quote) => {
    setSelectedQuote(quote);
    setQuoteModalMode('view');
    setShowQuoteModal(true);
  };

  const handleEditQuote = (quote: Quote) => {
    setSelectedQuote(quote);
    setQuoteModalMode('edit');
    setShowQuoteModal(true);
  };

  const handleDeleteQuote = async (quote: Quote) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le devis de ${quote.full_name} ?`)) return;

    const response = await apiService.deleteQuote(quote.id);
    if (response.success) {
      loadQuotes(); // Reload quotes
      alert('Devis supprimé avec succès');
    } else {
      alert(response.error || 'Erreur lors de la suppression');
    }
  };

  const handleUpdateQuote = async (updates: any) => {
    if (!selectedQuote) return;

    const response = await apiService.updateQuote(selectedQuote.id, updates);
    if (response.success) {
      setShowQuoteModal(false);
      setSelectedQuote(null);
      loadQuotes(); // Reload quotes
      alert('Devis mis à jour avec succès');
    } else {
      alert(response.error || 'Erreur lors de la mise à jour');
    }
  };

  // Message management functions
  const handleViewMessage = (message: Message) => {
    setSelectedMessage(message);
    setReplyText('');
    setShowMessageModal(true);
  };

  const handleReplyToMessage = async () => {
    if (!selectedMessage || !replyText.trim()) return;

    try {
      // Envoyer l'email de réponse
      const emailResponse = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/messages/${selectedMessage.id}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authService.getToken()}`
        },
        body: JSON.stringify({ replyText })
      });

      const emailResult = await emailResponse.json();

      if (emailResult.success) {
        // Marquer le message comme répondu
        const response = await apiService.updateMessage(selectedMessage.id, { status: 'replied' });
        if (response.success) {
          setShowMessageModal(false);
          setSelectedMessage(null);
          setReplyText('');
          loadMessages(); // Reload messages
          alert('Réponse envoyée avec succès');
        } else {
          alert(response.error || 'Erreur lors de la mise à jour du statut');
        }
      } else {
        alert(emailResult.error || 'Erreur lors de l\'envoi de l\'email');
      }
    } catch (error) {
      console.error('Erreur envoi réponse:', error);
      alert('Erreur lors de l\'envoi de la réponse');
    }
  };

  const handleArchiveMessage = async (message: Message) => {
    if (!confirm('Êtes-vous sûr de vouloir archiver ce message ?')) return;

    const response = await apiService.updateMessage(message.id, { status: 'archived' });
    if (response.success) {
      loadMessages(); // Reload messages
      alert('Message archivé avec succès');
    } else {
      alert(response.error || 'Erreur lors de l\'archivage');
    }
  };

  const handleLogout = () => {
    authService.logout();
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

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      'pending': 'En attente',
      'analyzed': 'Analysé',
      'contacted': 'Contacté',
      'quoted': 'Devisé',
      'won': 'Gagné',
      'lost': 'Perdu',
      'cancelled': 'Annulé',
      'new': 'Nouveau',
      'read': 'Lu',
      'replied': 'Répondu',
      'archived': 'Archivé'
    };
    return statusMap[status] || status;
  };

  const filteredQuotes = quotes;
  const filteredMessages = messages;

  // UsersTab Component
  const UsersTab: React.FC = () => {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);
    const [loading, setLoading] = useState(false);

    // Form states
    const [createForm, setCreateForm] = useState({
      email: '',
      fullName: '',
      password: '',
      role: 'editor' as 'editor' | 'superadmin'
    });

    const [editForm, setEditForm] = useState({
      email: '',
      fullName: '',
      role: 'editor' as 'editor' | 'superadmin',
      isActive: true
    });

    const [passwordForm, setPasswordForm] = useState({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });

    useEffect(() => {
      loadAdmins();
    }, []);

    const handleCreateAdmin = async () => {
      if (!createForm.email || !createForm.fullName || !createForm.password) {
        alert('Veuillez remplir tous les champs');
        return;
      }

      setLoading(true);
      const response = await apiService.createAdmin(createForm);
      setLoading(false);

      if (response.success) {
        setShowCreateModal(false);
        setCreateForm({ email: '', fullName: '', password: '', role: 'editor' });
        loadAdmins();
        alert('Admin créé avec succès');
      } else {
        alert(response.error || 'Erreur lors de la création');
      }
    };

    const handleEditAdmin = async () => {
      if (!selectedAdmin) return;

      setLoading(true);
      const response = await apiService.updateAdmin(selectedAdmin.id, editForm);
      setLoading(false);

      if (response.success) {
        setShowEditModal(false);
        setSelectedAdmin(null);
        loadAdmins();
        alert('Admin modifié avec succès');
      } else {
        alert(response.error || 'Erreur lors de la modification');
      }
    };

    const handleChangePassword = async () => {
      if (!selectedAdmin) return;

      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        alert('Les mots de passe ne correspondent pas');
        return;
      }

      setLoading(true);
      const response = await apiService.changeAdminPassword(selectedAdmin.id, {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });
      setLoading(false);

      if (response.success) {
        setShowPasswordModal(false);
        setSelectedAdmin(null);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        alert('Mot de passe changé avec succès');
      } else {
        alert(response.error || 'Erreur lors du changement de mot de passe');
      }
    };

    const handleDeleteAdmin = async (admin: Admin) => {
      if (!confirm(`Êtes-vous sûr de vouloir désactiver ${admin.full_name} ?`)) return;

      const response = await apiService.deleteAdmin(admin.id);
      if (response.success) {
        loadAdmins();
        alert('Admin désactivé avec succès');
      } else {
        alert(response.error || 'Erreur lors de la désactivation');
      }
    };

    const handleActivateAdmin = async (admin: Admin) => {
      const response = await apiService.activateAdmin(admin.id);
      if (response.success) {
        loadAdmins();
        alert('Admin réactivé avec succès');
      } else {
        alert(response.error || 'Erreur lors de la réactivation');
      }
    };

    const openEditModal = (admin: Admin) => {
      setSelectedAdmin(admin);
      setEditForm({
        email: admin.email,
        fullName: admin.full_name,
        role: admin.role,
        isActive: admin.is_active
      });
      setShowEditModal(true);
    };

    const openPasswordModal = (admin: Admin) => {
      setSelectedAdmin(admin);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordModal(true);
    };

    return (
      <div className="space-y-6">
        {/* Header avec bouton ajouter */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Gestion des Administrateurs</h2>
              <p className="text-slate-500 text-sm">{admins.length} administrateur(s) au total</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
              style={{backgroundColor: '#0F172A'}}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
            >
              <Plus size={18} />
              Ajouter Admin
            </button>
          </div>
        </div>

        {/* Liste des admins */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <tr>
                  <th className="px-6 py-4">Administrateur</th>
                  <th className="px-6 py-4">Rôle</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4">Dernière connexion</th>
                  <th className="px-6 py-4">Créé le</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-md"
                             style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}>
                          {admin.full_name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{admin.full_name}</p>
                          <p className="text-xs text-slate-400">{admin.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                        admin.role === 'superadmin' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'
                      }`}
                      style={admin.role === 'superadmin' ? {backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#DC2626'} : {}}>
                        {admin.role === 'superadmin' ? 'Super Admin' : 'Éditeur'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                        admin.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                      }`}
                      style={admin.is_active ? {backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981'} : {}}>
                        {admin.is_active ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs text-slate-500">
                        {admin.last_login ? formatDate(admin.last_login) : 'Jamais'}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs text-slate-500">{formatDate(admin.created_at)}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(admin)}
                          className="p-2 hover:bg-white rounded-lg transition-all"
                          title="Modifier"
                        >
                          <Edit size={14} className="text-slate-400" />
                        </button>
                        <button
                          onClick={() => openPasswordModal(admin)}
                          className="p-2 hover:bg-white rounded-lg transition-all"
                          title="Changer mot de passe"
                        >
                          <Key size={14} className="text-slate-400" />
                        </button>
                        {admin.is_active ? (
                          <button
                            onClick={() => handleDeleteAdmin(admin)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-all"
                            title="Désactiver"
                          >
                            <UserX size={14} className="text-red-400" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivateAdmin(admin)}
                            className="p-2 hover:bg-emerald-50 rounded-lg transition-all"
                            title="Réactiver"
                          >
                            <UserCheck size={14} className="text-emerald-400" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Créer Admin */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold mb-6">Créer un Administrateur</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={createForm.email}
                    onChange={(e) => setCreateForm({...createForm, email: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                    placeholder="admin@exemple.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nom complet</label>
                  <input
                    type="text"
                    value={createForm.fullName}
                    onChange={(e) => setCreateForm({...createForm, fullName: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Mot de passe</label>
                  <input
                    type="password"
                    value={createForm.password}
                    onChange={(e) => setCreateForm({...createForm, password: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Rôle</label>
                  <select
                    value={createForm.role}
                    onChange={(e) => setCreateForm({...createForm, role: e.target.value as 'editor' | 'superadmin'})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                  >
                    <option value="editor">Éditeur</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handleCreateAdmin}
                  disabled={loading}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-white disabled:opacity-50"
                  style={{backgroundColor: '#0F172A'}}
                >
                  {loading ? 'Création...' : 'Créer'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Modifier Admin */}
        {showEditModal && selectedAdmin && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold mb-6">Modifier l'Administrateur</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nom complet</label>
                  <input
                    type="text"
                    value={editForm.fullName}
                    onChange={(e) => setEditForm({...editForm, fullName: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Rôle</label>
                  <select
                    value={editForm.role}
                    onChange={(e) => setEditForm({...editForm, role: e.target.value as 'editor' | 'superadmin'})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                  >
                    <option value="editor">Éditeur</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={editForm.isActive}
                    onChange={(e) => setEditForm({...editForm, isActive: e.target.checked})}
                    className="rounded"
                  />
                  <label htmlFor="isActive" className="text-sm font-bold text-slate-700">Actif</label>
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-6 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handleEditAdmin}
                  disabled={loading}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-white disabled:opacity-50"
                  style={{backgroundColor: '#0F172A'}}
                >
                  {loading ? 'Modification...' : 'Modifier'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Changer Mot de Passe */}
        {showPasswordModal && selectedAdmin && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold mb-6">Changer le Mot de Passe</h3>
              <p className="text-sm text-slate-600 mb-6">Pour {selectedAdmin.full_name}</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Mot de passe actuel</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nouveau mot de passe</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Confirmer le mot de passe</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 px-6 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handleChangePassword}
                  disabled={loading}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-white disabled:opacity-50"
                  style={{backgroundColor: '#0F172A'}}
                >
                  {loading ? 'Changement...' : 'Changer'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen font-sans text-slate-900" style={{backgroundColor: '#F8FAFC'}}>
      {/* Sidebar - Améliorée */}
      <aside className="w-80 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 flex flex-col sticky top-0 h-screen shadow-2xl">
        <div className="px-6 pt-8 pb-6 border-b border-slate-700">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl" style={{backgroundColor: '#F97316'}}>
              <img src="INGLOGO.jpg" alt="ING-GROUPE" className="h-9 w-auto" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">Console Admin</p>
              <p className="text-lg font-bold text-white mt-1">ING-GROUPE</p>
            </div>
          </div>
          
          {/* User info */}
          <div className="mt-6 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{backgroundColor: '#F97316'}}>
                {currentUser?.full_name?.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{currentUser?.full_name}</p>
                <p className="text-xs text-slate-300 truncate">{currentUser?.email}</p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {([
              { id: 'overview' as AdminTab, icon: <LayoutDashboard size={22} />, label: 'Tableau de Bord' },
              { id: 'quotes' as AdminTab, icon: <FileText size={22} />, label: 'Devis & Demandes' },
              { id: 'projects' as AdminTab, icon: <FolderKanban size={22} />, label: 'Gestion Projets' },
              { id: 'messages' as AdminTab, icon: <MessageSquare size={22} />, label: 'Messages Clients' },
              { id: 'users' as AdminTab, icon: <Users2 size={22} />, label: 'Équipe & Accès' },
              { id: 'testimonials' as AdminTab, icon: <MessageSquare size={22} />, label: 'Témoignages' },
              { id: 'content' as AdminTab, icon: <FileText size={22} />, label: 'Contenu & Site' },
              { id: 'settings' as AdminTab, icon: <Settings size={22} />, label: 'Paramètres' },
            ]).map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-200 ${
                  activeTab === item.id
                    ? 'text-white shadow-xl scale-105'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white hover:translate-x-1'
                }`}
                style={activeTab === item.id ? {backgroundColor: '#F97316'} : {}}
              >
                <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                <span className="font-semibold text-base">{item.label}</span>
                {activeTab === item.id && (
                  <ChevronRight className="ml-auto" size={18} />
                )}
              </button>
            ))}
          </nav>
        <div className="mt-auto px-6 pb-8 pt-6 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-white bg-red-600 hover:bg-red-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <LogOut size={20} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-10 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {activeTab === 'overview' && 'Vue d\'ensemble'}
              {activeTab === 'quotes' && 'Gestion des Devis'}
              {activeTab === 'projects' && 'Bibliothèque Projets'}
              {activeTab === 'messages' && 'Messagerie Directe'}
              {activeTab === 'users' && 'Équipe & Accès'}
              {activeTab === 'testimonials' && 'Gestion des Témoignages'}
              {activeTab === 'content' && 'Contenu & Site'}
              {activeTab === 'settings' && 'Paramètres Système'}
            </h1>
            <p className="text-slate-500 mt-1">Bonjour, {currentUser?.fullName || 'Administrateur'}. Voici l'activité du jour.</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-xl w-64 outline-none transition-all shadow-sm"
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
              />
            </div>
            <button className="relative p-3 bg-white border border-slate-200 rounded-xl text-slate-600 transition-all shadow-sm" onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}>
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold">{currentUser?.fullName || 'Admin'}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{currentUser?.role === 'superadmin' ? 'Super Admin' : 'Éditeur'}</p>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-md" style={{backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'}}>
                {(currentUser?.fullName || 'AD').substring(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{borderColor: '#F97316'}}></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Devis en attente', value: stats?.pending_quotes || 0, trend: `${stats?.quotes_last_month || 0} ce mois`, icon: <FileText />, color: 'rgba(15, 23, 42, 0.1)', iconColor: '#1E40AF' },
                { label: 'Projets actifs', value: stats?.active_projects || 0, trend: `${stats?.won_quotes || 0} gagnés`, icon: <FolderKanban />, color: 'rgba(249, 115, 22, 0.1)', iconColor: '#F97316' },
                { label: 'Nouveaux messages', value: stats?.new_messages || 0, trend: `${stats?.messages_last_week || 0} cette semaine`, icon: <MessageSquare />, color: 'rgba(16, 185, 129, 0.1)', iconColor: '#10B981' },
                { label: 'Postes ouverts', value: stats?.open_positions || 0, trend: 'Recrutement', icon: <CheckCircle2 />, color: 'rgba(249, 115, 22, 0.1)', iconColor: '#F97316' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-5">
                  <div className="p-4 rounded-2xl" style={{backgroundColor: stat.color}}>
                    {React.cloneElement(stat.icon, { style: { color: stat.iconColor } })}
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                    <h4 className="text-2xl font-bold text-slate-900">{stat.value}</h4>
                    <p className="text-[10px] text-slate-400 mt-1">{stat.trend}</p>
                  </div>
                </div>
              ))}
              </div>
            )}

            {/* Recent Activity + Résumés */}
            <div className="grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="text-xl font-bold">Demandes de Devis Récentes</h3>
                  <button className="text-sm font-bold flex items-center gap-1 hover:underline" style={{color: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>
                    Tout voir <ChevronRight size={16} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <tr>
                        <th className="px-8 py-4">Client / Entreprise</th>
                        <th className="px-8 py-4">Service</th>
                        <th className="px-8 py-4">Budget</th>
                        <th className="px-8 py-4">Status</th>
                        <th className="px-8 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {quotes.slice(0, 5).map((quote) => (
                        <tr key={quote.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-8 py-5">
                            <p className="font-bold text-slate-900">{quote.full_name}</p>
                            <p className="text-xs text-slate-400">{quote.company || 'N/A'}</p>
                          </td>
                          <td className="px-8 py-5">
                            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{quote.service_type || 'N/A'}</span>
                          </td>
                          <td className="px-8 py-5">
                            <p className="text-sm font-bold" style={{color: '#0F172A'}}>{quote.budget_range || 'N/A'}</p>
                          </td>
                          <td className="px-8 py-5">
                            <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                              quote.status === 'pending' ? 'bg-red-50 text-red-600' :
                              quote.status === 'contacted' ? 'bg-emerald-50 text-emerald-600' :
                              ''
                            }`}
                            style={quote.status === 'analyzed' ? {backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'} : {}}
                            >
                              {getStatusLabel(quote.status)}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <button className="p-2 hover:bg-white rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                              <MoreVertical size={16} className="text-slate-400" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-8">
                <div className="rounded-3xl p-8 text-white relative overflow-hidden" style={{backgroundColor: '#0F172A'}}>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold mb-4">Mise à jour Système</h3>
                    <p className="text-sm leading-relaxed mb-6" style={{color: 'rgba(255, 255, 255, 0.8)'}}>
                      L'Assistant IA technique a été mis à jour pour mieux analyser les projets de type "Datacenter".
                    </p>
                    <button className="text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all" style={{backgroundColor: '#F97316'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FB923C'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F97316'}>
                      Voir les logs <ArrowUpRight size={16} />
                    </button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 opacity-10">
                    <Clock size={160} />
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                  <h3 className="text-lg font-bold mb-6">Tâches en attente</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Valider projet Pont Brazza', time: 'Il y a 2h' },
                      { label: 'Répondre demande SNPC', time: 'Il y a 5h' },
                      { label: 'Mise à jour offre Carrière', time: 'Urgent' },
                    ].map((task, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                        <div className="mt-1">
                          <AlertCircle size={18} style={{color: task.time === 'Urgent' ? '#EF4444' : '#F97316'}} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{task.label}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{task.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Synthèse services / carrières */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900">Services en vitrine</h3>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">{SERVICES.length} actifs</span>
                </div>
                <ul className="space-y-3 text-sm">
                  {SERVICES.slice(0, 4).map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0">
                      <span className="font-semibold text-slate-800 truncate">{s.title}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded" style={{color: '#F97316', backgroundColor: 'rgba(249, 115, 22, 0.1)'}}>
                        PUBLIC
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900">Carrières</h3>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">{CAREERS.length} postes</span>
                </div>
                <ul className="space-y-3 text-sm">
                  {CAREERS.map((c) => (
                    <li key={c.id} className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0">
                      <div className="truncate">
                        <p className="font-semibold text-slate-800 truncate">{c.title}</p>
                        <p className="text-[11px] text-slate-500">{c.location} • {c.department}</p>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                        {c.type}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 p-8 space-y-6">
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
               <div>
                 <h3 className="text-2xl font-bold">Projets du Groupe</h3>
                 <p className="text-slate-500 text-sm">Gérez les réalisations affichées sur le site public.</p>
               </div>
               <div className="flex flex-wrap items-center gap-3">
                 <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
                   <Filter size={14} /> Filtrer
                 </button>
                 <button className="text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all" style={{backgroundColor: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}>
                   + Nouveau Projet
                 </button>
               </div>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {PROJECTS.map((project) => (
                 <div key={project.id} className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden group">
                   <div className="h-44 overflow-hidden relative">
                     <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                     <div className="absolute top-4 right-4 flex gap-2">
                       <button className="p-2 bg-white/90 backdrop-blur-md rounded-lg text-slate-600 transition-all shadow-sm" onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}>
                         <Settings size={16} />
                       </button>
                     </div>
                   </div>
                   <div className="p-6 space-y-3">
                     <h4 className="font-bold text-slate-900">{project.title}</h4>
                     <p className="text-xs text-slate-500">{project.location} • {project.year}</p>
                     <p className="text-xs text-slate-600 line-clamp-2">{project.description}</p>
                     <div className="flex items-center justify-between pt-2">
                       <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded" style={{color: '#F97316', backgroundColor: 'rgba(249, 115, 22, 0.1)'}}>
                         {project.category}
                       </span>
                       <button className="text-sm font-bold hover:underline" style={{color: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.color = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}>Modifier</button>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {activeTab === 'quotes' && (
          <div className="space-y-6">
            {/* Header avec filtres */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Gestion des Devis</h2>
                  <p className="text-slate-500 text-sm">{quotes.length} demandes au total</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex bg-slate-50 rounded-xl p-1 border border-slate-200">
                    {['all', 'pending', 'analyzed', 'contacted', 'quoted'].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setQuoteFilter(filter)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                          quoteFilter === filter
                            ? 'text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                        style={quoteFilter === filter ? {backgroundColor: '#0F172A'} : {}}
                      >
                        {filter === 'all' ? 'Tous' : getStatusLabel(filter)}
                      </button>
                    ))}
                  </div>
                  <button className="text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all" style={{backgroundColor: '#0F172A'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F97316'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}>
                    <Download size={14} /> Exporter
                  </button>
                </div>
              </div>
            </div>

            {/* Liste des devis */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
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
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredQuotes.map((quote) => (
                      <tr key={quote.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5">
                          <p className="font-bold text-slate-900">{quote.full_name}</p>
                          <p className="text-xs text-slate-400">{quote.company || 'N/A'}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <a href={`mailto:${quote.email}`} className="text-[10px] text-slate-500 hover:text-slate-900 transition-colors">
                              <Mail size={12} className="inline mr-1" />
                            </a>
                            {quote.phone && (
                              <a href={`tel:${quote.phone}`} className="text-[10px] text-slate-500 hover:text-slate-900 transition-colors">
                                <Phone size={12} className="inline mr-1" />
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{quote.service_type || 'N/A'}</span>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-bold" style={{color: '#0F172A'}}>{quote.budget_range || 'N/A'}</p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded text-slate-600 bg-slate-100">
                              {quote.ai_complexity_score || 'N/A'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                            quote.status === 'pending' ? 'bg-red-50 text-red-600' :
                            quote.status === 'contacted' ? 'bg-emerald-50 text-emerald-600' :
                            ''
                          }`}
                          style={quote.status === 'analyzed' ? {backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'} : {}}
                          >
                            {getStatusLabel(quote.status)}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs text-slate-500">{formatDate(quote.created_at)}</p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleViewQuote(quote)}
                              className="p-2 hover:bg-white rounded-lg transition-all"
                              title="Voir détails"
                            >
                              <Eye size={14} className="text-slate-400" />
                            </button>
                            <button
                              onClick={() => handleEditQuote(quote)}
                              className="p-2 hover:bg-white rounded-lg transition-all"
                              title="Modifier"
                            >
                              <Edit size={14} className="text-slate-400" />
                            </button>
                            <button
                              onClick={() => handleDeleteQuote(quote)}
                              className="p-2 hover:bg-red-50 rounded-lg transition-all"
                              title="Supprimer"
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
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-6">
            {/* Header avec filtres */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Messages Clients</h2>
                  <p className="text-slate-500 text-sm">{messages.length} messages au total</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex bg-slate-50 rounded-xl p-1 border border-slate-200">
                    {['all', 'new', 'read'].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setMessageFilter(filter)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                          messageFilter === filter
                            ? 'text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                        style={messageFilter === filter ? {backgroundColor: '#0F172A'} : {}}
                      >
                        {filter === 'all' ? 'Tous' : filter === 'new' ? 'Non lus' : 'Lus'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Liste des messages */}
            <div className="space-y-4">
              {filteredMessages.map((msg) => (
                <div key={msg.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-slate-900">{msg.name}</h3>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          msg.urgency_level === 'high' ? 'bg-red-50 text-red-600' :
                          msg.urgency_level === 'medium' ? '' :
                          'bg-slate-50 text-slate-600'
                        }`}
                        style={msg.urgency_level === 'medium' ? {backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'} : {}}
                        >
                          {msg.urgency_level === 'high' ? 'Urgent' : msg.urgency_level === 'medium' ? 'Moyen' : 'Faible'}
                        </span>
                        {msg.detected_category && (
                          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{msg.detected_category}</span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-slate-700 mb-1">{msg.subject || 'Sans sujet'}</p>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-3">{msg.message}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <a href={`mailto:${msg.email}`} className="flex items-center gap-1 hover:text-slate-900 transition-colors">
                          <Mail size={12} /> {msg.email}
                        </a>
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {formatDate(msg.created_at)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                        msg.status === 'new' ? '' : 'bg-slate-100 text-slate-600'
                      }`}
                      style={msg.status === 'new' ? {backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'} : {}}
                      >
                        {getStatusLabel(msg.status)}
                      </span>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleViewMessage(msg)}
                          className="p-2 hover:bg-slate-50 rounded-lg transition-all"
                          title="Répondre"
                        >
                          <Mail size={14} className="text-slate-400" />
                        </button>
                        <button
                          onClick={() => handleArchiveMessage(msg)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-all"
                          title="Archiver"
                        >
                          <Trash2 size={14} className="text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <UsersTab />
        )}

        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            {/* Header avec statistiques */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Gestion des Témoignages</h2>
                  <p className="text-slate-500 text-sm">
                    {testimonials.filter(t => t.is_approved).length} approuvés • {testimonials.filter(t => !t.is_approved).length} en attente
                  </p>
                </div>
              </div>
            </div>

            {/* Liste des témoignages */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <tr>
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Contenu</th>
                      <th className="px-6 py-4">Note</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {testimonials.map((testimonial) => (
                      <tr key={testimonial.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5">
                          <p className="font-bold text-slate-900">{testimonial.client_name}</p>
                          <p className="text-xs text-slate-400">{testimonial.client_company || 'N/A'}</p>
                          {testimonial.client_position && (
                            <p className="text-xs text-slate-500">{testimonial.client_position}</p>
                          )}
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm text-slate-600 line-clamp-2 max-w-xs">{testimonial.content}</p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-sm ${i < testimonial.rating ? 'text-yellow-400' : 'text-slate-300'}`}>
                                ★
                              </span>
                            ))}
                            <span className="text-xs text-slate-500 ml-1">({testimonial.rating})</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                            testimonial.is_approved ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                          }`}
                          style={testimonial.is_featured ? {backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'} : {}}
                          >
                            {testimonial.is_featured ? 'Mis en avant' : testimonial.is_approved ? 'Approuvé' : 'En attente'}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs text-slate-500">{formatDate(testimonial.created_at)}</p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => {
                                const newStatus = !testimonial.is_approved;
                                apiService.updateTestimonial(testimonial.id, { is_approved: newStatus })
                                  .then(response => {
                                    if (response.success) {
                                      // Clear homepage testimonials cache
                                      localStorage.removeItem('testimonials_cache');
                                      localStorage.removeItem('testimonials_cache_time');
                                      loadTestimonials();
                                      alert(newStatus ? 'Témoignage approuvé' : 'Témoignage désapprouvé');
                                    } else {
                                      alert(response.error || 'Erreur lors de la mise à jour');
                                    }
                                  });
                              }}
                              className={`p-2 rounded-lg transition-all ${
                                testimonial.is_approved
                                  ? 'hover:bg-red-50 text-red-400'
                                  : 'hover:bg-emerald-50 text-emerald-400'
                              }`}
                              title={testimonial.is_approved ? 'Désapprouver' : 'Approuver'}
                            >
                              {testimonial.is_approved ? '✗' : '✓'}
                            </button>
                            <button
                              onClick={() => {
                                const newFeatured = !testimonial.is_featured;
                                apiService.updateTestimonial(testimonial.id, { is_featured: newFeatured })
                                  .then(response => {
                                    if (response.success) {
                                      // Clear homepage testimonials cache
                                      localStorage.removeItem('testimonials_cache');
                                      localStorage.removeItem('testimonials_cache_time');
                                      loadTestimonials();
                                      alert(newFeatured ? 'Témoignage mis en avant' : 'Témoignage retiré des favoris');
                                    } else {
                                      alert(response.error || 'Erreur lors de la mise à jour');
                                    }
                                  });
                              }}
                              className={`p-2 rounded-lg transition-all ${
                                testimonial.is_featured
                                  ? 'hover:bg-slate-50 text-slate-400'
                                  : 'hover:bg-yellow-50 text-yellow-400'
                              }`}
                              title={testimonial.is_featured ? 'Retirer des favoris' : 'Mettre en avant'}
                            >
                              {testimonial.is_featured ? '⭐' : '☆'}
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Êtes-vous sûr de vouloir supprimer ce témoignage ?')) {
                                  apiService.deleteTestimonial(testimonial.id)
                                    .then(response => {
                                      if (response.success) {
                                        // Clear homepage testimonials cache
                                        localStorage.removeItem('testimonials_cache');
                                        localStorage.removeItem('testimonials_cache_time');
                                        loadTestimonials();
                                        alert('Témoignage supprimé');
                                      } else {
                                        alert(response.error || 'Erreur lors de la suppression');
                                      }
                                    });
                                }
                              }}
                              className="p-2 hover:bg-red-50 rounded-lg transition-all text-red-400"
                              title="Supprimer"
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
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Contenu & Site</h2>
                  <p className="text-slate-500 text-sm">
                    {siteContent.length} éléments de contenu • {siteSettings.length} paramètres
                  </p>
                </div>
              </div>
            </div>

            {/* Contenu du Site */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-xl font-bold mb-6">Contenu du Site</h3>
              <div className="space-y-6">
                {siteContent.map((content: any) => (
                  <div key={content.id} className="border border-slate-200 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-bold text-slate-900">{content.content_key}</h4>
                        <p className="text-sm text-slate-500">Catégorie: {content.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-md ${
                          content.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {content.is_active ? 'Actif' : 'Inactif'}
                        </span>
                        <span className="text-xs text-slate-400">Ordre: {content.sort_order}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Titre</label>
                        <input
                          type="text"
                          defaultValue={content.title || ''}
                          onBlur={(e) => {
                            if (e.target.value !== content.title) {
                              apiService.updateSiteContent(content.content_key, { content_value: e.target.value })
                                .then(response => {
                                  if (response.success) {
                                    loadSiteContent();
                                  }
                                });
                            }
                          }}
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                          placeholder="Titre du contenu..."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Contenu</label>
                        <textarea
                          defaultValue={content.content || ''}
                          onBlur={(e) => {
                            if (e.target.value !== content.content) {
                              apiService.updateSiteContent(content.content_key, { content_value: e.target.value })
                                .then(response => {
                                  if (response.success) {
                                    loadSiteContent();
                                  }
                                });
                            }
                          }}
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500 resize-none"
                          rows={4}
                          placeholder="Contenu..."
                        />
                      </div>

                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={content.is_active}
                            onChange={(e) => {
                              apiService.updateSiteContent(content.content_key, { is_active: e.target.checked })
                                .then(response => {
                                  if (response.success) {
                                    loadSiteContent();
                                  }
                                });
                            }}
                            className="rounded"
                          />
                          <span className="text-sm font-bold text-slate-700">Actif</span>
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Paramètres du Site */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-xl font-bold mb-6">Paramètres du Site</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {siteSettings.map((setting: any) => (
                  <div key={setting.id} className="border border-slate-200 rounded-xl p-6">
                    <div className="mb-4">
                      <h4 className="font-bold text-slate-900">{setting.setting_key}</h4>
                      <p className="text-sm text-slate-500">Catégorie: {setting.category}</p>
                    </div>

                    <div className="space-y-4">
                      {setting.setting_type === 'boolean' ? (
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={setting.setting_value === 'true'}
                            onChange={(e) => {
                              apiService.updateSiteSetting(setting.setting_key, e.target.checked ? 'true' : 'false')
                                .then(response => {
                                  if (response.success) {
                                    loadSiteSettings();
                                  }
                                });
                            }}
                            className="rounded"
                          />
                          <span className="text-sm font-bold text-slate-700">Activé</span>
                        </label>
                      ) : (
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Valeur</label>
                          <input
                            type={setting.setting_type === 'number' ? 'number' : 'text'}
                            defaultValue={setting.setting_value || ''}
                            onBlur={(e) => {
                              if (e.target.value !== setting.setting_value) {
                                apiService.updateSiteSetting(setting.setting_key, e.target.value)
                                  .then(response => {
                                    if (response.success) {
                                      loadSiteSettings();
                                    }
                                  });
                              }
                            }}
                            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                            placeholder="Valeur..."
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 flex items-center justify-center p-16 md:p-20 text-center">
            <div className="max-w-md mx-auto space-y-4">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings size={40} className="text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Paramètres Système
              </h3>
              <p className="text-slate-500 text-sm">
                Configuration avancée du système en cours de développement.
              </p>
              <p className="text-xs text-slate-400 uppercase font-black tracking-[0.2em]">
                Bientôt disponible
              </p>
            </div>
          </div>
        )}

        {/* Quote Modal */}
        {showQuoteModal && selectedQuote && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {quoteModalMode === 'view' ? 'Détails du Devis' : 'Modifier le Devis'}
                  </h3>
                  <button
                    onClick={() => setShowQuoteModal(false)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Client</label>
                      <div className="p-3 bg-slate-50 rounded-xl">
                        <p className="font-semibold text-slate-900">{selectedQuote.full_name}</p>
                        <p className="text-sm text-slate-600">{selectedQuote.company || 'N/A'}</p>
                        <p className="text-sm text-slate-500">{selectedQuote.email}</p>
                        {selectedQuote.phone && <p className="text-sm text-slate-500">{selectedQuote.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Détails du Projet</label>
                      <div className="p-3 bg-slate-50 rounded-xl space-y-2">
                        <p><span className="font-medium">Service:</span> {selectedQuote.service_type || 'N/A'}</p>
                        <p><span className="font-medium">Budget:</span> {selectedQuote.budget_range || 'N/A'}</p>
                        <p><span className="font-medium">Complexité IA:</span> {selectedQuote.ai_complexity_score || 'N/A'}</p>
                        <p><span className="font-medium">Date:</span> {formatDate(selectedQuote.created_at)}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                    <div className="p-4 bg-slate-50 rounded-xl max-h-32 overflow-y-auto">
                      <p className="text-slate-700 whitespace-pre-wrap">{selectedQuote.description}</p>
                    </div>
                  </div>

                  {quoteModalMode === 'edit' && (
                    <div className="border-t pt-6">
                      <h4 className="text-lg font-bold mb-4">Modifier le Statut</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Statut</label>
                          <select
                            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                            defaultValue={selectedQuote.status}
                            id="status-select"
                          >
                            <option value="pending">En attente</option>
                            <option value="analyzed">Analysé</option>
                            <option value="contacted">Contacté</option>
                            <option value="quoted">Devisé</option>
                            <option value="won">Gagné</option>
                            <option value="lost">Perdu</option>
                            <option value="cancelled">Annulé</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Notes Admin</label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500"
                            placeholder="Ajouter une note..."
                            id="admin-notes-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-6 border-t">
                    <button
                      onClick={() => setShowQuoteModal(false)}
                      className="px-6 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
                    >
                      Fermer
                    </button>
                    {quoteModalMode === 'view' && (
                      <button
                        onClick={async () => {
                          try {
                            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/quotes/${selectedQuote.id}/follow-up`, {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${authService.getToken()}`
                              }
                            });

                            const result = await response.json();
                            if (result.success) {
                              alert('Email de suivi envoyé avec succès');
                            } else {
                              alert(result.error || 'Erreur lors de l\'envoi de l\'email');
                            }
                          } catch (error) {
                            console.error('Erreur envoi email de suivi:', error);
                            alert('Erreur lors de l\'envoi de l\'email de suivi');
                          }
                        }}
                        className="px-6 py-3 rounded-xl font-bold text-white"
                        style={{backgroundColor: '#F97316'}}
                      >
                        📧 Envoyer Email de Suivi
                      </button>
                    )}
                    {quoteModalMode === 'edit' && (
                      <button
                        onClick={() => {
                          const statusSelect = document.getElementById('status-select') as HTMLSelectElement;
                          const adminNotesInput = document.getElementById('admin-notes-input') as HTMLInputElement;

                          const updates: any = {};
                          if (statusSelect.value !== selectedQuote.status) {
                            updates.status = statusSelect.value;
                          }
                          if (adminNotesInput.value.trim()) {
                            updates.admin_notes = adminNotesInput.value.trim();
                          }

                          if (Object.keys(updates).length > 0) {
                            handleUpdateQuote(updates);
                          } else {
                            setShowQuoteModal(false);
                          }
                        }}
                        className="px-6 py-3 rounded-xl font-bold text-white"
                        style={{backgroundColor: '#0F172A'}}
                      >
                        Sauvegarder
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Message Modal */}
        {showMessageModal && selectedMessage && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Répondre au Message</h3>
                  <button
                    onClick={() => setShowMessageModal(false)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Message original */}
                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
                    <div className="flex items-center gap-3 mb-3">
                      <h4 className="font-bold text-slate-900">{selectedMessage.name}</h4>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        selectedMessage.urgency_level === 'high' ? 'bg-red-50 text-red-600' :
                        selectedMessage.urgency_level === 'medium' ? '' :
                        'bg-slate-50 text-slate-600'
                      }`}
                      style={selectedMessage.urgency_level === 'medium' ? {backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#F97316'} : {}}
                      >
                        {selectedMessage.urgency_level === 'high' ? 'Urgent' : selectedMessage.urgency_level === 'medium' ? 'Moyen' : 'Faible'}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700 mb-2">{selectedMessage.subject || 'Sans sujet'}</p>
                    <p className="text-sm text-slate-600 mb-3">{selectedMessage.message}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>{selectedMessage.email}</span>
                      <span>{formatDate(selectedMessage.created_at)}</span>
                    </div>
                  </div>

                  {/* Zone de réponse */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Votre réponse</label>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500 resize-none"
                      rows={6}
                      placeholder="Tapez votre réponse ici..."
                    />
                  </div>

                  <div className="flex gap-3 pt-6 border-t">
                    <button
                      onClick={() => setShowMessageModal(false)}
                      className="flex-1 px-6 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={handleReplyToMessage}
                      disabled={!replyText.trim()}
                      className="flex-1 px-6 py-3 rounded-xl font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{backgroundColor: '#0F172A'}}
                    >
                      Envoyer la réponse
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
