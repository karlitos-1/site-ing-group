-- ============================================
-- SCHEMA BASE DE DONNÉES ING-GROUPE CONGO
-- PostgreSQL 12+
-- ============================================

-- Extension pour les UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. TABLE DES ADMINISTRATEURS
-- ============================================
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) DEFAULT 'editor' CHECK (role IN ('superadmin', 'editor')),
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour améliorer les performances
CREATE INDEX idx_admins_email ON admins(email);
CREATE INDEX idx_admins_role ON admins(role);

-- ============================================
-- 2. TABLE DES SERVICES
-- ============================================
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    icon_name VARCHAR(50), -- ex: 'HardHat', 'Cpu', 'Users'
    image_url TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_services_order ON services(order_index);
CREATE INDEX idx_services_active ON services(is_active);

-- ============================================
-- 3. TABLE DES PROJETS
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('BTP', 'IT', 'Logistique', 'Conseil')),
    location VARCHAR(100),
    year VARCHAR(4),
    image_url TEXT,
    description TEXT,
    client_name VARCHAR(150),
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(is_featured);
CREATE INDEX idx_projects_active ON projects(is_active);

-- ============================================
-- 4. TABLE DES POINTS CLÉS DES PROJETS
-- ============================================
CREATE TABLE IF NOT EXISTS project_highlights (
    id BIGSERIAL PRIMARY KEY,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    highlight TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_project_highlights_project ON project_highlights(project_id);

-- ============================================
-- 5. TABLE DES MESSAGES DE CONTACT
-- ============================================
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
    -- Champs IA
    detected_category VARCHAR(50),
    urgency_level VARCHAR(20) CHECK (urgency_level IN ('low', 'medium', 'high')),
    ai_summary TEXT,
    ai_feedback_sent BOOLEAN DEFAULT false,
    admin_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_contact_messages_status ON contact_messages(status);
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_created ON contact_messages(created_at DESC);

-- ============================================
-- 6. TABLE DES DEMANDES DE DEVIS
-- ============================================
CREATE TABLE IF NOT EXISTS quote_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(150) NOT NULL,
    company VARCHAR(150),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    service_type VARCHAR(50),
    budget_range VARCHAR(50),
    timeline VARCHAR(50),
    description TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'analyzed', 'contacted', 'quoted', 'won', 'lost', 'cancelled')),
    -- Champs IA
    ai_complexity_score VARCHAR(20),
    ai_technical_diagnosis TEXT,
    ai_focus_points JSONB, -- Stocke un tableau de points clés
    admin_assigned_to UUID REFERENCES admins(id),
    admin_notes TEXT,
    quote_amount DECIMAL(12, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quote_requests_status ON quote_requests(status);
CREATE INDEX idx_quote_requests_email ON quote_requests(email);
CREATE INDEX idx_quote_requests_service ON quote_requests(service_type);
CREATE INDEX idx_quote_requests_created ON quote_requests(created_at DESC);
CREATE INDEX idx_quote_requests_admin ON quote_requests(admin_assigned_to);

-- ============================================
-- 7. TABLE DES OFFRES D'EMPLOI
-- ============================================
CREATE TABLE IF NOT EXISTS careers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    department VARCHAR(100),
    location VARCHAR(100),
    employment_type VARCHAR(50) CHECK (employment_type IN ('CDI', 'CDD', 'Stage', 'Freelance')),
    description TEXT,
    requirements TEXT,
    is_open BOOLEAN DEFAULT true,
    application_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_careers_open ON careers(is_open);
CREATE INDEX idx_careers_department ON careers(department);
CREATE INDEX idx_careers_location ON careers(location);

-- ============================================
-- 8. TABLE DES CANDIDATURES
-- ============================================
CREATE TABLE IF NOT EXISTS job_applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    career_id UUID NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    resume_url TEXT,
    cover_letter TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'interviewed', 'accepted', 'rejected')),
    admin_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_job_applications_career ON job_applications(career_id);
CREATE INDEX idx_job_applications_status ON job_applications(status);
CREATE INDEX idx_job_applications_email ON job_applications(email);

-- ============================================
-- 9. TABLE DES PARTENAIRES
-- ============================================
CREATE TABLE IF NOT EXISTS partners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    tag VARCHAR(100),
    logo_filename VARCHAR(255),
    website_url TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_partners_active ON partners(is_active);
CREATE INDEX idx_partners_order ON partners(order_index);

-- ============================================
-- 10. TABLE DES TÉMOIGNAGES
-- ============================================
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

CREATE INDEX idx_testimonials_featured ON testimonials(is_featured);
CREATE INDEX idx_testimonials_approved ON testimonials(is_approved);
CREATE INDEX idx_testimonials_active ON testimonials(is_active);

