# 🚀 Configuration du Backend ING-GROUPE

## Prérequis

- Node.js 18+ installé
- PostgreSQL 12+ installé

## 📝 Guide Rapide

### 1. Configuration PostgreSQL

```bash
# Créer la base de données PostgreSQL
createdb ing_groupe_congo

# OU via psql
psql -U postgres
CREATE DATABASE ing_groupe_congo;
\q
```

### 2. Configuration Backend

```bash
# Aller dans le dossier backend
cd backend

# Copier le fichier de configuration
cp .env.example .env

# Éditer .env et mettre votre mot de passe PostgreSQL
# DB_PASSWORD=votre_mot_de_passe
```

### 3. Installation et Migration

```bash
# Installer les dépendances
npm install

# Tester la connexion
npm run test:db

# Exécuter les migrations
npm run migrate

# Créer un compte admin
npm run create-admin
```

### 4. Démarrer le Backend

```bash
# Mode développement
npm run dev

# Le serveur démarre sur http://localhost:5000
```

### 5. Démarrer le Frontend

```bash
# Dans un autre terminal, retourner à la racine
cd ..

# Démarrer le frontend
npm run dev

# Le frontend démarre sur http://localhost:3000
```

## ✅ Vérification

1. Backend: http://localhost:5000/api/health
2. Frontend: http://localhost:3000

## 📚 Documentation Complète

Pour plus de détails, consultez:
- `backend/setup-database.md` - Guide complet PostgreSQL
- `backend/README.md` - Documentation de l'API
- `backend/VERIFICATION.md` - Tests et vérifications

## ❓ Problèmes Courants

**Base de données n'existe pas:**
```bash
createdb ing_groupe_congo
```

**Erreur de connexion:**
- Vérifiez que PostgreSQL est démarré
- Vérifiez le mot de passe dans `backend/.env`

**Tables manquantes:**
```bash
cd backend
npm run migrate
```

**Port déjà utilisé:**
- Changez le PORT dans `backend/.env`
