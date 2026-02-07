import React, { useState } from 'react';
import {
  User,
  Lock,
  Bell,
  Globe,
  Mail,
  Shield,
  Key,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
} from 'lucide-react';
import { THEME } from '../../../constants/theme';

interface SettingsTabProps {
  currentUser: {
    email?: string;
    full_name?: string;
    fullName?: string;
    role?: 'superadmin' | 'editor';
  } | null;
}

const SettingsTab: React.FC<SettingsTabProps> = ({ currentUser }) => {
  // Account settings
  const [fullName, setFullName] = useState(currentUser?.full_name || currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');

  // Password change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [quoteAlerts, setQuoteAlerts] = useState(true);
  const [messageAlerts, setMessageAlerts] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);

  // System settings (superadmin only)
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [apiAccessEnabled, setApiAccessEnabled] = useState(true);

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveAccount = () => {
    // Simuler la sauvegarde
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    alert(`Paramètres du compte sauvegardés:\nNom: ${fullName}\nEmail: ${email}`);
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    if (newPassword.length < 8) {
      alert('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }
    alert('Mot de passe changé avec succès');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleSaveNotifications = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    alert('Préférences de notification sauvegardées');
  };

  const handleSaveSystem = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    alert('Paramètres système sauvegardés');
  };

  const isSuperAdmin = currentUser?.role === 'superadmin';

  return (
    <div className={THEME.spacing.section}>
      {/* Success banner */}
      {saveSuccess && (
        <div
          className={`
            bg-green-50 border border-green-200 ${THEME.borderRadius.button}
            p-4 flex items-center gap-3 mb-6
          `}
        >
          <CheckCircle2 size={20} className="text-green-600" aria-hidden="true" />
          <span className="text-sm font-bold text-green-800">
            Paramètres sauvegardés avec succès !
          </span>
        </div>
      )}

      {/* Account Settings */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 overflow-hidden`}>
        <div className="px-6 py-5 border-b border-slate-200 flex items-center gap-3">
          <User size={20} className="text-slate-600" aria-hidden="true" />
          <h3 className={`${THEME.typography.cardTitle} text-slate-900`}>
            Paramètres du Compte
          </h3>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-bold text-slate-700 mb-2">
                Nom complet
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`
                  w-full px-4 py-3 border border-slate-200
                  ${THEME.borderRadius.input} bg-white
                  focus:outline-none focus:ring-2 focus:ring-orange-500
                `}
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`
                  w-full px-4 py-3 border border-slate-200
                  ${THEME.borderRadius.input} bg-white
                  focus:outline-none focus:ring-2 focus:ring-orange-500
                `}
                placeholder="email@exemple.com"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              onClick={handleSaveAccount}
              className={`
                flex items-center gap-2 px-6 py-3
                ${THEME.borderRadius.button} font-bold text-white
                ${THEME.shadows.button} ${THEME.transitions.normal}
                hover:${THEME.shadows.elevated} hover:scale-105
                focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
              `}
              style={{ backgroundColor: THEME.colors.primary }}
            >
              <Save size={18} aria-hidden="true" />
              Sauvegarder
            </button>
          </div>
        </div>
      </div>

      {/* Password Change */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 overflow-hidden`}>
        <div className="px-6 py-5 border-b border-slate-200 flex items-center gap-3">
          <Lock size={20} className="text-slate-600" aria-hidden="true" />
          <h3 className={`${THEME.typography.cardTitle} text-slate-900`}>
            Changer le Mot de Passe
          </h3>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-bold text-slate-700 mb-2">
              Mot de passe actuel
            </label>
            <div className="relative">
              <input
                id="currentPassword"
                type={showPasswords ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={`
                  w-full px-4 py-3 pr-12 border border-slate-200
                  ${THEME.borderRadius.input} bg-white
                  focus:outline-none focus:ring-2 focus:ring-orange-500
                `}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPasswords(!showPasswords)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label={showPasswords ? 'Masquer les mots de passe' : 'Afficher les mots de passe'}
              >
                {showPasswords ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="newPassword" className="block text-sm font-bold text-slate-700 mb-2">
                Nouveau mot de passe
              </label>
              <input
                id="newPassword"
                type={showPasswords ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={`
                  w-full px-4 py-3 border border-slate-200
                  ${THEME.borderRadius.input} bg-white
                  focus:outline-none focus:ring-2 focus:ring-orange-500
                `}
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-slate-700 mb-2">
                Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type={showPasswords ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`
                  w-full px-4 py-3 border border-slate-200
                  ${THEME.borderRadius.input} bg-white
                  focus:outline-none focus:ring-2 focus:ring-orange-500
                `}
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <strong>Conseil de sécurité:</strong> Utilisez au moins 8 caractères avec des majuscules, minuscules, chiffres et symboles.
            </p>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              onClick={handleChangePassword}
              className={`
                flex items-center gap-2 px-6 py-3
                ${THEME.borderRadius.button} font-bold text-white
                bg-slate-900 ${THEME.shadows.button} ${THEME.transitions.normal}
                hover:bg-slate-800 hover:${THEME.shadows.elevated}
                focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2
              `}
            >
              <Lock size={18} aria-hidden="true" />
              Changer le mot de passe
            </button>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 overflow-hidden`}>
        <div className="px-6 py-5 border-b border-slate-200 flex items-center gap-3">
          <Bell size={20} className="text-slate-600" aria-hidden="true" />
          <h3 className={`${THEME.typography.cardTitle} text-slate-900`}>
            Notifications
          </h3>
        </div>

        <div className="p-6 space-y-4">
          {[
            { id: 'email', label: 'Notifications par email', checked: emailNotifications, setter: setEmailNotifications },
            { id: 'quotes', label: 'Alertes nouveaux devis', checked: quoteAlerts, setter: setQuoteAlerts },
            { id: 'messages', label: 'Alertes nouveaux messages', checked: messageAlerts, setter: setMessageAlerts },
            { id: 'report', label: 'Rapport hebdomadaire par email', checked: weeklyReport, setter: setWeeklyReport },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <label htmlFor={item.id} className="text-sm font-bold text-slate-700 cursor-pointer">
                {item.label}
              </label>
              <input
                id={item.id}
                type="checkbox"
                checked={item.checked}
                onChange={(e) => item.setter(e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
              />
            </div>
          ))}

          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              onClick={handleSaveNotifications}
              className={`
                flex items-center gap-2 px-6 py-3
                ${THEME.borderRadius.button} font-bold text-white
                ${THEME.shadows.button} ${THEME.transitions.normal}
                hover:${THEME.shadows.elevated} hover:scale-105
                focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
              `}
              style={{ backgroundColor: THEME.colors.primary }}
            >
              <Save size={18} aria-hidden="true" />
              Sauvegarder
            </button>
          </div>
        </div>
      </div>

      {/* System Settings - Super Admin only */}
      {isSuperAdmin && (
        <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-red-200 overflow-hidden`}>
          <div className="px-6 py-5 border-b border-red-200 flex items-center gap-3 bg-red-50">
            <Shield size={20} className="text-red-600" aria-hidden="true" />
            <h3 className={`${THEME.typography.cardTitle} text-red-900`}>
              Paramètres Système (Super Admin)
            </h3>
          </div>

          <div className="p-6 space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-sm text-amber-800 font-bold">
                ⚠️ Attention: Ces paramètres affectent l'ensemble du système.
              </p>
            </div>

            {[
              { id: 'maintenance', label: 'Mode maintenance (désactive l\'accès public)', checked: maintenanceMode, setter: setMaintenanceMode },
              { id: 'api', label: 'Accès API activé', checked: apiAccessEnabled, setter: setApiAccessEnabled },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <label htmlFor={item.id} className="text-sm font-bold text-slate-700 cursor-pointer">
                  {item.label}
                </label>
                <input
                  id={item.id}
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.setter(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-red-500 focus:ring-red-500 cursor-pointer"
                />
              </div>
            ))}

            <div className="flex justify-end pt-4 border-t border-slate-200">
              <button
                onClick={handleSaveSystem}
                className={`
                  flex items-center gap-2 px-6 py-3
                  ${THEME.borderRadius.button} font-bold text-white
                  bg-red-600 ${THEME.shadows.button} ${THEME.transitions.normal}
                  hover:bg-red-700 hover:${THEME.shadows.elevated}
                  focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
                `}
              >
                <Save size={18} aria-hidden="true" />
                Sauvegarder (Système)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsTab;
