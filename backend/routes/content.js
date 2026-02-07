import express from 'express';
import { query } from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// GET /api/content - Récupérer tout le contenu du site (public)
router.get('/', async (req, res) => {
  try {
    const result = await query(
      'SELECT section_key, section_name, content_value, content_type, category FROM site_content WHERE is_active = true ORDER BY category, sort_order'
    );

    // Organiser par catégorie
    const content = {};
    result.rows.forEach(item => {
      if (!content[item.category]) {
        content[item.category] = {};
      }
      content[item.category][item.section_key] = {
        name: item.section_name,
        value: item.content_value,
        type: item.content_type
      };
    });

    res.json({
      success: true,
      data: content
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du contenu:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/content/:category - Récupérer le contenu d'une catégorie (public)
router.get('/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const result = await query(
      'SELECT section_key, section_name, content_value, content_type FROM site_content WHERE category = $1 AND is_active = true ORDER BY sort_order',
      [category]
    );

    const content = {};
    result.rows.forEach(item => {
      content[item.section_key] = {
        name: item.section_name,
        value: item.content_value,
        type: item.content_type
      };
    });

    res.json({
      success: true,
      data: content
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du contenu:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/content/admin/all - Récupérer tout le contenu (admin)
router.get('/admin/all', authenticateToken, async (req, res) => {
  try {
    const { category, limit = 50, offset = 0 } = req.query;

    let sql = 'SELECT * FROM site_content WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      sql += ' AND category = $1';
      params.push(category);
    }

    sql += ' ORDER BY category, sort_order LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(parseInt(limit), parseInt(offset));

    const result = await query(sql, params);

    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du contenu admin:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// PATCH /api/content/:sectionKey - Mettre à jour un élément de contenu (admin)
router.patch('/:sectionKey', authenticateToken, async (req, res) => {
  try {
    const { sectionKey } = req.params;
    const { content_value, is_active } = req.body;

    const updates = [];
    const values = [];
    let paramIndex = 1;

    if (content_value !== undefined) {
      updates.push(`content_value = $${paramIndex}`);
      values.push(content_value);
      paramIndex++;
    }

    if (is_active !== undefined) {
      updates.push(`is_active = $${paramIndex}`);
      values.push(is_active);
      paramIndex++;
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Aucun champ à mettre à jour'
      });
    }

    values.push(sectionKey);
    const sql = `UPDATE site_content SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE section_key = $${paramIndex} RETURNING *`;

    const result = await query(sql, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Contenu non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Contenu mis à jour avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du contenu:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/settings - Récupérer les paramètres publics
router.get('/settings/public', async (req, res) => {
  try {
    const result = await query(
      'SELECT setting_key, setting_name, setting_value, setting_type FROM site_settings WHERE is_public = true'
    );

    const settings = {};
    result.rows.forEach(item => {
      settings[item.setting_key] = {
        name: item.setting_name,
        value: item.setting_value,
        type: item.setting_type
      };
    });

    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des paramètres:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/settings/admin/all - Récupérer tous les paramètres (admin)
router.get('/settings/admin/all', authenticateToken, async (req, res) => {
  try {
    const { category, limit = 50, offset = 0 } = req.query;

    let sql = 'SELECT * FROM site_settings WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      sql += ' AND category = $1';
      params.push(category);
    }

    sql += ' ORDER BY category, setting_key LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(parseInt(limit), parseInt(offset));

    const result = await query(sql, params);

    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des paramètres admin:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// PATCH /api/settings/:settingKey - Mettre à jour un paramètre (admin)
router.patch('/settings/:settingKey', authenticateToken, async (req, res) => {
  try {
    const { settingKey } = req.params;
    const { setting_value } = req.body;

    if (setting_value === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Valeur requise'
      });
    }

    const result = await query(
      'UPDATE site_settings SET setting_value = $1, updated_at = CURRENT_TIMESTAMP WHERE setting_key = $2 RETURNING *',
      [setting_value, settingKey]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Paramètre non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Paramètre mis à jour avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du paramètre:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

export default router;