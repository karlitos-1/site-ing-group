/**
 * Design System Theme
 * Système centralisé de design tokens pour cohérence visuelle
 */

export const THEME = {
  // Palette de couleurs sémantiques
  colors: {
    primary: '#F97316',      // Orange principal
    primaryLight: '#FB923C', // Orange clair
    primaryDark: '#EA580C',  // Orange foncé
    
    secondary: '#0F172A',    // Slate très foncé
    secondaryLight: '#1E293B',
    
    success: '#10B981',      // Vert
    successLight: '#34D399',
    successDark: '#059669',
    
    warning: '#F59E0B',      // Amber
    warningLight: '#FBBF24',
    warningDark: '#D97706',
    
    danger: '#EF4444',       // Rouge
    dangerLight: '#F87171',
    dangerDark: '#DC2626',
    
    info: '#3B82F6',         // Bleu
    infoLight: '#60A5FA',
    infoDark: '#2563EB',
    
    // Neutrals avec meilleur contraste
    neutral: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',   // Utiliser au lieu de slate-500 pour meilleur contraste
      700: '#334155',
      800: '#1E293B',
      900: '#0F172A',
    }
  },
  
  // Border radius standardisés
  borderRadius: {
    card: 'rounded-3xl',
    button: 'rounded-xl',
    badge: 'rounded-lg',
    input: 'rounded-xl',
    modal: 'rounded-3xl',
    avatar: 'rounded-full',
    small: 'rounded-lg',
  },
  
  // Shadows standardisées
  shadows: {
    card: 'shadow-sm',
    cardHover: 'shadow-lg',
    elevated: 'shadow-xl',
    button: 'shadow-md',
    modal: 'shadow-2xl',
    none: 'shadow-none',
  },
  
  // Spacing standardisés
  spacing: {
    section: 'space-y-8',
    sectionLarge: 'space-y-10',
    card: 'space-y-6',
    cardSmall: 'space-y-4',
    list: 'space-y-3',
    inline: 'gap-4',
    inlineSmall: 'gap-2',
  },
  
  // Typography
  typography: {
    pageTitle: 'text-3xl font-bold',
    sectionTitle: 'text-2xl font-bold',
    cardTitle: 'text-xl font-bold',
    label: 'text-sm font-bold',
    body: 'text-base',
    bodySmall: 'text-sm',
    caption: 'text-xs',
    badge: 'text-xs font-black uppercase tracking-wider',
  },
  
  // Transitions
  transitions: {
    fast: 'transition-all duration-150',
    normal: 'transition-all duration-300',
    slow: 'transition-all duration-500',
    colors: 'transition-colors duration-200',
  },
  
  // Layout
  layout: {
    sidebarWidth: 'w-80',
    sidebarWidthMobile: 'w-64',
    containerPadding: 'px-6 py-8',
    cardPadding: 'p-6',
  }
} as const;

// Status colors mapping
export const STATUS_COLORS = {
  pending: {
    bg: 'bg-red-50',
    text: 'text-red-600',
    border: 'border-red-200',
  },
  analyzed: {
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    border: 'border-orange-200',
  },
  contacted: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'border-blue-200',
  },
  quoted: {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    border: 'border-purple-200',
  },
  won: {
    bg: 'bg-green-50',
    text: 'text-green-600',
    border: 'border-green-200',
  },
  lost: {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
  },
  cancelled: {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
  },
  new: {
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    border: 'border-orange-200',
  },
  read: {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
  },
  replied: {
    bg: 'bg-green-50',
    text: 'text-green-600',
    border: 'border-green-200',
  },
  archived: {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
  },
} as const;

// Urgency level colors
export const URGENCY_COLORS = {
  high: {
    bg: 'bg-red-50',
    text: 'text-red-600',
    indicator: '#EF4444',
  },
  medium: {
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    indicator: '#F97316',
  },
  low: {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    indicator: '#94A3B8',
  },
} as const;
