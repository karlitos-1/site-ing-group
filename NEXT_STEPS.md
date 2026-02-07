# 🚀 Prochaines Étapes - Connexion Backend

## ✅ Ce qui est déjà fait

1. ✅ Base de données PostgreSQL créée en local
2. ✅ Schéma SQL créé (`database_schema.sql`)
3. ✅ Structure backend créée

## 📋 Étapes à suivre

### 1. Exécuter le schéma SQL dans PostgreSQL

```bash
# Via ligne de commande psql
psql -U postgres -d ing_groupe_congo -f database_schema.sql

# Ou via pgAdmin
# 1. Ouvrir pgAdmin
# 2. Se connecter à votre serveur PostgreSQL
# 3. Sélectionner la base de données "ing_groupe_congo"
# 4. Clic droit > Query Tool
# 5. Ouvrir database_schema.sql
# 6. Exécuter (F5)
```

### 2. Configurer le backend

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
npm install

# Copier le fichier .env.example en .env
cp .env.example .env

# Éditer le fichier .env avec vos informations PostgreSQL
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=ing_groupe_congo
# DB_USER=postgres
# DB_PASSWORD=votre_mot_de_passe
```

### 3. Démarrer le serveur backend

```bash
# En mode développement (avec watch)
npm run dev

# Ou en mode production
npm start
```

Le serveur devrait démarrer sur `http://localhost:5000`

### 4. Tester la connexion

```bash
# Tester l'API de santé
curl http://localhost:5000/api/health

# Devrait retourner :
# {
#   "status": "ok",
#   "database": "connected",
#   "timestamp": "..."
# }
```

### 5. Tester les endpoints

```bash
# Récupérer les statistiques du dashboard
curl http://localhost:5000/api/dashboard/stats

# Récupérer les devis récents
curl http://localhost:5000/api/dashboard/recent-quotes

# Récupérer les messages récents
curl http://localhost:5000/api/dashboard/recent-messages

# Créer un nouveau devis (test)
curl -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "description": "Ceci est un test de création de devis"
  }'
```

### 6. Connecter le frontend au backend

Créer un fichier `src/services/api.js` dans le frontend :

```javascript
const API_URL = 'http://localhost:5000/api';

export const api = {
  // Quotes
  getQuotes: (params) => fetch(`${API_URL}/quotes?${new URLSearchParams(params)}`).then(r => r.json()),
  getQuote: (id) => fetch(`${API_URL}/quotes/${id}`).then(r => r.json()),
  createQuote: (data) => fetch(`${API_URL}/quotes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  
  // Messages
  getMessages: (params) => fetch(`${API_URL}/messages?${new URLSearchParams(params)}`).then(r => r.json()),
  createMessage: (data) => fetch(`${API_URL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  
  // Dashboard
  getDashboardStats: () => fetch(`${API_URL}/dashboard/stats`).then(r => r.json()),
  getRecentQuotes: () => fetch(`${API_URL}/dashboard/recent-quotes`).then(r => r.json()),
  getRecentMessages: () => fetch(`${API_URL}/dashboard/recent-messages`).then(r => r.json()),
};
```

### 7. Mettre à jour le package.json du frontend

Ajouter un proxy pour le développement dans `vite.config.ts` :

```typescript
export default defineConfig({
  // ... existing config
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
});
```

## 🔧 Structure du Backend

```
backend/
├── config/
│   └── database.js      # Configuration PostgreSQL
├── routes/
│   ├── quotes.js        # Routes pour les devis
│   ├── messages.js      # Routes pour les messages
│   └── dashboard.js     # Routes pour le dashboard
├── .env.example         # Exemple de configuration
├── package.json         # Dépendances
└── server.js            # Point d'entrée du serveur
```

## 📡 Endpoints API Disponibles

### Quotes (Devis)

- `GET /api/quotes` - Liste des devis (avec filtres)
- `GET /api/quotes/:id` - Détails d'un devis
- `POST /api/quotes` - Créer un devis
- `PATCH /api/quotes/:id` - Mettre à jour un devis
- `DELETE /api/quotes/:id` - Supprimer un devis

### Messages

- `GET /api/messages` - Liste des messages (avec filtres)
- `GET /api/messages/:id` - Détails d'un message
- `POST /api/messages` - Créer un message
- `PATCH /api/messages/:id` - Mettre à jour un message
- `DELETE /api/messages/:id` - Supprimer un message

### Dashboard

- `GET /api/dashboard/stats` - Statistiques globales
- `GET /api/dashboard/recent-quotes` - Devis récents
- `GET /api/dashboard/recent-messages` - Messages récents

### Health Check

- `GET /api/health` - État du serveur et de la DB

## 🐛 Dépannage

### Erreur : "Cannot find module 'pg'"

```bash
cd backend
npm install
```

### Erreur : "password authentication failed"

Vérifier les identifiants dans `.env` :

- DB_USER
- DB_PASSWORD
- DB_NAME

### Erreur : "relation does not exist"

Le schéma SQL n'a pas été exécuté. Relancer :

```bash
psql -U postgres -d ing_groupe_congo -f database_schema.sql
```

### Erreur CORS

Vérifier que `FRONTEND_URL` dans `.env` correspond à l'URL du frontend.

## ✅ Checklist de Vérification

- [ ] Schéma SQL exécuté dans PostgreSQL
- [ ] Fichier `.env` configuré dans `backend/`
- [ ] Dépendances installées (`npm install` dans `backend/`)
- [ ] Serveur backend démarré (`npm run dev`)
- [ ] Test `/api/health` retourne `database: "connected"`
- [ ] Frontend peut appeler les APIs

## 🎯 Prochaines Fonctionnalités à Ajouter

1. **Authentification Admin**
   - Route `/api/auth/login`
   - JWT tokens
   - Middleware d'authentification

2. **Gestion des Projets**
   - Routes CRUD pour les projets
   - Upload d'images

3. **Gestion des Services**
   - Routes CRUD pour les services

4. **Intégration IA**
   - Analyse automatique des devis
   - Classification des messages

## 📞 Support

Si tu rencontres des problèmes :

1. Vérifier les logs du serveur backend
2. Vérifier les logs PostgreSQL
3. Tester la connexion DB avec `psql`
4. Vérifier que tous les ports sont libres (3000, 5000, 5432)
