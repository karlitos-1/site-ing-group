# 🔐 Configuration Admin Dashboard - ING-GROUPE Congo

## Vue d'ensemble

Le dashboard admin est maintenant entièrement connecté à la base de données PostgreSQL avec authentification sécurisée JWT.

## 🚀 Installation et Configuration

### 1. Configuration Backend

**a) Variables d'environnement**

Créez/modifiez le fichier `backend/.env` :

```env
# Base de données PostgreSQL
DATABASE_URL=postgresql://user:password@host:port/database
# OU pour développement local:
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ing_groupe_congo
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe

# Configuration serveur
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Sécurité JWT (IMPORTANT: Changez en production!)
JWT_SECRET=votre_secret_jwt_super_securise_a_changer_en_production_12345
JWT_EXPIRES_IN=7d
```

**b) Créer la base de données**

```bash
# Connectez-vous à PostgreSQL
psql -U postgres

# Créez la base de données
CREATE DATABASE ing_groupe_congo;

# Quittez psql
\q
```

**c) Exécuter le schéma**

```bash
cd backend
psql -U postgres -d ing_groupe_congo -f ../database_schema.sql
```

**d) Créer un administrateur**

```bash
# Utiliser les valeurs par défaut (admin@ing-groupe.cg / Admin123!)
npm run create-admin

# OU avec des valeurs personnalisées
node scripts/create-admin.js admin@exemple.cg MonMotDePasse123! "Nom Admin" superadmin
```

**e) Démarrer le backend**

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:5000`

### 2. Configuration Frontend

**a) Variables d'environnement**

Créez/modifiez le fichier `.env` à la racine :

```env
VITE_API_URL=http://localhost:5000/api
GEMINI_API_KEY=votre_clé_api_gemini
```

**b) Démarrer le frontend**

```bash
npm run dev
```

Le frontend démarre sur `http://localhost:3000`

## 🔑 Accès au Dashboard

### Connexion

1. Allez sur `http://localhost:3000/#admin`
2. Connectez-vous avec :
   - **Email**: `admin@ing-groupe.cg`
   - **Mot de passe**: `Admin123!`

⚠️ **IMPORTANT**: Changez le mot de passe après la première connexion !

### Fonctionnalités disponibles

✅ **Tableau de bord**
- Statistiques en temps réel
- Devis récents
- Messages récents

✅ **Gestion des devis**
- Voir tous les devis
- Filtrer par statut
- Mettre à jour les devis
- Supprimer des devis

✅ **Gestion des messages**
- Voir tous les messages
- Filtrer par statut/urgence
- Marquer comme lu
- Supprimer des messages

✅ **Gestion des projets**
- Afficher les projets (données statiques pour l'instant)

✅ **Authentification sécurisée**
- Login avec JWT
- Session persistante
- Déconnexion automatique si token expiré

## 🛠️ API Endpoints

### Authentification

```bash
# Login
POST /api/auth/login
Body: { "email": "admin@ing-groupe.cg", "password": "Admin123!" }

# Vérifier token
GET /api/auth/verify
Headers: { "Authorization": "Bearer TOKEN" }

# Changer mot de passe
POST /api/auth/change-password
Headers: { "Authorization": "Bearer TOKEN" }
Body: { "currentPassword": "...", "newPassword": "..." }
```

### Dashboard

```bash
# Statistiques
GET /api/dashboard/stats

# Devis récents
GET /api/dashboard/recent-quotes?limit=10

# Messages récents
GET /api/dashboard/recent-messages?limit=10
```

### Devis (tous protégés par authentification)

```bash
# Liste des devis
GET /api/quotes?status=pending&limit=50

# Un devis
GET /api/quotes/:id

# Créer (public - depuis formulaire site)
POST /api/quotes

# Mettre à jour
PATCH /api/quotes/:id

# Supprimer
DELETE /api/quotes/:id
```

### Messages (tous protégés par authentification)

```bash
# Liste des messages
GET /api/messages?status=new&limit=50

# Un message
GET /api/messages/:id

# Créer (public - depuis formulaire contact)
POST /api/messages

# Mettre à jour
PATCH /api/messages/:id

# Supprimer
DELETE /api/messages/:id
```

## 🔒 Sécurité

### JWT Token

- Stocké dans `localStorage` côté client
- Expire après 7 jours par défaut
- Vérifié à chaque requête API
- Déconnexion automatique si invalide

### Protection des routes

Toutes les routes admin sont protégées par le middleware `authenticateToken`:
- `/api/dashboard/*`
- `/api/quotes/*` (sauf POST public)
- `/api/messages/*` (sauf POST public)

### Mot de passe

- Hashé avec bcrypt (10 rounds)
- Jamais renvoyé dans les réponses API
- Changement de mot de passe disponible dans les paramètres

## 🧪 Tests

### Tester la connexion DB

```bash
cd backend
npm run test:db
```

### Tester l'API

```bash
# Health check
curl http://localhost:5000/api/health

# Login (devrait retourner un token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ing-groupe.cg","password":"Admin123!"}'

# Stats (avec token)
curl http://localhost:5000/api/dashboard/stats \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

## 📊 Structure de données

### Admin
```typescript
{
  id: UUID
  email: string
  full_name: string
  role: 'superadmin' | 'editor'
  last_login: timestamp
  is_active: boolean
}
```

### Quote Request
```typescript
{
  id: UUID
  full_name: string
  company: string
  email: string
  phone: string
  service_type: string
  budget_range: string
  timeline: string
  description: string
  status: 'pending' | 'analyzed' | 'contacted' | 'quoted' | 'won' | 'lost'
  ai_complexity_score: string
  ai_technical_diagnosis: string
  ai_focus_points: JSON
  admin_assigned_to: UUID
}
```

### Contact Message
```typescript
{
  id: UUID
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: 'new' | 'read' | 'replied' | 'archived'
  urgency_level: 'low' | 'medium' | 'high'
  detected_category: string
  ai_summary: string
}
```

## 🚨 Dépannage

### Erreur de connexion DB

```bash
# Vérifier que PostgreSQL est démarré
# Windows
net start postgresql-x64-14

# Vérifier les credentials dans backend/.env
```

### Token invalide/expiré

- Déconnectez-vous et reconnectez-vous
- Vérifiez que `JWT_SECRET` est le même entre les sessions

### CORS errors

- Vérifiez que `FRONTEND_URL` dans backend/.env correspond à votre URL frontend
- Le backend accepte les requêtes depuis cette origine uniquement

## 🎯 Prochaines étapes

1. ✅ Authentification fonctionnelle
2. ✅ Dashboard connecté aux vraies données
3. ✅ CRUD complet sur devis et messages
4. 🔄 Intégration de l'analyse IA pour les devis
5. 🔄 Gestion des projets (CRUD complet)
6. 🔄 Gestion des utilisateurs admin
7. 🔄 Statistiques avancées et graphiques
8. 🔄 Notifications en temps réel

## 📝 Notes importantes

- **En production**: Changez absolument `JWT_SECRET` et le mot de passe admin par défaut
- **Backup**: Sauvegardez régulièrement votre base de données
- **HTTPS**: Utilisez HTTPS en production pour sécuriser les tokens
- **Variables**: Ne committez jamais les fichiers `.env` sur Git

---

Pour toute question ou problème, consultez les logs backend avec `npm run dev` et les logs frontend dans la console du navigateur.