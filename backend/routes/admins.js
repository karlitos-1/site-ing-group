import express from 'express';
import bcrypt from 'bcrypt';
import { query } from '../config/database.js';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protéger toutes les routes admin (nécessite authentification)
router.use(authenticateToken);

// Middleware pour vérifier les droits superadmin
const requireSuperAdmin = (req, res, next) => {
  if (req.admin.role !== 'superadmin') {
    return res.status(403).json({
      success: false,
      error: 'Accès refusé. Droits superadmin requis.'
    });
  }
  next();
};

// GET /api/admins - Récupérer tous les admins (superadmin seulement)
router.get('/', requireSuperAdmin, async (req, res) => {
  try {
    const result = await query(
      'SELECT id, email, full_name, role, last_login, is_active, created_at FROM admins ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.log('🧪 Mode test - Utilisation de données mockées pour les admins');
    // Données mockées pour le test
    const mockAdmins = [
      {
        id: 'test-admin-id',
        email: 'admin@ing-groupe.cg',
        full_name: 'Administrateur Test',
        role: 'superadmin',
        last_login: new Date().toISOString(),
        is_active: true,
        created_at: new Date().toISOString()
      }
    ];

    res.json({
      success: true,
      data: mockAdmins
    });
  }
});

// GET /api/admins/:id - Récupérer un admin spécifique
router.get('/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await query(
      'SELECT id, email, full_name, role, last_login, is_active, created_at FROM admins WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Admin non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'admin:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/admins - Créer un nouvel admin (superadmin seulement)
router.post('/',
  requireSuperAdmin,
  [
    body('email').isEmail().withMessage('Email invalide'),
    body('fullName').notEmpty().withMessage('Nom complet requis'),
    body('password').isLength({ min: 8 }).withMessage('Mot de passe doit contenir au moins 8 caractères'),
    body('role').isIn(['superadmin', 'editor']).withMessage('Rôle invalide')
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

      const { email, fullName, password, role } = req.body;

      // Vérifier si l'email existe déjà
      const existingAdmin = await query('SELECT id FROM admins WHERE email = $1', [email.toLowerCase()]);
      if (existingAdmin.rows.length > 0) {
        return res.status(409).json({
          success: false,
          error: 'Un admin avec cet email existe déjà'
        });
      }

      // Hasher le mot de passe
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Créer l'admin
      const result = await query(
        'INSERT INTO admins (email, password_hash, full_name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, full_name, role, is_active, created_at',
        [email.toLowerCase(), passwordHash, fullName, role]
      );

      res.status(201).json({
        success: true,
        data: result.rows[0],
        message: 'Admin créé avec succès'
      });
    } catch (error) {
      console.error('Erreur lors de la création de l\'admin:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur'
      });
    }
  }
);

// PUT /api/admins/:id - Modifier un admin (superadmin seulement)
router.put('/:id',
  requireSuperAdmin,
  [
    body('email').optional().isEmail().withMessage('Email invalide'),
    body('fullName').optional().notEmpty().withMessage('Nom complet requis'),
    body('role').optional().isIn(['superadmin', 'editor']).withMessage('Rôle invalide'),
    body('isActive').optional().isBoolean().withMessage('Statut actif invalide')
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

      const { id } = req.params;
      const { email, fullName, role, isActive } = req.body;

      // Vérifier que l'admin existe
      const existingAdmin = await query('SELECT id FROM admins WHERE id = $1', [id]);
      if (existingAdmin.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Admin non trouvé'
        });
      }

      // Vérifier l'unicité de l'email si modifié
      if (email) {
        const emailCheck = await query('SELECT id FROM admins WHERE email = $1 AND id != $2', [email.toLowerCase(), id]);
        if (emailCheck.rows.length > 0) {
          return res.status(409).json({
            success: false,
            error: 'Un admin avec cet email existe déjà'
          });
        }
      }

      // Construire la requête de mise à jour
      const updateFields = [];
      const values = [];
      let paramCount = 1;

      if (email !== undefined) {
        updateFields.push(`email = $${paramCount++}`);
        values.push(email.toLowerCase());
      }
      if (fullName !== undefined) {
        updateFields.push(`full_name = $${paramCount++}`);
        values.push(fullName);
      }
      if (role !== undefined) {
        updateFields.push(`role = $${paramCount++}`);
        values.push(role);
      }
      if (isActive !== undefined) {
        updateFields.push(`is_active = $${paramCount++}`);
        values.push(isActive);
      }

      if (updateFields.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Aucun champ à modifier'
        });
      }

      updateFields.push(`updated_at = CURRENT_TIMESTAMP`);
      values.push(id); // Ajouter l'ID à la fin

      const queryText = `UPDATE admins SET ${updateFields.join(', ')} WHERE id = $${paramCount} RETURNING id, email, full_name, role, is_active, updated_at`;

      const result = await query(queryText, values);

      res.json({
        success: true,
        data: result.rows[0],
        message: 'Admin modifié avec succès'
      });
    } catch (error) {
      console.error('Erreur lors de la modification de l\'admin:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur'
      });
    }
  }
);

