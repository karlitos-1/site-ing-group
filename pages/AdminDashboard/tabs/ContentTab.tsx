import React, { useState, useEffect } from 'react';
import { apiService } from '../../../services/apiService';
import { THEME } from '../../../constants/theme';

interface SiteContent {
  id: string;
  content_key: string;
  category: string;
  title?: string;
  content?: string;
  is_active: boolean;
  sort_order: number;
}

interface SiteSetting {
  id: string;
  setting_key: string;
  category: string;
  setting_value: string;
  setting_type: 'text' | 'number' | 'boolean';
}

const ContentTab: React.FC = () => {
  const [siteContent, setSiteContent] = useState<SiteContent[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSetting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSiteContent();
    loadSiteSettings();
  }, []);

  const loadSiteContent = async () => {
    const response = await apiService.getAdminContent({ limit: 50 });
    if (response.success && response.data) {
      setSiteContent(response.data);
    }
    setLoading(false);
  };

  const loadSiteSettings = async () => {
    const response = await apiService.getAdminSettings({ limit: 50 });
    if (response.success && response.data) {
      setSiteSettings(response.data);
    }
  };

  const handleUpdateContent = async (contentKey: string, updates: any) => {
    const response = await apiService.updateSiteContent(contentKey, updates);
    if (response.success) {
      loadSiteContent();
    }
  };

  const handleUpdateSetting = async (settingKey: string, value: string) => {
    const response = await apiService.updateSiteSetting(settingKey, value);
    if (response.success) {
      loadSiteSettings();
    }
  };

  return (
    <div className={THEME.spacing.card}>
      {/* Header */}
      <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`${THEME.typography.sectionTitle} text-slate-900 mb-2`}>Contenu & Site</h2>
            <p className="text-slate-500 text-sm">
              {siteContent.length} éléments de contenu • {siteSettings.length} paramètres
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div
            className="animate-spin rounded-full h-12 w-12 border-b-2"
            style={{ borderColor: THEME.colors.primary }}
            aria-label="Chargement..."
          />
        </div>
      ) : (
        <>
          {/* Contenu du Site */}
          <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
            <h3 className={`${THEME.typography.cardTitle} mb-6`}>Contenu du Site</h3>
            <div className={THEME.spacing.card}>
              {siteContent.map((content) => (
                <div key={content.id} className={`border border-slate-200 ${THEME.borderRadius.button} p-6`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-slate-900">{content.content_key}</h4>
                      <p className="text-sm text-slate-500">Catégorie: {content.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-black uppercase px-3 py-1 ${THEME.borderRadius.badge} ${
                          content.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {content.is_active ? 'Actif' : 'Inactif'}
                      </span>
                      <span className="text-xs text-slate-400">Ordre: {content.sort_order}</span>
                    </div>
                  </div>

                  <div className={THEME.spacing.cardSmall}>
                    <div>
                      <label htmlFor={`title-${content.id}`} className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                        Titre
                      </label>
                      <input
                        id={`title-${content.id}`}
                        type="text"
                        defaultValue={content.title || ''}
                        onBlur={(e) => {
                          if (e.target.value !== content.title) {
                            handleUpdateContent(content.content_key, { content_value: e.target.value });
                          }
                        }}
                        className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                        placeholder="Titre du contenu..."
                      />
                    </div>

                    <div>
                      <label htmlFor={`content-${content.id}`} className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                        Contenu
                      </label>
                      <textarea
                        id={`content-${content.id}`}
                        defaultValue={content.content || ''}
                        onBlur={(e) => {
                          if (e.target.value !== content.content) {
                            handleUpdateContent(content.content_key, { content_value: e.target.value });
                          }
                        }}
                        className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500 resize-none`}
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
                            handleUpdateContent(content.content_key, { is_active: e.target.checked });
                          }}
                          className="rounded"
                        />
                        <span className={`${THEME.typography.label} text-slate-700`}>Actif</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Paramètres du Site */}
          <div className={`bg-white ${THEME.borderRadius.card} ${THEME.shadows.card} border border-slate-200 p-6`}>
            <h3 className={`${THEME.typography.cardTitle} mb-6`}>Paramètres du Site</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteSettings.map((setting) => (
                <div key={setting.id} className={`border border-slate-200 ${THEME.borderRadius.button} p-6`}>
                  <div className="mb-4">
                    <h4 className="font-bold text-slate-900">{setting.setting_key}</h4>
                    <p className="text-sm text-slate-500">Catégorie: {setting.category}</p>
                  </div>

                  <div className={THEME.spacing.cardSmall}>
                    {setting.setting_type === 'boolean' ? (
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={setting.setting_value === 'true'}
                          onChange={(e) => {
                            handleUpdateSetting(setting.setting_key, e.target.checked ? 'true' : 'false');
                          }}
                          className="rounded"
                        />
                        <span className={`${THEME.typography.label} text-slate-700`}>Activé</span>
                      </label>
                    ) : (
                      <div>
                        <label htmlFor={`setting-${setting.id}`} className={`block ${THEME.typography.label} text-slate-700 mb-2`}>
                          Valeur
                        </label>
                        <input
                          id={`setting-${setting.id}`}
                          type={setting.setting_type === 'number' ? 'number' : 'text'}
                          defaultValue={setting.setting_value || ''}
                          onBlur={(e) => {
                            if (e.target.value !== setting.setting_value) {
                              handleUpdateSetting(setting.setting_key, e.target.value);
                            }
                          }}
                          className={`w-full px-4 py-3 border border-slate-200 ${THEME.borderRadius.input} focus:outline-none focus:border-orange-500`}
                          placeholder="Valeur..."
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ContentTab;
