# 🚀 Guide de Déploiement sur Render

## 📋 Prérequis

- ✅ Base de données PostgreSQL créée sur Render
- ✅ Compte Render actif
- ✅ Git repository configuré (optionnel mais recommandé)

## 🔧 Étape 1 : Récupérer les Informations de Connexion Render

### Depuis le Dashboard Render

1. Va sur ton dashboard Render
2. Clique sur ta base de données PostgreSQL
3. Dans l'onglet **"Info"**, tu trouveras :
   - **Internal Database URL** (pour connexion interne)
   - **External Database URL** (pour connexion depuis l'extérieur)
   - **Host**
   - **Port**
   - **Database**
   - **User**
   - **Password**

### Format de l'URL Render

```
postgresql://user:password@host:port/database
```

## 🔧 Étape 2 : Configurer le Backend pour Render

### Option A : Connexion depuis ton PC (Développement)

Crée un fichier `.env` dans le dossier `backend/` :

```env
# Configuration PostgreSQL Render (External URL)
DB_HOST=your-render-host.onrender.com
DB_PORT=5432
DB_NAME=ing_groupe_congo
DB_USER=ing_groupe_user
DB_PASSWORD=ton_mot_de_passe_render

# Ou utilise directement l'URL complète
DATABASE_URL=postgresql://user:password@host:port/database

# Configuration Serveur
PORT=5000
NODE_ENV=development

# Configuration CORS
FRONTEND_URL=http://localhost:3000
```

### Option B : Utiliser DATABASE_URL (Recommandé pour Render)

Modifie `backend/config/database.js` pour supporter `DATABASE_URL` :

```javascript
// Le fichier sera mis à jour automatiquement ci-dessous
```

## 🔧 Étape 3 : Exécuter le Schéma SQL sur Render

### Méthode 1 : Via pgAdmin ou DBeaver (Recommandé)

1. Télécharge pgAdmin ou DBeaver
2. Crée une nouvelle connexion avec les infos Render :
   - Host: `your-render-host.onrender.com`
   - Port: `5432`
   - Database: `ing_groupe_congo`
   - User: ton utilisateur Render
   - Password: ton mot de passe Render
3. Connecte-toi
4. Ouvre `database_schema.sql`
5. Exécute le script complet

### Méthode 2 : Via ligne de commande psql

```bash
# Installer psql si nécessaire
# Windows: Télécharger PostgreSQL qui inclut psql
# Mac: brew install postgresql
# Linux: sudo apt-get install postgresql-client

# Se connecter à Render
psql "postgresql://user:password@host:port/database" -f database_schema.sql
```

### Méthode 3 : Via le script Node.js (adapté)

```bash
cd backend
# Configurer .env avec les infos Render
npm run migrate
```

## 🚀 Étape 4 : Déployer le Backend sur Render

### 4.1 Créer un nouveau Web Service

1. Va sur Render Dashboard
2. Clique sur **"New +"** > **"Web Service"**
3. Connecte ton repository Git (ou utilise "Manual Deploy")

### 4.2 Configuration du Service

**Settings :**

- **Name** : `ing-groupe-backend`
- **Environment** : `Node`
- **Build Command** : `cd backend && npm install`
- **Start Command** : `cd backend && npm start`
- **Root Directory** : `/` (ou laisse vide si backend est à la racine)

### 4.3 Variables d'Environnement

Dans l'onglet **"Environment"**, ajoute :

```env
NODE_ENV=production
PORT=10000

# Utilise l'Internal Database URL de Render (plus rapide)
DATABASE_URL=postgresql://user:password@host:port/database

# Ou configure séparément
DB_HOST=your-internal-host
DB_PORT=5432
DB_NAME=ing_groupe_congo
DB_USER=ing_groupe_user
DB_PASSWORD=ton_mot_de_passe

# CORS - URL de ton frontend
FRONTEND_URL=https://ton-frontend.onrender.com
# ou pour développement local
FRONTEND_URL=http://localhost:3000

# Sécurité
JWT_SECRET=une_cle_secrete_longue_et_aleatoire_generee
BCRYPT_ROUNDS=10
```

**⚠️ Important :**

- Utilise **Internal Database URL** pour la connexion depuis Render (plus rapide)
- Utilise **External Database URL** pour la connexion depuis ton PC

### 4.4 Déploiement

1. Clique sur **"Create Web Service"**
2. Render va automatiquement :
   - Cloner ton repo
   - Installer les dépendances
   - Démarrer le serveur

## 🔧 Étape 5 : Mettre à jour database.js pour Render

Le fichier sera automatiquement mis à jour pour supporter `DATABASE_URL`.

## ✅ Étape 6 : Tester

### Test Local (avec External URL)

```bash
cd backend
npm install
npm run dev
```

Teste : `http://localhost:5000/api/health`

### Test sur Render

Une fois déployé, teste :

```
https://ton-backend.onrender.com/api/health
```

## 🔐 Sécurité

### Variables Sensibles sur Render

- ✅ Ne jamais commiter `.env` dans Git
- ✅ Utiliser les **Environment Variables** de Render
- ✅ Utiliser **Internal Database URL** pour les services Render
- ✅ Activer **Auto-Deploy** seulement sur la branche `main` ou `master`

## 📊 Monitoring

Render fournit :

- **Logs** en temps réel
- **Metrics** (CPU, RAM, etc.)
- **Health Checks** automatiques

## 🐛 Dépannage

### Erreur : "Connection timeout"

- Vérifie que tu utilises **Internal Database URL** pour les services Render
- Vérifie que le firewall Render autorise les connexions

### Erreur : "password authentication failed"

- Vérifie les variables d'environnement sur Render
- Vérifie que le mot de passe est correct

### Erreur : "relation does not exist"

- Le schéma SQL n'a pas été exécuté
- Exécute `database_schema.sql` sur la base Render

### Le service ne démarre pas

- Vérifie les logs sur Render
- Vérifie que `package.json` a bien le script `start`
- Vérifie que le port est bien `10000` (port par défaut Render) ou celui configuré

## 📝 Checklist

- [ ] Base de données PostgreSQL créée sur Render
- [ ] Schéma SQL exécuté sur la base Render
- [ ] Backend configuré avec les variables d'environnement
- [ ] Web Service créé sur Render
- [ ] Variables d'environnement configurées sur Render
- [ ] Service déployé et fonctionnel
- [ ] Test `/api/health` réussi
- [ ] Frontend configuré pour utiliser l'API Render

## 🎯 Prochaines Étapes

1. **Déployer le Frontend** sur Render ou Vercel
2. **Configurer le CORS** pour autoriser le frontend
3. **Mettre en place l'authentification** admin
4. **Configurer les domaines personnalisés** (optionnel)

## 📞 Support

Si tu rencontres des problèmes :

1. Vérifie les logs sur Render Dashboard
2. Teste la connexion DB avec psql
3. Vérifie les variables d'environnement
