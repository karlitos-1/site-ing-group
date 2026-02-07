import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';

export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Token d\'authentification manquant'
      });
    }

    // Vérifier le token JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let admin = null;

    // Mode test : admin de test
    if (decoded.adminId === 'test-admin-id') {
      admin = {
        id: 'test-admin-id',
        email: 'admin@ing-groupe.cg',
        full_name: 'Administrateur Test',
        role: 'superadmin',
        is_active: true
      };
    } else {
      // Récupérer les informations de l'admin depuis la base de données
      try {
        const result = await query(
          'SELECT id, email, full_name, role, is_active FROM admins WHERE id = $1 AND is_active = true',
          [decoded.adminId]
        );

        if (result.rows.length === 0) {
          return res.status(401).json({
            success: false,
            error: 'Admin non trouvé ou inactif'
          });
        }

        admin = result.rows[0];
      } catch (dbError) {
        console.log('🧪 Mode test - Base de données non disponible pour la vérification du token');
        return res.status(401).json({
          success: false,
          error: 'Service d\'authentification temporairement indisponible'
        });
      }
    }

    // Attacher l'admin à la requête
    req.admin = admin;

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Token invalide'
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expiré'
      });
    }

    console.error('Erreur d\'authentification:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur lors de l\'authentification'
    });
  }
};