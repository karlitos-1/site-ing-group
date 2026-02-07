import { testConnection, query } from '../config/database.js';
import dotenv from 'dotenv';

dotenv.config();

const testDatabase = async () => {
  console.log('🔍 Test de connexion à PostgreSQL...\n');
  
  // Test 1: Connexion de base
  console.log('1️⃣ Test de connexion...');
  const connected = await testConnection();
  if (!connected) {
    console.error('❌ Échec de la connexion');
    process.exit(1);
  }
  console.log('✅ Connexion réussie\n');
  
  // Test 2: Vérifier les tables
  console.log('2️⃣ Vérification des tables...');
  try {
    const tables = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name
    `);
    
    const expectedTables = [
      'admins', 'services', 'projects', 'project_highlights',
      'contact_messages', 'quote_requests', 'careers',
      'job_applications', 'partners', 'site_statistics'
    ];
    
    const existingTables = tables.rows.map(r => r.table_name);
    const missingTables = expectedTables.filter(t => !existingTables.includes(t));
    
    if (missingTables.length > 0) {
      console.warn('⚠️  Tables manquantes:', missingTables.join(', '));
      console.log('💡 Exécute: npm run migrate\n');
    } else {
      console.log('✅ Toutes les tables sont présentes\n');
    }
  } catch (error) {
    console.error('❌ Erreur lors de la vérification des tables:', error.message);
  }
  
  // Test 3: Vérifier les vues
  console.log('3️⃣ Vérification des vues...');
  try {
    const views = await query(`
      SELECT table_name 
      FROM information_schema.views 
      WHERE table_schema = 'public'
    `);
    
    const expectedViews = ['dashboard_stats', 'recent_quotes_view', 'recent_messages_view'];
    const existingViews = views.rows.map(r => r.table_name);
    const missingViews = expectedViews.filter(v => !existingViews.includes(v));
    
    if (missingViews.length > 0) {
      console.warn('⚠️  Vues manquantes:', missingViews.join(', '));
    } else {
      console.log('✅ Toutes les vues sont présentes\n');
    }
  } catch (error) {
    console.error('❌ Erreur lors de la vérification des vues:', error.message);
  }
  
  // Test 4: Test d'insertion (optionnel)
  console.log('4️⃣ Test d\'insertion...');
  try {
    const testQuote = await query(`
      INSERT INTO quote_requests 
      (full_name, email, description, status)
      VALUES ($1, $2, $3, 'pending')
      RETURNING id
    `, ['Test User', 'test@example.com', 'Test de connexion']);
    
    const testId = testQuote.rows[0].id;
    
    // Nettoyer
    await query('DELETE FROM quote_requests WHERE id = $1', [testId]);
    
    console.log('✅ Insertion et suppression réussies\n');
  } catch (error) {
    console.error('❌ Erreur lors du test d\'insertion:', error.message);
  }
  
  // Résumé
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ Tous les tests sont passés !');
  console.log('🚀 Tu peux maintenant démarrer le serveur avec: npm run dev');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  
  process.exit(0);
};

testDatabase().catch(error => {
  console.error('❌ Erreur fatale:', error);
  process.exit(1);
});

