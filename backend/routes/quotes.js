import express from 'express';
import { query } from '../config/database.js';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth.js';
import { emailService } from '../services/emailService.js';

const router = express.Router();

// GET /api/quotes - Récupérer tous les devis avec filtres (protégé)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    let sql = `
      SELECT
        qr.*,
        a.full_name as assigned_admin_name
      FROM quote_requests qr
      LEFT JOIN admins a ON qr.admin_assigned_to = a.id
    `;

    const params = [];

    if (status && status !== 'all') {
      sql += ` WHERE qr.status = $1`;
      params.push(status);
    }

    sql += ` ORDER BY qr.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(parseInt(limit), parseInt(offset));

    const result = await query(sql, params);

    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des devis:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur lors de la récupération des devis'
    });
  }
});

// GET /api/quotes/:id - Récupérer un devis spécifique (protégé)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      `SELECT 
        qr.*,
        a.full_name as assigned_admin_name
       FROM quote_requests qr
       LEFT JOIN admins a ON qr.admin_assigned_to = a.id
       WHERE qr.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Devis non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du devis:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/quotes - Créer une nouvelle demande de devis
router.post('/',
  [
    body('full_name').trim().isLength({ min: 2 }).withMessage('Le nom est requis'),
    body('email').isEmail().withMessage('Email invalide'),
    body('description').trim().isLength({ min: 10 }).withMessage('La description doit contenir au moins 10 caractères'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        console.log('Validation errors:', errors.array());
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const {
        full_name,
        company,
        email,
        phone,
        service_type,
        budget_range,
        timeline,
        description
      } = req.body;

      const result = await query(
        `INSERT INTO quote_requests
         (full_name, company, email, phone, service_type, budget_range, timeline, description, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending')
         RETURNING *`,
        [full_name, company || null, email, phone || null, service_type || null, budget_range || null, timeline || null, description]
      );

      const newQuote = result.rows[0];

      // Envoyer l'email d'accusé de réception (en arrière-plan)
      try {
        await emailService.sendQuoteAcknowledgment(newQuote);
        console.log('📧 Email d\'accusé de réception envoyé pour le devis:', newQuote.id);
      } catch (emailError) {
        console.error('⚠️ Erreur envoi email accusé de réception:', emailError);
        // Ne pas bloquer la réponse si l'email échoue
      }

      res.status(201).json({
        success: true,
        data: newQuote,
        message: 'Demande de devis créée avec succès'
      });
    } catch (error) {
      console.error('Erreur lors de la création du devis:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur lors de la création du devis'
      });
    }
  }
);

// PATCH /api/quotes/:id - Mettre à jour un devis (protégé)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Construire dynamiquement la requête UPDATE
    const fields = [];
    const values = [];
    let paramIndex = 1;

    const allowedFields = ['status', 'admin_assigned_to', 'admin_notes', 'quote_amount', 'ai_complexity_score', 'ai_technical_diagnosis', 'ai_focus_points'];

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
    const sql = `UPDATE quote_requests SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramIndex} RETURNING *`;

    const result = await query(sql, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Devis non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Devis mis à jour avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du devis:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/quotes/:id/follow-up - Envoyer un email de suivi (protégé)
router.post('/:id/follow-up', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { customMessage } = req.body;

    // Récupérer le devis
    const result = await query(
      `SELECT qr.*,
              a.full_name as assigned_admin_name
       FROM quote_requests qr
       LEFT JOIN admins a ON qr.admin_assigned_to = a.id
       WHERE qr.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Devis non trouvé'
      });
    }

    const quote = result.rows[0];

    // Envoyer l'email de suivi
    const emailResult = await emailService.sendQuoteFollowUp(quote, customMessage);

    if (!emailResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Erreur lors de l\'envoi de l\'email de suivi'
      });
    }

    res.json({
      success: true,
      message: 'Email de suivi envoyé avec succès',
      messageId: emailResult.messageId
    });
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email de suivi:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// DELETE /api/quotes/:id - Supprimer un devis (protégé)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'DELETE FROM quote_requests WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Devis non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Devis supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du devis:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

export default router;

