import React from 'react';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  FolderKanban,
  Users2,
  Settings,
  LogOut,
  BarChart3,
  ChevronRight,
  X,
} from 'lucide-react';
import { THEME } from '../../../constants/theme';

type AdminTab = 'overview' | 'quotes' | 'projects' | 'messages' | 'users' | 'testimonials' | 'content' | 'reports' | 'settings';

interface SidebarProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  onLogout: () => void;
  currentUser: {
    fullName?: string;
    full_name?: string;
    email?: string;
    role?: 'superadmin' | 'editor';
  } | null;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const NAVIGATION_ITEMS = [
  { id: 'overview' as AdminTab, icon: LayoutDashboard, label: 'Vue d\'ensemble' },
  { id: 'quotes' as AdminTab, icon: FileText, label: 'Devis & Demandes' },
  { id: 'projects' as AdminTab, icon: FolderKanban, label: 'Projets' },
  { id: 'messages' as AdminTab, icon: MessageSquare, label: 'Messages Clients' },
  { id: 'users' as AdminTab, icon: Users2, label: 'Équipe & Accès' },
  { id: 'testimonials' as AdminTab, icon: MessageSquare, label: 'Témoignages' },
  { id: 'content' as AdminTab, icon: FileText, label: 'Contenu & Site' },
  { id: 'reports' as AdminTab, icon: BarChart3, label: 'Rapports', isNew: true },
  { id: 'settings' as AdminTab, icon: Settings, label: 'Paramètres' },
];

const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  onLogout,
  currentUser,
  isMobileOpen,
  onMobileClose,
}) => {
  const userName = currentUser?.full_name || currentUser?.fullName || 'Admin';
  const userInitials = userName.substring(0, 2).toUpperCase();

  return (
    <>
      {/* Overlay pour mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen z-50
          ${THEME.layout.sidebarWidth} lg:${THEME.layout.sidebarWidth}
          bg-white border-r border-slate-200 flex flex-col
          ${THEME.shadows.elevated}
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Navigation principale du dashboard"
      >
        {/* Header avec logo - VERSION PRO */}
        <div className="px-6 pt-8 pb-6 border-b border-slate-200">
          {/* Bouton fermeture mobile */}
          <button
            onClick={onMobileClose}
            className="lg:hidden absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Fermer le menu"
          >
            <X size={20} className="text-slate-600" />
          </button>

          {/* Logo redesigné - professionnel */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className={`
                w-14 h-14 ${THEME.borderRadius.button} 
                flex items-center justify-center 
                ${THEME.shadows.button}
                bg-gradient-to-br from-orange-500 to-orange-600
              `}
            >
              <img
                src="/INGLOGO.jpg"
                alt="ING-GROUPE Logo"
                className="h-9 w-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              <span
                className="hidden text-white font-black text-lg"
                style={{ display: 'none' }}
              >
                ING
              </span>
            </div>
            <div>
              <p className={`text-xs font-black uppercase tracking-[0.25em] ${THEME.colors.primary}`}
                 style={{ color: THEME.colors.primary }}>
                Console Admin
              </p>
              <p className="text-lg font-bold text-slate-900 mt-1">ING-GROUPE</p>
            </div>
          </div>

          {/* User info card */}
          <div className={`px-4 py-3 bg-slate-50 ${THEME.borderRadius.badge} border border-slate-200`}>
            <div className="flex items-center gap-3">
              <div
                className={`
                  w-10 h-10 ${THEME.borderRadius.avatar} 
                  flex items-center justify-center font-bold text-white
                  ${THEME.shadows.button}
                `}
                style={{ backgroundColor: THEME.colors.primary }}
                aria-hidden="true"
              >
                {userInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{userName}</p>
                <p className="text-xs text-slate-600 truncate">{currentUser?.email}</p>
              </div>
            </div>
            {currentUser?.role && (
              <div className="mt-2 pt-2 border-t border-slate-200">
                <span className={`${THEME.typography.badge} px-2 py-1 ${THEME.borderRadius.small}`}
                      style={{
                        backgroundColor: currentUser.role === 'superadmin' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                        color: currentUser.role === 'superadmin' ? THEME.colors.danger : THEME.colors.neutral[600]
                      }}>
                  {currentUser.role === 'superadmin' ? '⭐ Super Admin' : '✏️ Éditeur'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto" aria-label="Navigation du dashboard">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  onMobileClose();
                }}
                className={`
                  group w-full flex items-center gap-3 px-4 py-3.5 
                  ${THEME.borderRadius.badge} text-left
                  ${THEME.transitions.normal}
                  ${isActive
                    ? `text-white ${THEME.shadows.button} scale-[1.02]`
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
                style={isActive ? { backgroundColor: THEME.colors.primary } : {}}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon
                  size={20}
                  className={`${THEME.transitions.normal} ${isActive ? '' : 'group-hover:scale-110'}`}
                  aria-hidden="true"
                />
                <span className={`font-semibold text-sm flex-1 ${THEME.transitions.normal}`}>
                  {item.label}
                </span>
                {item.isNew && (
                  <span
                    className="text-[9px] font-black px-2 py-0.5 rounded-md bg-green-100 text-green-700"
                    aria-label="Nouveau"
                  >
                    NEW
                  </span>
                )}
                {isActive && (
                  <ChevronRight className="ml-auto" size={16} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout button */}
        <div className="mt-auto px-6 pb-8 pt-6 border-t border-slate-200">
          <button
            onClick={onLogout}
            className={`
              w-full flex items-center justify-center gap-3 
              px-4 py-3 ${THEME.borderRadius.badge}
              text-sm font-bold text-white 
              bg-red-600 hover:bg-red-700 
              ${THEME.transitions.normal} ${THEME.shadows.button}
              hover:${THEME.shadows.elevated} transform hover:scale-105
              focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
            `}
            aria-label="Se déconnecter"
          >
            <LogOut size={18} aria-hidden="true" />
            Déconnexion
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
