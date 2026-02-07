# 🚀 Démarrage Rapide - Dashboard Admin

## Étapes pour démarrer le système admin complet

### 1️⃣ Configuration de la base de données

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Créer la base de données
CREATE DATABASE ing_groupe_congo;
\q

# Exécuter le schéma
psql -U postgres -d ing_groupe_congo -f database_schema.sql
```

### 2️⃣ Configuration Backend

```bash
cd backend

# Configurer les variables d'environnement
# Éditez backend/.env avec vos informations de connexion DB

# Créer un administrateur
npm run create-admin

# Démarrer le serveur backend
npm run dev
```

Le backend sera disponible sur **http://localhost:5000**

### 3️⃣ Configuration Frontend

```bash
# Retour à la racine du projet
cd ..

# Configurer les variables d'environnement
# Vérifiez que .env contient:
# VITE_API_URL=http://localhost:5000/api

# Démarrer le frontend
npm run dev
```

Le frontend sera disponible sur **http://localhost:3000**

### 4️⃣ Connexion au Dashboard

1. Ouvrez votre navigateur sur **http://localhost:3000/#admin**
2. Connectez-vous avec les identifiants par défaut:
   - **Email**: `admin@ing-groupe.cg`
   - **Mot de passe**: `Admin123!`

### ⚡ En un seul coup d'œil

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
npm run dev

# Navigateur
http://localhost:3000/#admin
```

## ✅ Ce qui fonctionne maintenant

### Authentification
- ✅ Connexion avec email/mot de passe
- ✅ JWT tokens sécurisés
- ✅ Session persistante (localStorage)
- ✅ Déconnexion automatique si token expiré
- ✅ Protection de toutes les routes admin

### Dashboard Admin
- ✅ Statistiques en temps réel depuis la DB
- ✅ Affichage des devis récents
- ✅ Affichage des messages récents
- ✅ Compteurs dynamiques

### Gestion des Devis
- ✅ Liste complète des devis depuis la DB
- ✅ Filtrage par statut (tous, en attente, analysé, contacté, etc.)
- ✅ Affichage des détails complets
- ✅ Mise à jour du statut
- ✅ Suppression de devis

### Gestion des Messages
- ✅ Liste complète des messages depuis la DB
- ✅ Filtrage par statut (tous, nouveaux, lus)
- ✅ Affichage des niveaux d'urgence
- ✅ Catégorisation des messages
- ✅ Mise à jour du statut
- ✅ Suppression de messages

## 📝 Identifiants par défaut

- **Email**: admin@ing-groupe.cg
- **Mot de passe**: Admin123!

⚠️ **CHANGEZ CES IDENTIFIANTS EN PRODUCTION!**

## 🔧 Commandes utiles

```bash
# Backend
npm run dev          # Démarrer en mode développement
npm run start        # Démarrer en production
npm run create-admin # Créer un nouvel administrateur
npm run test:db      # Tester la connexion DB

# Frontend
npm run dev          # Démarrer en mode développement
npm run build        # Build pour production
npm run preview      # Prévisualiser le build
```

## 🐛 En cas de problème

### Backend ne démarre pas
```bash
# Vérifier que PostgreSQL est démarré
# Windows: net start postgresql-x64-14
# Vérifier les credentials dans backend/.env
```

### Erreur "Token invalide"
- Déconnectez-vous et reconnectez-vous
- Vérifiez que JWT_SECRET n'a pas changé

### Erreur CORS
- Vérifiez que FRONTEND_URL dans backend/.env = http://localhost:3000
- Redémarrez le backend

### Base de données vide
```bash
# Réexécuter le schéma
cd backend
psql -U postgres -d ing_groupe_congo -f ../database_schema.sql
npm run create-admin
```

## 📚 Documentation complète

Pour plus de détails, consultez **ADMIN_SETUP.md**

## 🎯 Prochaines fonctionnalités

- 🔄 Gestion complète des projets (CRUD)
- 🔄 Gestion des utilisateurs admin
- 🔄 Analyse IA des devis
- 🔄 Statistiques avancées avec graphiques
- 🔄 Notifications en temps réel
- 🔄 Export des données (CSV, PDF)

---

**Tout est prêt! Bon travail! 🎉**