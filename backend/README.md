# Backend ING-GROUPE Congo Platform

API REST pour la plateforme ING-GROUPE Congo, connectée à PostgreSQL en local.

## 🚀 Démarrage Rapide

### 1. Configuration

Crée un fichier `.env` dans le dossier `backend/` avec tes informations PostgreSQL :

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ing_groupe_congo
DB_USER=postgres
DB_PASSWORD=ton_mot_de_passe
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 2. Installation

```bash
cd backend
npm install
```

### 3. Vérifier la Base de Données

```bash
# Test de connexion et vérification des tables
npm run test:db
```

### 4. Exécuter les Migrations (si nécessaire)

```bash
# Si les tables n'existent pas encore
npm run migrate
```

### 5. Démarrer le Serveur

```bash
# Mode développement (avec rechargement automatique)
npm run dev

# Mode production
npm start
```

Le serveur sera disponible sur `http://localhost:5000`

## 📡 Endpoints API

### Health Check
```
GET /api/health
```

### Devis (Quotes)
```
GET    /api/quotes           - Liste tous les devis
GET    /api/quotes/:id       - Détails d'un devis
POST   /api/quotes           - Créer un nouveau devis
PATCH  /api/quotes/:id       - Mettre à jour un devis
DELETE /api/quotes/:id       - Supprimer un devis
```

### Messages
```
GET    /api/messages         - Liste tous les messages
GET    /api/messages/:id     - Détails d'un message
POST   /api/messages         - Créer un nouveau message
PATCH  /api/messages/:id     - Mettre à jour un message
DELETE /api/messages/:id     - Supprimer un message
```

### Dashboard
```
GET /api/dashboard/stats           - Statistiques générales
GET /api/dashboard/recent-quotes    - Devis récents
GET /api/dashboard/recent-messages  - Messages récents
```

## 🧪 Tests

### Test de Connexion
```bash
npm run test:db
```

### Test Manuel avec curl
```bash
# Health check
curl http://localhost:5000/api/health

# Créer un devis
curl -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "description": "Test de connexion"
  }'
```

## 📚 Documentation

- Voir `VERIFICATION.md` pour un guide détaillé de vérification
- Voir `../database_schema.sql` pour le schéma de la base de données

## 🔧 Résolution de Problèmes

### Erreur de connexion PostgreSQL
- Vérifie que PostgreSQL est démarré
- Vérifie les identifiants dans `.env`
- Teste la connexion : `psql -U postgres -d ing_groupe_congo`

### Tables manquantes
- Exécute : `npm run migrate`
- Ou manuellement : `psql -U postgres -d ing_groupe_congo -f ../database_schema.sql`

### Port déjà utilisé
- Change `PORT` dans `.env`
- Ou arrête le processus qui utilise le port 5000

