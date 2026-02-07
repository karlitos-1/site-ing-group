# 🔗 Connecter le Backend à Render PostgreSQL

## 📋 Informations Nécessaires

Depuis ton Dashboard Render, récupère ces informations de ta base PostgreSQL :

1. **Internal Database URL** (pour connexion depuis Render)
2. **External Database URL** (pour connexion depuis ton PC)
3. Ou les détails séparés :
   - Host
   - Port (généralement 5432)
   - Database name
   - User
   - Password

## 🔧 Configuration Locale (pour tester)

### 1. Créer le fichier `.env` dans `backend/`

```bash
cd backend
# Créer le fichier .env
```

### 2. Contenu du fichier `.env`

```env
# Option 1 : Utiliser External Database URL (depuis ton PC)
DATABASE_URL=postgresql://user:password@host:port/database

# Option 2 : Ou configurer séparément
DB_HOST=your-external-host.onrender.com
DB_PORT=5432
DB_NAME=ing_groupe_congo
DB_USER=ton_user
DB_PASSWORD=ton_password

# Configuration Serveur
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000
```

**⚠️ Important :** Utilise **External Database URL** pour tester depuis ton PC.

## 🚀 Exécuter le Schéma SQL sur Render

### Méthode 1 : Via pgAdmin (Recommandé)

1. **Télécharger pgAdmin** : <https://www.pgadmin.org/download/>
2. **Installer et ouvrir pgAdmin**
3. **Créer une nouvelle connexion** :
   - Clic droit sur "Servers" > "Create" > "Server"
   - **General Tab** :
     - Name: `Render PostgreSQL`
   - **Connection Tab** :
     - Host: `ton-external-host.onrender.com`
     - Port: `5432`
     - Database: `ing_groupe_congo`
     - Username: ton utilisateur
     - Password: ton mot de passe
     - ✅ Cocher "Save password"
4. **Se connecter**
5. **Exécuter le schéma** :
   - Clic droit sur la base `ing_groupe_congo` > "Query Tool"
   - Ouvrir le fichier `database_schema.sql`
   - Exécuter (F5)

### Méthode 2 : Via ligne de commande

```bash
# Installer psql (inclus avec PostgreSQL)
# Windows: Télécharger PostgreSQL depuis postgresql.org

# Se connecter et exécuter le schéma
psql "postgresql://user:password@host:port/database" -f database_schema.sql
```

### Méthode 3 : Via le script Node.js

```bash
cd backend
# Configurer .env avec External Database URL
npm install
npm run migrate
```

## ✅ Tester la Connexion Locale

```bash
cd backend
npm install
npm run dev
```

Ouvre : `http://localhost:5000/api/health`

Si tu vois `"database": "connected"`, c'est bon ! ✅

## 🚀 Déployer le Backend sur Render

### Étape 1 : Préparer le Repository

Assure-toi que ton code est sur Git (GitHub, GitLab, etc.)

### Étape 2 : Créer un Web Service sur Render

1. Va sur <https://dashboard.render.com>
2. Clique sur **"New +"** > **"Web Service"**
3. Connecte ton repository
4. Configure :

**Settings :**

- **Name** : `ing-groupe-backend`
- **Environment** : `Node`
- **Root Directory** : `/` (ou laisse vide)
- **Build Command** : `cd backend && npm install`
- **Start Command** : `cd backend && npm start`

### Étape 3 : Variables d'Environnement sur Render

Dans l'onglet **"Environment"**, ajoute :

```env
NODE_ENV=production
PORT=10000

# ⚠️ IMPORTANT : Utilise Internal Database URL (plus rapide)
DATABASE_URL=postgresql://user:password@internal-host:port/database

# CORS - URL de ton frontend
FRONTEND_URL=https://ton-frontend.onrender.com

# Sécurité
JWT_SECRET=une_cle_secrete_longue_et_aleatoire
BCRYPT_ROUNDS=10
```

**⚠️ Important :**

- Utilise **Internal Database URL** (pas External) pour les services Render
- Le port doit être `10000` (port par défaut Render) ou celui configuré

### Étape 4 : Déployer

1. Clique sur **"Create Web Service"**
2. Render va automatiquement déployer
3. Attends la fin du déploiement (2-5 minutes)

### Étape 5 : Tester

Une fois déployé, teste :

```
https://ton-backend.onrender.com/api/health
```

## 📝 Checklist

- [ ] Base PostgreSQL créée sur Render
- [ ] Schéma SQL exécuté sur Render (via pgAdmin ou psql)
- [ ] Fichier `.env` créé localement avec External URL
- [ ] Test local réussi (`npm run dev`)
- [ ] Web Service créé sur Render
- [ ] Variables d'environnement configurées (Internal URL)
- [ ] Service déployé et fonctionnel
- [ ] Test sur Render réussi

## 🐛 Problèmes Courants

### "Connection timeout" depuis ton PC

- Utilise **External Database URL** (pas Internal)
- Vérifie que le firewall autorise les connexions externes

### "Connection timeout" depuis Render

- Utilise **Internal Database URL** (pas External)
- Vérifie les variables d'environnement

### "password authentication failed"

- Vérifie le mot de passe dans les variables d'environnement
- Vérifie que l'utilisateur est correct

### "relation does not exist"

- Le schéma SQL n'a pas été exécuté
- Exécute `database_schema.sql` sur la base Render

## 🎯 Prochaines Étapes

1. ✅ Backend connecté à Render PostgreSQL
2. ✅ Backend déployé sur Render
3. 🔄 Connecter le frontend aux APIs Render
4. 🔄 Déployer le frontend (Render ou Vercel)
