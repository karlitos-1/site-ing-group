import express from 'express';
import { query } from '../config/database.js';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// GET /api/testimonials - Récupérer tous les témoignages (public - seulement approuvés)
router.get('/', async (req, res) => {
  try {
    const { featured, limit = 10 } = req.query;

    let sql = 'SELECT id, client_name, client_company, client_position, content, rating, project_type, is_featured, created_at FROM testimonials WHERE is_active = true AND is_approved = true';
    const params = [];

    if (featured === 'true') {
      sql += ' AND is_featured = true';
    }

    sql += ' ORDER BY is_featured DESC, created_at DESC LIMIT $1';
    params.push(parseInt(limit));

    const result = await query(sql, params);

    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des témoignages:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/testimonials/:id - Récupérer un témoignage spécifique (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT id, client_name, client_company, client_position, content, rating, project_type, is_featured, created_at FROM testimonials WHERE id = $1 AND is_active = true AND is_approved = true',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Témoignage non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du témoignage:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/testimonials - Créer un nouveau témoignage (public)
router.post('/',
  [
    body('client_name').trim().isLength({ min: 2 }).withMessage('Le nom est requis'),
    body('content').trim().isLength({ min: 10 }).withMessage('Le témoignage doit contenir au moins 10 caractères'),
    body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('La note doit être entre 1 et 5'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const {
        client_name,
        client_company,
        client_position,
        content,
        rating,
        project_type
      } = req.body;

      const result = await query(
        `INSERT INTO testimonials
         (client_name, client_company, client_position, content, rating, project_type, is_approved, is_active)
         VALUES ($1, $2, $3, $4, $5, $6, false, true)
         RETURNING id, client_name, client_company, client_position, content, rating, project_type, is_featured, is_approved, created_at`,
        [client_name, client_company || null, client_position || null, content, rating || null, project_type || null]
      );

      res.status(201).json({
        success: true,
        data: result.rows[0],
        message: 'Témoignage soumis avec succès. Il sera visible après validation par notre équipe.'
      });
    } catch (error) {
      console.error('Erreur lors de la création du témoignage:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur lors de la soumission du témoignage'
      });
    }
  }
);

// GET /api/testimonials/admin/all - Récupérer tous les témoignages (admin)
router.get('/admin/all', authenticateToken, async (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    let sql = 'SELECT * FROM testimonials WHERE 1=1';
    const params = [];

    if (status === 'pending') {
      sql += ' AND is_approved = false';
    } else if (status === 'approved') {
      sql += ' AND is_approved = true';
    }

    sql += ' ORDER BY created_at DESC LIMIT $1 OFFSET $2';
    params.push(parseInt(limit), parseInt(offset));

    const result = await query(sql, params);

    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des témoignages admin:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// PATCH /api/testimonials/:id - Mettre à jour un témoignage (admin)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const fields = [];
    const values = [];
    let paramIndex = 1;

    const allowedFields = ['client_name', 'client_company', 'client_position', 'content', 'rating', 'project_type', 'is_featured', 'is_approved', 'is_active'];

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }

    if (fields.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Aucun champ valide à mettre à jour'
      });
    }

    values.push(id);
    const sql = `UPDATE testimonials SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramIndex} RETURNING *`;

    const result = await query(sql, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Témoignage non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Témoignage mis à jour avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du témoignage:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// DELETE /api/testimonials/:id - Supprimer un témoignage (admin)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'DELETE FROM testimonials WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Témoignage non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Témoignage supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du témoignage:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

export default router;