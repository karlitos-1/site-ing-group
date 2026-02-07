import React, { useState, useEffect } from 'react';
import { Plus, Edit, Key, UserX, UserCheck } from 'lucide-react';
import { apiService } from '../../../services/apiService';
import { THEME } from '../../../constants/theme';

interface Admin {
  id: string;
  email: string;
  full_name: string;
  role: 'superadmin' | 'editor';
  last_login: string | null;
  is_active: boolean;
  created_at: string;
}

const UsersTab: React.FC = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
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

  const loadAdmins = async () => {
    const response = await apiService.getAdmins();
    if (response.success && response.data) {
      setAdmins(response.data);
    }
  };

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className={THEME.spacing.card}>
      {/* Header avec bouton ajouter */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`${THEME.typography.sectionTitle} text-slate-900 mb-2`}>
              Gestion des Administrateurs
            </h2>
            <p className="text-slate-500 text-sm">{admins.length} administrateur(s) au total</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className={`text-white px-6 py-3 ${THEME.borderRadius.button} font-bold flex items-center gap-2 ${THEME.transitions.normal} hover:shadow-lg hover:scale-105`}
            style={{ backgroundColor: THEME.colors.secondary }}
            aria-label="Ajouter un administrateur"
          >
            <Plus size={18} />
            Ajouter Admin
          </button>
        </div>
      </div>

      {/* Liste des admins */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <tr>
                <th className="px-6 py-4">Administrateur</th>
                <th className="px-6 py-4">Rôle</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4">Dernière connexion</th>
                <th className="px-6 py-4">Créé le</th>
                <th className="px-6 py-4">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {admins.map((admin) => (
                <tr key={admin.id} className={`hover:bg-slate-50/50 ${THEME.transitions.colors} group`}>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 ${THEME.borderRadius.avatar} flex items-center justify-center font-bold border-2 border-white ${THEME.shadows.card}`}
                        style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)', color: THEME.colors.primary }}
                      >
                        {admin.full_name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{admin.full_name}</p>
                        <p className="text-xs text-slate-400">{admin.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`text-[10px] font-black uppercase px-3 py-1 ${THEME.borderRadius.badge} ${
                        admin.role === 'superadmin'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {admin.role === 'superadmin' ? 'Super Admin' : 'Éditeur'}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`text-[10px] font-black uppercase px-3 py-1 ${THEME.borderRadius.badge} ${
                        admin.is_active
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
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
                    <div className={`flex items-center gap-2 opacity-0 group-hover:opacity-100 ${THEME.transitions.normal}`}>
                      <button
                        onClick={() => openEditModal(admin)}
                        className={`p-2 hover:bg-white ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                        title="Modifier"
                        aria-label={`Modifier ${admin.full_name}`}
                      >
                        <Edit size={14} className="text-slate-400" />
                      </button>
                      <button
                        onClick={() => openPasswordModal(admin)}
                        className={`p-2 hover:bg-white ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                        title="Changer mot de passe"
                        aria-label={`Changer le mot de passe de ${admin.full_name}`}
                      >
                        <Key size={14} className="text-slate-400" />
                      </button>
                      {admin.is_active ? (
                        <button
                          onClick={() => handleDeleteAdmin(admin)}
                          className={`p-2 hover:bg-red-50 ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                          title="Désactiver"
                          aria-label={`Désactiver ${admin.full_name}`}
                        >
                          <UserX size={14} className="text-red-400" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleActivateAdmin(admin)}
                          className={`p-2 hover:bg-emerald-50 ${THEME.borderRadius.small} ${THEME.transitions.normal}`}
                          title="Réactiver"
                          aria-label={`Réactiver ${admin.full_name}`}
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-labelledby="create-admin-title">
          <div className={`bg-white ${THEME.borderRadius.modal} p-8 max-w-md w-full mx-4`}>
            <h3 id="create-admin-title" className={`${THEME.typography.cardTitle} mb-6`}>
              Créer un Administrateur
            </h3>
            <div className={THEME.spacing.cardSmall}>
              <div>
                <label htmlFor="create-email" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Email
                </label>
                <input
                  id="create-email"
                  type="email"
                  value={createForm.email}
                  onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                  placeholder="admin@exemple.com"
                />
              </div>
              <div>
                <label htmlFor="create-fullname" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Nom complet
                </label>
                <input
                  id="create-fullname"
                  type="text"
                  value={createForm.fullName}
                  onChange={(e) => setCreateForm({ ...createForm, fullName: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                  placeholder="Jean Dupont"
                />
              </div>
              <div>
                <label htmlFor="create-password" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Mot de passe
                </label>
                <input
                  id="create-password"
                  type="password"
                  value={createForm.password}
                  onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label htmlFor="create-role" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Rôle
                </label>
                <select
                  id="create-role"
                  value={createForm.role}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, role: e.target.value as 'editor' | 'superadmin' })
                  }
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                >
                  <option value="editor">Éditeur</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowCreateModal(false)}
                className={`flex-1 px-6 py-3 border border-slate-200 ${THEME.borderRadius.button} font-bold text-slate-600 hover:bg-slate-50`}
              >
                Annuler
              </button>
              <button
                onClick={handleCreateAdmin}
                disabled={loading}
                className={`flex-1 px-6 py-3 ${THEME.borderRadius.button} font-bold text-white disabled:opacity-50`}
                style={{ backgroundColor: THEME.colors.secondary }}
              >
                {loading ? 'Création...' : 'Créer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Modifier Admin */}
      {showEditModal && selectedAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-labelledby="edit-admin-title">
          <div className={`bg-white ${THEME.borderRadius.modal} p-8 max-w-md w-full mx-4`}>
            <h3 id="edit-admin-title" className={`${THEME.typography.cardTitle} mb-6`}>
              Modifier l'Administrateur
            </h3>
            <div className={THEME.spacing.cardSmall}>
              <div>
                <label htmlFor="edit-email" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                />
              </div>
              <div>
                <label htmlFor="edit-fullname" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Nom complet
                </label>
                <input
                  id="edit-fullname"
                  type="text"
                  value={editForm.fullName}
                  onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                />
              </div>
              <div>
                <label htmlFor="edit-role" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Rôle
                </label>
                <select
                  id="edit-role"
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value as 'editor' | 'superadmin' })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                >
                  <option value="editor">Éditeur</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="edit-is-active"
                  checked={editForm.isActive}
                  onChange={(e) => setEditForm({ ...editForm, isActive: e.target.checked })}
                  className="rounded"
                />
                <label htmlFor="edit-is-active" className={`${THEME.typography.label} text-slate-700`}>
                  Actif
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowEditModal(false)}
                className={`flex-1 px-6 py-3 border border-slate-200 ${THEME.borderRadius.button} font-bold text-slate-600 hover:bg-slate-50`}
              >
                Annuler
              </button>
              <button
                onClick={handleEditAdmin}
                disabled={loading}
                className={`flex-1 px-6 py-3 ${THEME.borderRadius.button} font-bold text-white disabled:opacity-50`}
                style={{ backgroundColor: THEME.colors.secondary }}
              >
                {loading ? 'Modification...' : 'Modifier'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Changer Mot de Passe */}
      {showPasswordModal && selectedAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-labelledby="password-admin-title">
          <div className={`bg-white ${THEME.borderRadius.modal} p-8 max-w-md w-full mx-4`}>
            <h3 id="password-admin-title" className={`${THEME.typography.cardTitle} mb-6`}>
              Changer le Mot de Passe
            </h3>
            <p className="text-sm text-slate-600 mb-6">Pour {selectedAdmin.full_name}</p>
            <div className={THEME.spacing.cardSmall}>
              <div>
                <label htmlFor="current-password" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Mot de passe actuel
                </label>
                <input
                  id="current-password"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label htmlFor="new-password" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Nouveau mot de passe
                </label>
                <input
                  id="new-password"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label htmlFor="confirm-password" className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                  Confirmer le mot de passe
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowPasswordModal(false)}
                className={`flex-1 px-6 py-3 border border-slate-200 ${THEME.borderRadius.button} font-bold text-slate-600 hover:bg-slate-50`}
              >
                Annuler
              </button>
              <button
                onClick={handleChangePassword}
                disabled={loading}
                className={`flex-1 px-6 py-3 ${THEME.borderRadius.button} font-bold text-white disabled:opacity-50`}
                style={{ backgroundColor: THEME.colors.secondary }}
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

export default UsersTab;
