import bcrypt from 'bcrypt';
import { query } from '../config/database.js';
import dotenv from 'dotenv';

dotenv.config();

// Script pour créer un administrateur
async function createAdmin() {
  try {
    const email = process.argv[2] || process.env.DEFAULT_ADMIN_EMAIL || 'admin@ing-groupe.cg';
    const password = process.argv[3] || process.env.DEFAULT_ADMIN_PASSWORD || 'Admin123!';
    const fullName = process.argv[4] || 'Administrateur Principal';
    const role = process.argv[5] || 'superadmin';

    console.log(`\n🔐 Création de l'administrateur...`);
    console.log(`📧 Email: ${email}`);
    console.log(`👤 Nom: ${fullName}`);
    console.log(`🎭 Rôle: ${role}`);

    // Hasher le mot de passe
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Insérer ou mettre à jour l'admin
    const result = await query(
      `INSERT INTO admins (email, password_hash, full_name, role, is_active)
       VALUES ($1, $2, $3, $4, true)
       ON CONFLICT (email) 
       DO UPDATE SET 
         password_hash = $2,
         full_name = $3,
         role = $4,
         is_active = true,
         updated_at = CURRENT_TIMESTAMP
       RETURNING id, email, full_name, role`,
      [email.toLowerCase(), passwordHash, fullName, role]
    );

    const admin = result.rows[0];

    console.log('\n✅ Administrateur créé/mis à jour avec succès!');
    console.log('\n📋 Informations de connexion:');
    console.log(`   Email: ${email}`);
    console.log(`   Mot de passe: ${password}`);
    console.log(`   ID: ${admin.id}`);
    console.log('\n⚠️  IMPORTANT: Changez ce mot de passe après la première connexion!\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Erreur lors de la création de l\'administrateur:', error);
    process.exit(1);
  }
}

createAdmin();