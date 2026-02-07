import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'ing_groupe_congo',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
});

async function addTestimonialsTable() {
  try {
    console.log('🔄 Ajout de la table testimonials...');

    // Créer la table testimonials
    await pool.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        client_name VARCHAR(150) NOT NULL,
        client_company VARCHAR(150),
        client_position VARCHAR(100),
        content TEXT NOT NULL,
        rating INTEGER CHECK (rating >= 1 AND rating <= 5),
        project_type VARCHAR(50),
        is_featured BOOLEAN DEFAULT false,
        is_approved BOOLEAN DEFAULT false,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Créer les index
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(is_featured);
      CREATE INDEX IF NOT EXISTS idx_testimonials_approved ON testimonials(is_approved);
      CREATE INDEX IF NOT EXISTS idx_testimonials_active ON testimonials(is_active);
    `);

    // Créer le trigger pour updated_at
    await pool.query(`
      CREATE OR REPLACE FUNCTION update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
          NEW.updated_at = CURRENT_TIMESTAMP;
          RETURN NEW;
      END;
      $$ language 'plpgsql';
    `);

    await pool.query(`
      DROP TRIGGER IF EXISTS update_testimonials_updated_at ON testimonials;
      CREATE TRIGGER update_testimonials_updated_at
        BEFORE UPDATE ON testimonials
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    `);

    // Insérer des données de test
    await pool.query(`
      INSERT INTO testimonials (client_name, client_company, client_position, content, rating, project_type, is_featured, is_approved) VALUES
      ('Marie Dubois', 'SNPC', 'Directrice IT', 'ING-GROUPE a transformé notre infrastructure IT avec une expertise remarquable. Leur équipe a su comprendre nos besoins complexes et livrer une solution sur mesure qui a considérablement amélioré notre productivité.', 5, 'IT', true, true),
      ('Jean-Pierre Mbou', 'Ministère des Finances', 'Chef de Projet', 'Collaboration exceptionnelle sur notre projet de datacenter. ING-GROUPE a fait preuve d''un professionnalisme sans faille et d''une capacité d''adaptation remarquable face aux défis techniques rencontrés.', 5, 'BTP', true, true),
      ('Sophie Nkounkou', 'Société Générale Congo', 'CTO', 'Service de consulting exceptionnel. Leur analyse stratégique nous a permis d''optimiser nos processus métier et d''améliorer significativement notre efficacité opérationnelle.', 4, 'Conseil', true, true)
      ON CONFLICT DO NOTHING;
    `);

    console.log('✅ Table testimonials créée avec succès !');

    // Vérifier que la table existe
    const result = await pool.query(`
      SELECT COUNT(*) as count FROM testimonials
    `);

    console.log(`📊 ${result.rows[0].count} témoignages dans la base`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de l\'ajout de la table testimonials:', error);
    process.exit(1);
  }
}

addTestimonialsTable();