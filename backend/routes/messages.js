import express from 'express';
import { query } from '../config/database.js';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth.js';
import { emailService } from '../services/emailService.js';

const router = express.Router();

// GET /api/messages - Récupérer tous les messages avec filtres (protégé)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, urgency, limit = 50, offset = 0 } = req.query;
    
    let sql = 'SELECT * FROM contact_messages WHERE 1=1';
    const params = [];
    let paramIndex = 1;
    
    if (status && status !== 'all') {
      sql += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }
    
    if (urgency) {
      sql += ` AND urgency_level = $${paramIndex}`;
      params.push(urgency);
      paramIndex++;
    }
    
    sql += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(parseInt(limit), parseInt(offset));
    
    const result = await query(sql, params);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur lors de la récupération des messages'
    });
  }
});

// GET /api/messages/:id - Récupérer un message spécifique (protégé)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT * FROM contact_messages WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Message non trouvé'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du message:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/messages - Créer un nouveau message
router.post('/',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Le nom est requis'),
    body('email').isEmail().withMessage('Email invalide'),
    body('message').trim().isLength({ min: 10 }).withMessage('Le message doit contenir au moins 10 caractères'),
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
        name,
        email,
        phone,
        subject,
        message
      } = req.body;
      
      const result = await query(
        `INSERT INTO contact_messages 
         (name, email, phone, subject, message, status)
         VALUES ($1, $2, $3, $4, $5, 'new')
         RETURNING *`,
        [name, email, phone || null, subject || null, message]
      );
      
      res.status(201).json({
        success: true,
        data: result.rows[0],
        message: 'Message envoyé avec succès'
      });
    } catch (error) {
      console.error('Erreur lors de la création du message:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur lors de l\'envoi du message'
      });
    }
  }
);

// PATCH /api/messages/:id - Mettre à jour un message (protégé)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const fields = [];
    const values = [];
    let paramIndex = 1;
    
    const allowedFields = ['status', 'urgency_level', 'detected_category', 'ai_summary', 'admin_notes'];
    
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
    const sql = `UPDATE contact_messages SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramIndex} RETURNING *`;
    
    const result = await query(sql, values);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Message non trouvé'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0],
      message: 'Message mis à jour avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du message:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/messages/:id/reply - Répondre à un message (protégé)
router.post('/:id/reply', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { replyText } = req.body;

    if (!replyText || !replyText.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Le texte de la réponse est requis'
      });
    }

    // Récupérer le message original
    const messageResult = await query(
      'SELECT * FROM contact_messages WHERE id = $1',
      [id]
    );

    if (messageResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Message non trouvé'
      });
    }

    const message = messageResult.rows[0];

    // Envoyer l'email de réponse
    const emailResult = await emailService.sendMessageReply(message, replyText.trim());

    if (!emailResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Erreur lors de l\'envoi de l\'email'
      });
    }

    res.json({
      success: true,
      message: 'Réponse envoyée avec succès',
      messageId: emailResult.messageId
    });
  } catch (error) {
    console.error('Erreur lors de l\'envoi de la réponse:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// DELETE /api/messages/:id - Supprimer un message (protégé)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'DELETE FROM contact_messages WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Message non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Message supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du message:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

export default router;

