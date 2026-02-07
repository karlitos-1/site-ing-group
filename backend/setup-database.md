# Guide de Configuration PostgreSQL pour ING-GROUPE

## Étape 1: Installer PostgreSQL

### Windows:
1. Télécharger PostgreSQL depuis https://www.postgresql.org/download/windows/
2. Lancer l'installateur
3. Choisir le mot de passe pour l'utilisateur `postgres`
4. Garder le port par défaut `5432`
5. Terminer l'installation

### macOS:
```bash
brew install postgresql@14
brew services start postgresql@14
```

### Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

## Étape 2: Créer la Base de Données

### Option A: Via psql (ligne de commande)

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Dans psql, créer la base de données
CREATE DATABASE ing_groupe_congo;

# Quitter psql
\q
```

### Option B: Via pgAdmin (interface graphique)

1. Ouvrir pgAdmin
2. Clic droit sur "Databases"
3. "Create" → "Database..."
4. Nom: `ing_groupe_congo`
5. Cliquer sur "Save"

## Étape 3: Configurer les Variables d'Environnement

1. Aller dans le dossier `backend/`
2. Copier `.env.example` en `.env`:
   ```bash
   cp .env.example .env
   ```
3. Éditer `.env` et mettre votre mot de passe PostgreSQL:
   ```env
   DB_PASSWORD=votre_mot_de_passe_postgresql
   ```

## Étape 4: Installer les Dépendances

```bash
cd backend
npm install
```

## Étape 5: Tester la Connexion

```bash
npm run test:db
```

Vous devriez voir:
```
✅ Connexion à PostgreSQL établie
✅ Connexion DB testée avec succès
```

## Étape 6: Exécuter les Migrations

```bash
npm run migrate
```

Cela va créer toutes les tables nécessaires:
- admins
- services
- projects
- project_highlights
- contact_messages
- quote_requests
- testimonials
- etc.

## Étape 7: Créer un Compte Administrateur

```bash
npm run create-admin
```

Suivez les instructions pour créer votre premier compte admin.

## Étape 8: Démarrer le Serveur Backend

```bash
# Mode développement (avec rechargement automatique)
npm run dev

# OU Mode production
npm start
```

Le serveur devrait démarrer sur http://localhost:5000

## Vérification Finale

1. Ouvrir http://localhost:5000/api/health
2. Vous devriez voir:
   ```json
   {
     "status": "ok",
     "database": "connected",
     "timestamp": "2024-..."
   }
   ```

## Problèmes Courants

### Erreur: "password authentication failed"
→ Vérifiez le mot de passe dans le fichier `.env`

### Erreur: "database does not exist"
→ Créez la base de données (Étape 2)

### Erreur: "relation does not exist"
→ Exécutez les migrations (Étape 6): `npm run migrate`

### Erreur: "port 5000 already in use"
→ Changez le PORT dans `.env` ou arrêtez l'autre processus

## Commandes Utiles PostgreSQL

```bash
# Se connecter à la base de données
psql -U postgres -d ing_groupe_congo

# Lister les tables
\dt

# Voir la structure d'une table
\d table_name

# Voir les données d'une table
SELECT * FROM table_name LIMIT 10;

# Quitter psql
\q
```

## Support

Si vous rencontrez des problèmes, consultez:
- Documentation PostgreSQL: https://www.postgresql.org/docs/
- README.md dans le dossier backend
- VERIFICATION.md pour les tests détaillés
