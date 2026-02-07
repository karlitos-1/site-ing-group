import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Support pour DATABASE_URL (utilisé par Render, Heroku, etc.)
let poolConfig;

if (process.env.DATABASE_URL) {
  // Utiliser DATABASE_URL si disponible (format: postgresql://user:password@host:port/database)
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  };
} else {
  // Configuration manuelle (pour développement local)
  poolConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'ing_groupe_congo',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
    // Désactiver complètement SSL en développement local
    ssl: false,
  };
}

const pool = new Pool(poolConfig);

// Test de connexion
pool.on('connect', () => {
  console.log('✅ Connexion à PostgreSQL établie');
});

pool.on('error', (err) => {
  console.error('❌ Erreur de connexion PostgreSQL:', err);
  process.exit(-1);
});

// Fonction helper pour les requêtes
export const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('📊 Requête exécutée:', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('❌ Erreur de requête:', error);
    throw error;
  }
};

// Fonction pour tester la connexion
export const testConnection = async () => {
  try {
    const result = await query('SELECT NOW()');
    console.log('✅ Connexion DB testée avec succès:', result.rows[0]);
    return true;
  } catch (error) {
    console.error('❌ Erreur de test de connexion:', error);
    return false;
  }
};

export default pool;

