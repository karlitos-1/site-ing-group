import express from 'express';
import { query } from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protéger toutes les routes du dashboard
router.use(authenticateToken);

// GET /api/dashboard/stats - Statistiques du dashboard
router.get('/stats', async (req, res) => {
  try {
    const result = await query('SELECT * FROM dashboard_stats');

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des stats:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/dashboard/recent-quotes - Devis récents
router.get('/recent-quotes', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const result = await query(
      'SELECT * FROM recent_quotes_view LIMIT $1',
      [parseInt(limit)]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des devis récents:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// GET /api/dashboard/recent-messages - Messages récents
router.get('/recent-messages', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const result = await query(
      'SELECT * FROM recent_messages_view LIMIT $1',
      [parseInt(limit)]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des messages récents:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

export default router;

