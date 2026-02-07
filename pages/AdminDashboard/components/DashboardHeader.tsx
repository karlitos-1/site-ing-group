import React, { useState } from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { THEME } from '../../../constants/theme';

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  currentUser: {
    fullName?: string;
    full_name?: string;
    role?: 'superadmin' | 'editor';
  } | null;
  onMenuClick: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title,
  subtitle,
  currentUser,
  onMenuClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const userName = currentUser?.full_name || currentUser?.fullName || 'Admin';
  const userInitials = userName.substring(0, 2).toUpperCase();

  return (
    <header className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-10">
      <div className="flex items-center gap-4">
        {/* Menu hamburger mobile */}
        <button
          onClick={onMenuClick}
          className={`
            lg:hidden p-3 ${THEME.borderRadius.badge}
            bg-white border border-slate-200
            text-slate-600 hover:text-slate-900
            ${THEME.transitions.colors} ${THEME.shadows.card}
          `}
          aria-label="Ouvrir le menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className={`${THEME.typography.pageTitle} text-slate-900`}>
            {title}
          </h1>
          <p className="text-slate-600 mt-1 text-sm">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search box */}
        <div className="relative flex-1 lg:flex-none">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`
              w-full lg:w-64 pl-12 pr-4 py-3
              bg-white border border-slate-200
              ${THEME.borderRadius.input}
              text-slate-900 placeholder-slate-400
              ${THEME.transitions.colors} ${THEME.shadows.card}
              focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
            `}
            aria-label="Rechercher dans le dashboard"
          />
        </div>

        {/* Notification button */}
        <button
          className={`
            relative p-3 bg-white border border-slate-200
            ${THEME.borderRadius.badge} text-slate-600
            hover:text-orange-500 ${THEME.transitions.colors}
            ${THEME.shadows.card}
            focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
          `}
          aria-label="Notifications - 3 nouvelles"
        >
          <Bell size={20} />
          <span
            className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"
            aria-hidden="true"
          />
          <span className="sr-only">3 nouvelles notifications</span>
        </button>

        {/* User info - desktop only */}
        <div className="hidden lg:flex items-center gap-3 pl-6 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900">{userName}</p>
            <p className={`${THEME.typography.caption} text-slate-500 uppercase tracking-wider`}>
              {currentUser?.role === 'superadmin' ? 'Super Admin' : 'Éditeur'}
            </p>
          </div>
          <div
            className={`
              w-10 h-10 ${THEME.borderRadius.avatar}
              flex items-center justify-center font-bold
              border-2 border-white ${THEME.shadows.button}
              text-white
            `}
            style={{ backgroundColor: THEME.colors.primary }}
            aria-hidden="true"
          >
            {userInitials}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
