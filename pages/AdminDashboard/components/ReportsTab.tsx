import React, { useState, useEffect } from 'react';
import {
  Download,
  FileText,
  BarChart3,
  TrendingUp,
  Calendar,
  Filter,
  Eye,
} from 'lucide-react';
import { THEME } from '../../../constants/theme';

interface Report {
  id: string;
  title: string;
  description: string;
  type: 'monthly' | 'quarterly' | 'annual' | 'custom';
  category: 'quotes' | 'projects' | 'messages' | 'financial' | 'performance';
  format: 'pdf' | 'excel' | 'csv';
  generatedDate: string;
  size: string;
  icon: React.ReactNode;
}

const ReportsTab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('month');

  // Données mockées des rapports disponibles
  const mockReports: Report[] = [
    {
      id: '1',
      title: 'Rapport Mensuel - Janvier 2026',
      description: 'Performance commerciale globale, KPIs et statistiques du mois',
      type: 'monthly',
      category: 'performance',
      format: 'pdf',
      generatedDate: '2026-02-01',
      size: '2.4 MB',
      icon: <FileText size={24} />,
    },
    {
      id: '2',
      title: 'Analytics Devis Q1 2026',
      description: 'Taux de conversion, pipeline et analyse des demandes de devis',
      type: 'quarterly',
      category: 'quotes',
      format: 'excel',
      generatedDate: '2026-01-31',
      size: '1.8 MB',
      icon: <BarChart3 size={24} />,
    },
    {
      id: '3',
      title: 'Rapport Projets - Janvier 2026',
      description: 'État d\'avancement, budgets dépensés et prévisions',
      type: 'monthly',
      category: 'projects',
      format: 'pdf',
      generatedDate: '2026-01-28',
      size: '3.1 MB',
      icon: <TrendingUp size={24} />,
    },
    {
      id: '4',
      title: 'Export Messages Clients',
      description: 'Historique complet des messages et temps de réponse moyen',
      type: 'custom',
      category: 'messages',
      format: 'csv',
      generatedDate: '2026-02-04',
      size: '856 KB',
      icon: <FileText size={24} />,
    },
    {
      id: '5',
      title: 'Rapport Financier Annuel 2025',
      description: 'Bilan financier, revenus et dépenses de l\'année écoulée',
      type: 'annual',
      category: 'financial',
      format: 'pdf',
      generatedDate: '2025-12-31',
      size: '5.2 MB',
      icon: <BarChart3 size={24} />,
    },
  ];

  const [reports, setReports] = useState<Report[]>(mockReports);

  const categories = [
    { id: 'all', label: 'Tous les rapports' },
    { id: 'performance', label: 'Performance' },
    { id: 'quotes', label: 'Devis' },
    { id: 'projects', label: 'Projets' },
    { id: 'messages', label: 'Messages' },
    { id: 'financial', label: 'Financier' },
  ];

  const periods = [
    { id: 'week', label: 'Cette semaine' },
    { id: 'month', label: 'Ce mois' },
    { id: 'quarter', label: 'Ce trimestre' },
    { id: 'year', label: 'Cette année' },
  ];

  const filteredReports = reports.filter(
    (report) => selectedCategory === 'all' || report.category === selectedCategory
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      performance: { bg: 'bg-purple-50', text: 'text-purple-600' },
      quotes: { bg: 'bg-blue-50', text: 'text-blue-600' },
      projects: { bg: 'bg-orange-50', text: 'text-orange-600' },
      messages: { bg: 'bg-green-50', text: 'text-green-600' },
      financial: { bg: 'bg-red-50', text: 'text-red-600' },
    };
    return colors[category] || { bg: 'bg-gray-50', text: 'text-gray-600' };
  };

  const getFormatIcon = (format: string) => {
    return format.toUpperCase();
  };

  const handleDownload = (report: Report) => {
    // Simuler le téléchargement
    alert(`Téléchargement du rapport: ${report.title}\nFormat: ${report.format.toUpperCase()}\nTaille: ${report.size}`);
    // En production, appeler l'API de téléchargement
  };

  const handlePreview = (report: Report) => {
    alert(`Aperçu du rapport: ${report.title}`);
    // En production, ouvrir modal avec preview
  };

  return (
    <div className={THEME.spacing.section}>
      {/* Header */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className={`${THEME.typography.sectionTitle} text-slate-900 mb-2`}>
              Rapports & Analytics
            </h2>
            <p className="text-slate-600 text-sm">
              {filteredReports.length} rapport{filteredReports.length > 1 ? 's' : ''} disponible{filteredReports.length > 1 ? 's' : ''}
            </p>
          </div>

          <button
            className={`
              flex items-center gap-2 px-6 py-3
              ${THEME.borderRadius.button} font-bold text-white
              ${THEME.shadows.button} ${THEME.transitions.normal}
              hover:${THEME.shadows.elevated} hover:scale-105
              focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
            `}
            style={{ backgroundColor: THEME.colors.primary }}
          >
            <Download size={18} aria-hidden="true" />
            Générer Nouveau Rapport
          </button>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          {/* Category filter */}
          <div className="flex-1">
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Catégorie
            </label>
            <div className={`flex flex-wrap gap-2`}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    px-4 py-2 ${THEME.borderRadius.badge}
                    text-xs font-bold ${THEME.transitions.colors}
                    ${selectedCategory === cat.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }
                  `}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Period filter */}
          <div className="sm:w-48">
            <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="period-select">
              Période
            </label>
            <select
              id="period-select"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className={`
                w-full px-4 py-2.5 border border-slate-200
                ${THEME.borderRadius.input} bg-white
                text-slate-900 font-medium
                focus:outline-none focus:ring-2 focus:ring-orange-500
              `}
            >
              {periods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReports.map((report) => {
          const categoryColor = getCategoryColor(report.category);

          return (
            <div
              key={report.id}
              className={`
                group bg-white ${THEME.borderRadius.card}
                border border-slate-200 p-6
                ${THEME.shadows.card} hover:${THEME.shadows.cardHover}
                ${THEME.transitions.normal} hover:-translate-y-1
              `}
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Icon */}
                <div
                  className={`
                    p-3.5 ${THEME.borderRadius.button}
                    ${categoryColor.bg}
                    group-hover:scale-110 ${THEME.transitions.normal}
                  `}
                  aria-hidden="true"
                >
                  {React.cloneElement(report.icon as React.ReactElement, {
                    className: categoryColor.text,
                  })}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-slate-900 leading-tight">
                      {report.title}
                    </h3>
                    <span
                      className={`
                        px-2 py-1 ${THEME.borderRadius.small}
                        text-[10px] font-black uppercase
                        bg-slate-100 text-slate-700
                      `}
                    >
                      {getFormatIcon(report.format)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {report.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} aria-hidden="true" />
                      {formatDate(report.generatedDate)}
                    </span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t border-slate-100">
                <button
                  onClick={() => handlePreview(report)}
                  className={`
                    flex-1 flex items-center justify-center gap-2
                    px-4 py-2.5 ${THEME.borderRadius.badge}
                    border border-slate-200 bg-white
                    text-sm font-bold text-slate-700
                    hover:bg-slate-50 ${THEME.transitions.colors}
                    focus:outline-none focus:ring-2 focus:ring-slate-300
                  `}
                >
                  <Eye size={16} aria-hidden="true" />
                  Aperçu
                </button>
                <button
                  onClick={() => handleDownload(report)}
                  className={`
                    flex-1 flex items-center justify-center gap-2
                    px-4 py-2.5 ${THEME.borderRadius.badge}
                    font-bold text-white ${THEME.shadows.button}
                    hover:${THEME.shadows.elevated}
                    ${THEME.transitions.normal}
                    focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
                  `}
                  style={{ backgroundColor: THEME.colors.primary }}
                >
                  <Download size={16} aria-hidden="true" />
                  Télécharger
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state si pas de rapports */}
      {filteredReports.length === 0 && (
        <div className={`bg-white ${THEME.borderRadius.card} border-2 border-dashed border-slate-300 p-12 text-center`}>
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 size={40} className="text-slate-400" aria-hidden="true" />
          </div>
          <h3 className={`${THEME.typography.cardTitle} text-slate-900 mb-2`}>
            Aucun rapport disponible
          </h3>
          <p className="text-slate-600 text-sm">
            Aucun rapport ne correspond à vos critères de filtrage.
          </p>
        </div>
      )}
    </div>
  );
};

export default ReportsTab;
