# 🚀 Guide de Démarrage Rapide

## Étape 1 : Exécuter le schéma SQL

### Option A : Via ligne de commande (Recommandé)

```bash
# Se placer à la racine du projet
cd "E:\ING-Group\ing-groupe-congo-platform (2)"

# Exécuter le schéma SQL
psql -U postgres -d ing_groupe_congo -f database_schema.sql
```

### Option B : Via le script Node.js

```bash
# Aller dans le dossier backend
cd backend

# Créer le fichier .env (voir env.config.txt pour le contenu)
# Puis exécuter :
npm run migrate
```

### Option C : Via pgAdmin

1. Ouvrir pgAdmin
2. Se connecter à PostgreSQL
3. Sélectionner la base `ing_groupe_congo`
4. Clic droit > Query Tool
5. Ouvrir `database_schema.sql`
6. Exécuter (F5)

## Étape 2 : Configurer le Backend

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
npm install

# Créer le fichier .env
# Copier le contenu de env.config.txt dans .env
# Modifier DB_PASSWORD avec ton mot de passe PostgreSQL
```

## Étape 3 : Démarrer le Backend

```bash
# Toujours dans backend/
npm run dev
```

Tu devrais voir :
```
🚀 Serveur démarré sur le port 5000
📡 API disponible sur http://localhost:5000
✅ Connexion à PostgreSQL établie
```

## Étape 4 : Tester l'API

Ouvre un navigateur ou utilise curl :

```
http://localhost:5000/api/health
```

Devrait retourner :
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "..."
}
```

## Étape 5 : Tester les Endpoints

### Statistiques Dashboard
```
http://localhost:5000/api/dashboard/stats
```

### Devis récents
```
http://localhost:5000/api/dashboard/recent-quotes
```

### Messages récents
```
http://localhost:5000/api/dashboard/recent-messages
```

## ✅ Vérification

Si tout fonctionne :
- ✅ Le serveur démarre sans erreur
- ✅ `/api/health` retourne `database: "connected"`
- ✅ Les endpoints retournent des données (même vides)

## 🐛 Problèmes Courants

### "Cannot find module 'pg'"
```bash
cd backend
npm install
```

### "password authentication failed"
Vérifie ton `.env` :
- DB_USER=postgres
- DB_PASSWORD=ton_mot_de_passe_postgresql
- DB_NAME=ing_groupe_congo

### "relation does not exist"
Le schéma SQL n'a pas été exécuté. Relance l'étape 1.

### Port 5000 déjà utilisé
Change le PORT dans `.env` ou arrête l'autre application.

## 🎯 Prochaines Étapes

Une fois le backend fonctionnel :
1. Connecter le frontend aux APIs
2. Créer les composants React pour appeler les APIs
3. Mettre à jour le dashboard admin pour utiliser les vraies données

Voir `NEXT_STEPS.md` pour plus de détails.

