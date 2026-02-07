-- Extension pour les UUID si nécessaire
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Table des Utilisateurs (Administrateurs)
CREATE TABLE admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(50) DEFAULT 'editor', -- 'superadmin', 'editor'
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Table des Services
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    icon_name VARCHAR(50), -- ex: 'HardHat', 'Cpu'
    image_url TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Table des Projets
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'BTP', 'IT', 'Logistique', 'Conseil'
    location VARCHAR(100),
    year VARCHAR(4),
    image_url TEXT,
    description TEXT,
    client_name VARCHAR(150),
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Table des Points Clés des Projets (Relation 1:N)
CREATE TABLE project_highlights (
    id SERIAL PRIMARY KEY,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    highlight TEXT NOT NULL
);

-- 5. Table des Messages de Contact (Intégration IA)
CREATE TABLE contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(100),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'new', -- 'new', 'read', 'archived'
    -- Champs IA
    detected_category VARCHAR(50),
    urgency_level VARCHAR(20), -- 'low', 'medium', 'high'
    ai_summary TEXT,
    ai_feedback_sent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Table des Demandes de Devis (Intégration IA)
CREATE TABLE quote_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(150) NOT NULL,
    company VARCHAR(150),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    service_type VARCHAR(50),
    budget_range VARCHAR(50),
    timeline VARCHAR(50),
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'analyzed', 'contacted', 'won', 'lost'
    -- Champs IA
    ai_complexity_score VARCHAR(20),
    ai_technical_diagnosis TEXT,
    ai_focus_points JSONB, -- Stocke un tableau de points clés
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Table des Offres d'Emploi
CREATE TABLE careers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    department VARCHAR(100),
    location VARCHAR(100),
    employment_type VARCHAR(50), -- 'CDI', 'CDD', 'Stage'
    description TEXT,
    is_open BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);