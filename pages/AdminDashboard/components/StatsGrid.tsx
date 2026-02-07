import React from 'react';
import {
  FileText,
  FolderKanban,
  MessageSquare,
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { THEME } from '../../../constants/theme';

interface DashboardStats {
  pending_quotes: number;
  new_messages: number;
  active_projects: number;
  open_positions: number;
  won_quotes: number;
  messages_last_week: number;
  quotes_last_month: number;
}

interface StatsGridProps {
  stats: DashboardStats | null;
  loading?: boolean;
}

interface StatCardData {
  label: string;
  value: number;
  trend: string;
  trendValue?: number;
  trendDirection?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const StatsGrid: React.FC<StatsGridProps> = ({ stats, loading = false }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6 animate-pulse`}
          >
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-slate-200 rounded-2xl" />
              <div className="flex-1">
                <div className="h-4 bg-slate-200 rounded w-24 mb-3" />
                <div className="h-8 bg-slate-200 rounded w-16 mb-2" />
                <div className="h-3 bg-slate-200 rounded w-32" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Calculer les tendances
  const calculateTrend = (current: number, previous: number): { value: number; direction: 'up' | 'down' | 'neutral' } => {
    if (previous === 0) return { value: 0, direction: 'neutral' };
    const percent = ((current - previous) / previous) * 100;
    if (percent > 5) return { value: Math.abs(percent), direction: 'up' };
    if (percent < -5) return { value: Math.abs(percent), direction: 'down' };
    return { value: Math.abs(percent), direction: 'neutral' };
  };

  const quotesTrend = stats?.quotes_last_month ? calculateTrend(stats.pending_quotes, Math.max(1, stats.quotes_last_month - stats.pending_quotes)) : { value: 0, direction: 'neutral' as const };
  const messagesTrend = stats?.messages_last_week ? calculateTrend(stats.new_messages, Math.max(1, stats.messages_last_week - stats.new_messages)) : { value: 0, direction: 'neutral' as const };

  const statsData: StatCardData[] = [
    {
      label: 'Devis en attente',
      value: stats?.pending_quotes || 0,
      trend: `${stats?.quotes_last_month || 0} ce mois`,
      trendValue: quotesTrend.value,
      trendDirection: quotesTrend.direction,
      icon: <FileText size={24} />,
      color: THEME.colors.info,
      bgColor: 'rgba(59, 130, 246, 0.1)',
    },
    {
      label: 'Projets actifs',
      value: stats?.active_projects || 0,
      trend: `${stats?.won_quotes || 0} gagnés`,
      trendValue: stats?.won_quotes,
      trendDirection: (stats?.won_quotes || 0) > 0 ? 'up' : 'neutral',
      icon: <FolderKanban size={24} />,
      color: THEME.colors.primary,
      bgColor: 'rgba(249, 115, 22, 0.1)',
    },
    {
      label: 'Nouveaux messages',
      value: stats?.new_messages || 0,
      trend: `${stats?.messages_last_week || 0} cette semaine`,
      trendValue: messagesTrend.value,
      trendDirection: messagesTrend.direction,
      icon: <MessageSquare size={24} />,
      color: THEME.colors.success,
      bgColor: 'rgba(16, 185, 129, 0.1)',
    },
    {
      label: 'Postes ouverts',
      value: stats?.open_positions || 0,
      trend: 'Recrutement actif',
      icon: <Users size={24} />,
      color: THEME.colors.warning,
      bgColor: 'rgba(245, 158, 11, 0.1)',
    },
  ];

  const getTrendIcon = (direction?: 'up' | 'down' | 'neutral') => {
    switch (direction) {
      case 'up':
        return <TrendingUp size={14} className="text-green-600" aria-label="Tendance à la hausse" />;
      case 'down':
        return <TrendingDown size={14} className="text-red-600" aria-label="Tendance à la baisse" />;
      default:
        return <Minus size={14} className="text-slate-400" aria-label="Stable" />;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="region" aria-label="Statistiques du dashboard">
      {statsData.map((stat, i) => (
        <div
          key={i}
          className={`
            group bg-white ${THEME.borderRadius.card} ${THEME.shadows.card}
            border border-slate-200 p-6
            hover:${THEME.shadows.cardHover} hover:-translate-y-1
            ${THEME.transitions.normal}
            cursor-default
          `}
        >
          <div className="flex items-start gap-5">
            {/* Icon */}
            <div
              className={`
                p-3.5 ${THEME.borderRadius.button} 
                group-hover:scale-110 ${THEME.transitions.normal}
              `}
              style={{ backgroundColor: stat.bgColor }}
              aria-hidden="true"
            >
              {React.cloneElement(stat.icon as React.ReactElement, {
                style: { color: stat.color },
              })}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-600 mb-1">
                {stat.label}
              </p>
              <h4 className="text-3xl font-bold text-slate-900 mb-2">
                {stat.value}
              </h4>
              <div className="flex items-center gap-2 text-xs">
                {stat.trendDirection && stat.trendValue !== undefined && stat.trendValue > 0 && (
                  <>
                    {getTrendIcon(stat.trendDirection)}
                    <span
                      className={`font-semibold ${
                        stat.trendDirection === 'up'
                          ? 'text-green-600'
                          : stat.trendDirection === 'down'
                          ? 'text-red-600'
                          : 'text-slate-500'
                      }`}
                    >
                      {stat.trendValue.toFixed(1)}%
                    </span>
                  </>
                )}
                <span className="text-slate-500">{stat.trend}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