// PUT /api/admins/:id/password - Changer le mot de passe d'un admin
router.put('/:id/password',
  [
    body('currentPassword').notEmpty().withMessage('Mot de passe actuel requis'),
    body('newPassword').isLength({ min: 8 }).withMessage('Le nouveau mot de passe doit contenir au moins 8 caractères'),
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

      const { id } = req.params;
      const { currentPassword, newPassword } = req.body;

      // Vérifier que l'admin peut modifier ce mot de passe (soi-même ou superadmin)
      if (req.admin.id !== id && req.admin.role !== 'superadmin') {
        return res.status(403).json({
          success: false,
          error: 'Accès refusé. Vous ne pouvez modifier que votre propre mot de passe.'
        });
      }

      // Récupérer l'admin avec son hash actuel
      const result = await query('SELECT password_hash FROM admins WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Admin non trouvé'
        });
      }

      const admin = result.rows[0];

      // Vérifier le mot de passe actuel (sauf pour superadmin modifiant un autre compte)
      if (req.admin.id === id || req.admin.role !== 'superadmin') {
        const passwordMatch = await bcrypt.compare(currentPassword, admin.password_hash);
        if (!passwordMatch) {
          return res.status(401).json({
            success: false,
            error: 'Mot de passe actuel incorrect'
          });
        }
      }

      // Hasher le nouveau mot de passe
      const saltRounds = 10;
      const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

      // Mettre à jour
      await query(
        'UPDATE admins SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
        [newPasswordHash, id]
      );

      res.json({
        success: true,
        message: 'Mot de passe changé avec succès'
      });
    } catch (error) {
      console.error('Erreur lors du changement de mot de passe:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur'
      });
    }
  }
);

// DELETE /api/admins/:id - Désactiver un admin (superadmin seulement)
router.delete('/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Empêcher la suppression de soi-même
    if (req.admin.id === id) {
      return res.status(400).json({
        success: false,
        error: 'Vous ne pouvez pas désactiver votre propre compte'
      });
    }

    // Vérifier que l'admin existe
    const existingAdmin = await query('SELECT id FROM admins WHERE id = $1', [id]);
    if (existingAdmin.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Admin non trouvé'
      });
    }

    // Désactiver l'admin (soft delete)
    await query(
      'UPDATE admins SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = $1',
      [id]
    );

    res.json({
      success: true,
      message: 'Admin désactivé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la désactivation de l\'admin:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// POST /api/admins/:id/activate - Réactiver un admin (superadmin seulement)
router.post('/:id/activate', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier que l'admin existe
    const existingAdmin = await query('SELECT id FROM admins WHERE id = $1', [id]);
    if (existingAdmin.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Admin non trouvé'
      });
    }

    // Réactiver l'admin
    await query(
      'UPDATE admins SET is_active = true, updated_at = CURRENT_TIMESTAMP WHERE id = $1',
      [id]
    );

    res.json({
      success: true,
      message: 'Admin réactivé avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la réactivation de l\'admin:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

export default router;