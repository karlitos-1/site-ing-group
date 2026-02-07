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

async function addContentTables() {
  try {
    console.log('🔄 Ajout des tables de gestion du contenu...');

    // Créer la table site_content
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_content (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        section_key VARCHAR(100) UNIQUE NOT NULL,
        section_name VARCHAR(200) NOT NULL,
        content_type VARCHAR(50) DEFAULT 'text',
        content_value TEXT,
        is_active BOOLEAN DEFAULT true,
        category VARCHAR(50) DEFAULT 'general',
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Créer la table site_settings
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        setting_key VARCHAR(100) UNIQUE NOT NULL,
        setting_name VARCHAR(200) NOT NULL,
        setting_value TEXT,
        setting_type VARCHAR(50) DEFAULT 'text',
        category VARCHAR(50) DEFAULT 'general',
        is_public BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Créer les index
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_site_content_section ON site_content(section_key);
      CREATE INDEX IF NOT EXISTS idx_site_content_category ON site_content(category);
      CREATE INDEX IF NOT EXISTS idx_site_content_active ON site_content(is_active);
      CREATE INDEX IF NOT EXISTS idx_site_settings_key ON site_settings(setting_key);
      CREATE INDEX IF NOT EXISTS idx_site_settings_category ON site_settings(category);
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
      DROP TRIGGER IF EXISTS update_site_content_updated_at ON site_content;
      CREATE TRIGGER update_site_content_updated_at
        BEFORE UPDATE ON site_content
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

      DROP TRIGGER IF EXISTS update_site_settings_updated_at ON site_settings;
      CREATE TRIGGER update_site_settings_updated_at
        BEFORE UPDATE ON site_settings
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    `);

    // Insérer le contenu par défaut
    await pool.query(`
      INSERT INTO site_content (section_key, section_name, content_type, content_value, category, sort_order) VALUES
      ('hero_title', 'Titre principal Hero', 'text', 'Ingénierie & IT d''Excellence', 'homepage', 1),
      ('hero_subtitle', 'Sous-titre Hero', 'text', 'Solutions technologiques de rang mondial pour l''Afrique centrale', 'homepage', 2),
      ('hero_description', 'Description Hero', 'html', '<p>ING-GROUPE conçoit et déploie des infrastructures critiques et des solutions IT de pointe. Notre expertise couvre le génie civil, les technologies de l''information et le conseil stratégique.</p>', 'homepage', 3),
      ('about_title', 'Titre section À propos', 'text', 'Notre Histoire', 'about', 1),
      ('about_description', 'Description À propos', 'html', '<p>Depuis 2012, ING-GROUPE s''impose comme leader dans l''ingénierie et les technologies en Afrique centrale. Notre approche intégrée combine expertise technique et vision stratégique pour délivrer des projets d''exception.</p>', 'about', 2),
      ('services_title', 'Titre section Services', 'text', 'Nos Domaines d''Excellence', 'homepage', 4),
      ('services_subtitle', 'Sous-titre Services', 'text', 'Expertise multi-sectorielle au service de votre réussite', 'homepage', 5),
      ('process_title', 'Titre section Processus', 'text', 'Notre Méthode', 'homepage', 6),
      ('process_subtitle', 'Sous-titre Processus', 'text', 'Excellence maîtrisée', 'homepage', 7),
      ('testimonials_title', 'Titre section Témoignages', 'text', 'Ils nous font confiance', 'homepage', 8),
      ('testimonials_subtitle', 'Sous-titre Témoignages', 'text', 'Découvrez ce que nos clients disent de notre expertise', 'homepage', 9),
      ('cta_title', 'Titre Call-to-Action', 'text', 'Prêt pour la prochaine étape ?', 'homepage', 10),
      ('cta_description', 'Description CTA', 'html', '<p>Notre direction technique analyse chaque nouveau projet sous 48h. Profitez d''un premier diagnostic gratuit par nos experts.</p>', 'homepage', 11)
      ON CONFLICT (section_key) DO NOTHING;
    `);

    // Insérer les paramètres par défaut
    await pool.query(`
      INSERT INTO site_settings (setting_key, setting_name, setting_value, setting_type, category) VALUES
      ('site_name', 'Nom du site', 'ING-GROUPE Congo', 'text', 'general'),
      ('site_description', 'Description du site', 'Expert en ingénierie et technologies pour l''Afrique centrale', 'text', 'general'),
      ('contact_email', 'Email de contact', 'contact@ing-groupe.cg', 'text', 'contact'),
      ('contact_phone', 'Téléphone', '+242 XX XXX XX XX', 'text', 'contact'),
      ('contact_address', 'Adresse', 'Brazzaville, République du Congo', 'text', 'contact'),
      ('social_facebook', 'Facebook', 'https://facebook.com/ing-groupe', 'text', 'social'),
      ('social_linkedin', 'LinkedIn', 'https://linkedin.com/company/ing-groupe', 'text', 'social'),
      ('social_twitter', 'Twitter', 'https://twitter.com/ing_groupe', 'text', 'social'),
      ('maintenance_mode', 'Mode maintenance', 'false', 'boolean', 'system'),
      ('analytics_enabled', 'Analytics activé', 'false', 'boolean', 'system')
      ON CONFLICT (setting_key) DO NOTHING;
    `);

    console.log('✅ Tables de contenu créées avec succès !');

    // Vérifier que les tables existent
    const contentResult = await pool.query(`SELECT COUNT(*) as count FROM site_content`);
    const settingsResult = await pool.query(`SELECT COUNT(*) as count FROM site_settings`);

    console.log(`📊 ${contentResult.rows[0].count} éléments de contenu`);
    console.log(`⚙️ ${settingsResult.rows[0].count} paramètres de site`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de l\'ajout des tables de contenu:', error);
    process.exit(1);
  }
}

addContentTables();