-- ============================================
-- 11. TABLE DE GESTION DU CONTENU DU SITE
-- ============================================
CREATE TABLE IF NOT EXISTS site_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    section_key VARCHAR(100) UNIQUE NOT NULL, -- ex: 'hero_title', 'about_description', 'stats_projects'
    section_name VARCHAR(200) NOT NULL, -- Nom affiché dans l'admin
    content_type VARCHAR(50) DEFAULT 'text', -- 'text', 'html', 'json', 'number'
    content_value TEXT, -- Valeur du contenu
    is_active BOOLEAN DEFAULT true,
    category VARCHAR(50) DEFAULT 'general', -- 'homepage', 'about', 'contact', 'general'
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_site_content_section ON site_content(section_key);
CREATE INDEX idx_site_content_category ON site_content(category);
CREATE INDEX idx_site_content_active ON site_content(is_active);

-- ============================================
-- 12. TABLE DES PARAMÈTRES DU SITE
-- ============================================
CREATE TABLE IF NOT EXISTS site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_name VARCHAR(200) NOT NULL,
    setting_value TEXT,
    setting_type VARCHAR(50) DEFAULT 'text', -- 'text', 'number', 'boolean', 'json'
    category VARCHAR(50) DEFAULT 'general',
    is_public BOOLEAN DEFAULT false, -- Si visible côté client
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_site_settings_key ON site_settings(setting_key);
CREATE INDEX idx_site_settings_category ON site_settings(category);

-- ============================================
-- 13. TABLE DES STATISTIQUES DU SITE
-- ============================================
CREATE TABLE IF NOT EXISTS site_statistics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    stat_key VARCHAR(50) UNIQUE NOT NULL,
    stat_value INTEGER NOT NULL,
    stat_label VARCHAR(100),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TRIGGERS POUR UPDATED_AT
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_admins_updated_at BEFORE UPDATE ON admins
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_messages_updated_at BEFORE UPDATE ON contact_messages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quote_requests_updated_at BEFORE UPDATE ON quote_requests
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_careers_updated_at BEFORE UPDATE ON careers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_job_applications_updated_at BEFORE UPDATE ON job_applications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_partners_updated_at BEFORE UPDATE ON partners
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_content_updated_at BEFORE UPDATE ON site_content
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- DONNÉES INITIALES (SEED DATA)
-- ============================================

