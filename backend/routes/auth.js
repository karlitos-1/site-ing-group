import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// POST /api/auth/login - Connexion admin
router.post('/login',
  [
    body('email').isEmail().withMessage('Email invalide'),
    body('password').notEmpty().withMessage('Mot de passe requis'),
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

      const { email, password } = req.body;

      // Mode test : admin par défaut si base de données non disponible
      let admin = null;

      try {
        // Essayer de récupérer depuis la base de données
        const result = await query(
          'SELECT * FROM admins WHERE email = $1 AND is_active = true',
          [email.toLowerCase()]
        );

        if (result.rows.length > 0) {
          admin = result.rows[0];
        }
      } catch (dbError) {
        console.log('🧪 Mode test activé - Base de données non disponible');
        // Mode test : admin par défaut
        if (email === 'admin@ing-groupe.cg' && password === 'Admin123!') {
          admin = {
            id: 'test-admin-id',
            email: 'admin@ing-groupe.cg',
            full_name: 'Administrateur Test',
            role: 'superadmin',
            password_hash: await bcrypt.hash('Admin123!', 10)
          };
        }
      }

      if (!admin) {
        return res.status(401).json({
          success: false,
          error: 'Email ou mot de passe incorrect'
        });
      }

      // Vérifier le mot de passe (sauf en mode test)
      if (admin.id !== 'test-admin-id') {
        const passwordMatch = await bcrypt.compare(password, admin.password_hash);
        if (!passwordMatch) {
          return res.status(401).json({
            success: false,
            error: 'Email ou mot de passe incorrect'
          });
        }
      }

      // Mettre à jour le dernier login (si base de données disponible)
      if (admin.id !== 'test-admin-id') {
        try {
          await query(
            'UPDATE admins SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
            [admin.id]
          );
        } catch (updateError) {
          console.log('⚠️ Impossible de mettre à jour last_login (base de données non disponible)');
        }
      }

      // Générer le JWT
      const token = jwt.sign(
        {
          adminId: admin.id,
          email: admin.email,
          role: admin.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      // Retourner les infos (sans le hash du mot de passe)
      res.json({
        success: true,
        data: {
          token,
          admin: {
            id: admin.id,
            email: admin.email,
            fullName: admin.full_name,
            role: admin.role
          }
        },
        message: admin.id === 'test-admin-id' ? 'Connexion réussie (mode test)' : 'Connexion réussie'
      });
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      res.status(500).json({
        success: false,
        error: 'Erreur serveur lors de la connexion'
      });
    }
  }
);

// GET /api/auth/verify - Vérifier le token
router.get('/verify', authenticateToken, async (req, res) => {
  res.json({
    success: true,
    data: {
      admin: {
        id: req.admin.id,
        email: req.admin.email,
        fullName: req.admin.full_name,
        role: req.admin.role
      }
    }
  });
});

// POST /api/auth/logout - Déconnexion (optionnel côté serveur)
router.post('/logout', authenticateToken, async (req, res) => {
  // Ici on pourrait ajouter le token à une blacklist si nécessaire
  res.json({
    success: true,
    message: 'Déconnexion réussie'
  });
});

// POST /api/auth/change-password - Changer le mot de passe
router.post('/change-password',
  authenticateToken,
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

      const { currentPassword, newPassword } = req.body;

      // Récupérer l'admin avec son hash
      const result = await query(
        'SELECT password_hash FROM admins WHERE id = $1',
        [req.admin.id]
      );

      const admin = result.rows[0];

      // Vérifier le mot de passe actuel
      const passwordMatch = await bcrypt.compare(currentPassword, admin.password_hash);

      if (!passwordMatch) {
        return res.status(401).json({
          success: false,
          error: 'Mot de passe actuel incorrect'
        });
      }

      // Hasher le nouveau mot de passe
      const saltRounds = 10;
      const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

      // Mettre à jour
      await query(
        'UPDATE admins SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
        [newPasswordHash, req.admin.id]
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

export default router;