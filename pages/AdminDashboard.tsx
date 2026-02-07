import React, { useState, useEffect, lazy, Suspense, useCallback, useMemo } from 'react';
import { authService } from '../services/authService';
import { apiService } from '../services/apiService';
import { THEME } from '../constants/theme';

// Components essentiels (chargés immédiatement)
import Sidebar from './AdminDashboard/components/Sidebar';
import DashboardHeader from './AdminDashboard/components/DashboardHeader';
import StatsGrid from './AdminDashboard/components/StatsGrid';

// Components chargés en lazy (optimisation)
const ReportsTab = lazy(() => import('./AdminDashboard/components/ReportsTab'));
const SettingsTab = lazy(() => import('./AdminDashboard/components/SettingsTab'));

// Import des anciens composants (à garder temporairement pour compatibilité)
import OverviewTab from './AdminDashboard/tabs/OverviewTab';
import QuotesTab from './AdminDashboard/tabs/QuotesTab';
import ProjectsTab from './AdminDashboard/tabs/ProjectsTab';
import MessagesTab from './AdminDashboard/tabs/MessagesTab';
import UsersTab from './AdminDashboard/tabs/UsersTab';
import TestimonialsTab from './AdminDashboard/tabs/TestimonialsTab';
import ContentTab from './AdminDashboard/tabs/ContentTab';

type AdminTab = 'overview' | 'quotes' | 'projects' | 'messages' | 'users' | 'testimonials' | 'content' | 'reports' | 'settings';

interface DashboardStats {
  pending_quotes: number;
  new_messages: number;
  active_projects: number;
  open_positions: number;
  won_quotes: number;
  messages_last_week: number;
  quotes_last_month: number;
}

// Loading fallback component
const TabLoadingFallback: React.FC = () => (
  <div className="flex items-center justify-center py-20">
    <div
      className="animate-spin rounded-full h-12 w-12 border-b-2"
      style={{ borderColor: THEME.colors.primary }}
      aria-label="Chargement..."
    />
  </div>
);

const AdminDashboard: React.FC = () => {
  // State
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUser] = useState(authService.getCurrentUser());
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Load dashboard data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const statsRes = await apiService.getDashboardStats();
        if (statsRes.success && statsRes.data) {
          setStats(statsRes.data);
        }
      } catch (error) {
        console.error('Erreur de chargement:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Handlers (mémorisés pour éviter re-renders inutiles)
  const handleTabChange = useCallback((tab: AdminTab) => {
    setActiveTab(tab);
  }, []);

  const handleLogout = useCallback(() => {
    authService.logout();
  }, []);

  const handleMobileSidebarClose = useCallback(() => {
    setIsMobileSidebarOpen(false);
  }, []);

  const handleMenuClick = useCallback(() => {
    setIsMobileSidebarOpen(true);
  }, []);

  // Compute page title and subtitle (mémorisé)
  const pageInfo = useMemo(() => {
    const titles: Record<AdminTab, { title: string; subtitle: string }> = {
      overview: { title: 'Vue d\'ensemble', subtitle: 'Bonjour, Administrateur. Voici l\'activité du jour.' },
      quotes: { title: 'Gestion des Devis', subtitle: 'Gérez toutes les demandes de devis.' },
      projects: { title: 'Bibliothèque Projets', subtitle: 'Gérez les projets affichés sur le site.' },
      messages: { title: 'Messagerie Directe', subtitle: 'Tous les messages clients en un seul endroit.' },
      users: { title: 'Équipe & Accès', subtitle: 'Gérez les administrateurs et leurs permissions.' },
      testimonials: { title: 'Gestion des Témoignages', subtitle: 'Approuvez et gérez les témoignages clients.' },
      content: { title: 'Contenu & Site', subtitle: 'Gérez le contenu et les paramètres du site.' },
      reports: { title: 'Rapports & Analytics', subtitle: 'Consultez et téléchargez vos rapports.' },
      settings: { title: 'Paramètres Système', subtitle: 'Configurez votre compte et le système.' },
    };
    return titles[activeTab];
  }, [activeTab]);

  return (
    <div
      className="flex min-h-screen font-sans text-slate-900"
      style={{ backgroundColor: THEME.colors.neutral[50] }}
    >
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onLogout={handleLogout}
        currentUser={currentUser}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={handleMobileSidebarClose}
      />

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-x-hidden">
        <div className={THEME.layout.containerPadding}>
          {/* Header */}
          <DashboardHeader
            title={pageInfo.title}
            subtitle={pageInfo.subtitle}
            currentUser={currentUser}
            onMenuClick={handleMenuClick}
          />

          {/* Tab Content */}
          <Suspense fallback={<TabLoadingFallback />}>
            {activeTab === 'overview' && (
              <div className={THEME.spacing.sectionLarge}>
                <StatsGrid stats={stats} loading={loading} />
                <OverviewTab stats={stats} loading={loading} />
              </div>
            )}

            {activeTab === 'quotes' && <QuotesTab />}

            {activeTab === 'projects' && <ProjectsTab />}

            {activeTab === 'messages' && <MessagesTab />}

            {activeTab === 'users' && <UsersTab />}

            {activeTab === 'testimonials' && <TestimonialsTab />}

            {activeTab === 'content' && <ContentTab />}

            {activeTab === 'reports' && <ReportsTab />}

            {activeTab === 'settings' && <SettingsTab currentUser={currentUser} />}
          </Suspense>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