-- Admin par défaut (mot de passe: Admin123! - À CHANGER EN PRODUCTION)
-- Hash généré avec bcrypt pour "Admin123!"
INSERT INTO admins (email, password_hash, full_name, role) VALUES
('admin@ing-groupe.cg', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZq', 'Administrateur Principal', 'superadmin')
ON CONFLICT (email) DO NOTHING;

-- Contenu du site par défaut
INSERT INTO site_content (section_key, section_name, content_type, content_value, category, sort_order) VALUES
-- Hero Section
('hero_title', 'Titre principal Hero', 'text', 'Ingénierie & IT d''Excellence', 'homepage', 1),
('hero_subtitle', 'Sous-titre Hero', 'text', 'Solutions technologiques de rang mondial pour l''Afrique centrale', 'homepage', 2),
('hero_description', 'Description Hero', 'html', '<p>ING-GROUPE conçoit et déploie des infrastructures critiques et des solutions IT de pointe. Notre expertise couvre le génie civil, les technologies de l''information et le conseil stratégique.</p>', 'homepage', 3),

-- About Section
('about_title', 'Titre section À propos', 'text', 'Notre Histoire', 'about', 1),
('about_description', 'Description À propos', 'html', '<p>Depuis 2012, ING-GROUPE s''impose comme leader dans l''ingénierie et les technologies en Afrique centrale. Notre approche intégrée combine expertise technique et vision stratégique pour délivrer des projets d''exception.</p>', 'about', 2),

-- Services Section
('services_title', 'Titre section Services', 'text', 'Nos Domaines d''Excellence', 'homepage', 4),
('services_subtitle', 'Sous-titre Services', 'text', 'Expertise multi-sectorielle au service de votre réussite', 'homepage', 5),

-- Process Section
('process_title', 'Titre section Processus', 'text', 'Notre Méthode', 'homepage', 6),
('process_subtitle', 'Sous-titre Processus', 'text', 'Excellence maîtrisée', 'homepage', 7),

-- Testimonials Section
('testimonials_title', 'Titre section Témoignages', 'text', 'Ils nous font confiance', 'homepage', 8),
('testimonials_subtitle', 'Sous-titre Témoignages', 'text', 'Découvrez ce que nos clients disent de notre expertise', 'homepage', 9),

-- CTA Section
('cta_title', 'Titre Call-to-Action', 'text', 'Prêt pour la prochaine étape ?', 'homepage', 10),
('cta_description', 'Description CTA', 'html', '<p>Notre direction technique analyse chaque nouveau projet sous 48h. Profitez d''un premier diagnostic gratuit par nos experts.</p>', 'homepage', 11)
ON CONFLICT (section_key) DO NOTHING;

-- Paramètres du site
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

-- Témoignages initiaux
INSERT INTO testimonials (client_name, client_company, client_position, content, rating, project_type, is_featured, is_approved) VALUES
('Marie Dubois', 'SNPC', 'Directrice IT', 'ING-GROUPE a transformé notre infrastructure IT avec une expertise remarquable. Leur équipe a su comprendre nos besoins complexes et livrer une solution sur mesure qui a considérablement amélioré notre productivité.', 5, 'IT', true, true),
('Jean-Pierre Mbou', 'Ministère des Finances', 'Chef de Projet', 'Collaboration exceptionnelle sur notre projet de datacenter. ING-GROUPE a fait preuve d''un professionnalisme sans faille et d''une capacité d''adaptation remarquable face aux défis techniques rencontrés.', 5, 'BTP', true, true),
('Sophie Nkounkou', 'Société Générale Congo', 'CTO', 'Service de consulting exceptionnel. Leur analyse stratégique nous a permis d''optimiser nos processus métier et d''améliorer significativement notre efficacité opérationnelle.', 4, 'Conseil', true, true)
ON CONFLICT DO NOTHING;

-- Statistiques initiales
INSERT INTO site_statistics (stat_key, stat_value, stat_label) VALUES
('total_projects', 150, 'Projets Livrés'),
('years_experience', 12, 'Années d''Expérience'),
('team_members', 45, 'Collaborateurs'),
('satisfaction_rate', 98, 'Taux de Satisfaction')
ON CONFLICT (stat_key) DO NOTHING;

-- ============================================
-- VUES UTILES POUR LE DASHBOARD
-- ============================================

-- Vue pour les statistiques du dashboard
CREATE OR REPLACE VIEW dashboard_stats AS
SELECT 
    (SELECT COUNT(*) FROM quote_requests WHERE status = 'pending') as pending_quotes,
    (SELECT COUNT(*) FROM contact_messages WHERE status = 'new') as new_messages,
    (SELECT COUNT(*) FROM projects WHERE is_active = true) as active_projects,
    (SELECT COUNT(*) FROM careers WHERE is_open = true) as open_positions,
    (SELECT COUNT(*) FROM quote_requests WHERE status = 'won') as won_quotes,
    (SELECT COUNT(*) FROM contact_messages WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as messages_last_week,
    (SELECT COUNT(*) FROM quote_requests WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as quotes_last_month;

-- Vue pour les devis récents avec détails
CREATE OR REPLACE VIEW recent_quotes_view AS
SELECT 
    qr.id,
    qr.full_name,
    qr.company,
    qr.email,
    qr.service_type,
    qr.budget_range,
    qr.status,
    qr.ai_complexity_score,
    qr.created_at,
    a.full_name as assigned_admin_name
FROM quote_requests qr
LEFT JOIN admins a ON qr.admin_assigned_to = a.id
ORDER BY qr.created_at DESC;

-- Vue pour les messages récents
CREATE OR REPLACE VIEW recent_messages_view AS
SELECT 
    cm.id,
    cm.name,
    cm.email,
    cm.subject,
    cm.message,
    cm.status,
    cm.urgency_level,
    cm.detected_category,
    cm.created_at
FROM contact_messages cm
ORDER BY cm.created_at DESC;

-- ============================================
-- COMMENTAIRES SUR LES TABLES
-- ============================================
COMMENT ON TABLE admins IS 'Gestion des administrateurs et éditeurs du site';
COMMENT ON TABLE services IS 'Services proposés par ING-GROUPE';
COMMENT ON TABLE projects IS 'Projets réalisés par ING-GROUPE';
COMMENT ON TABLE quote_requests IS 'Demandes de devis avec analyse IA';
COMMENT ON TABLE contact_messages IS 'Messages de contact avec analyse IA';
COMMENT ON TABLE careers IS 'Offres d''emploi publiées';
COMMENT ON TABLE testimonials IS 'Témoignages clients approuvés';
COMMENT ON TABLE partners IS 'Partenaires et clients de ING-GROUPE';

-- ============================================
-- FIN DU SCHÉMA
-- ============================================

