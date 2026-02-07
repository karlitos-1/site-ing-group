# Guide de Vérification - Backend PostgreSQL Local

## ✅ Étapes de Vérification

### 1. Vérifier le fichier `.env`

Assure-toi d'avoir un fichier `.env` dans le dossier `backend/` avec tes informations :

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

### 2. Vérifier que PostgreSQL est démarré

```bash
# Windows (via Services)
# Vérifie que le service PostgreSQL est démarré

# Ou via ligne de commande
psql -U postgres -c "SELECT version();"
```

### 3. Vérifier que la base de données existe

```bash
psql -U postgres -c "\l" | grep ing_groupe_congo
```

### 4. Vérifier que les tables existent

```bash
psql -U postgres -d ing_groupe_congo -c "\dt"
```

Tu devrais voir ces tables :
- `admins`
- `services`
- `projects`
- `project_highlights`
- `contact_messages`
- `quote_requests`
- `careers`
- `job_applications`
- `partners`
- `site_statistics`

### 5. Installer les dépendances (si pas déjà fait)

```bash
cd backend
npm install
```

### 6. Tester la connexion

```bash
# Lancer le serveur
npm run dev

# Dans un autre terminal, tester l'API
curl http://localhost:5000/api/health
```

Tu devrais voir :
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "..."
}
```

### 7. Tester les routes API

#### Test des devis
```bash
# GET tous les devis
curl http://localhost:5000/api/quotes

# POST un nouveau devis
curl -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "description": "Test de connexion à la base de données"
  }'
```

#### Test des messages
```bash
# GET tous les messages
curl http://localhost:5000/api/messages

# POST un nouveau message
curl -X POST http://localhost:5000/api/messages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "Test de connexion"
  }'
```

#### Test du dashboard
```bash
# Stats
curl http://localhost:5000/api/dashboard/stats

# Devis récents
curl http://localhost:5000/api/dashboard/recent-quotes

# Messages récents
curl http://localhost:5000/api/dashboard/recent-messages
```

## 🔧 Résolution de Problèmes

### Erreur : "password authentication failed"
- Vérifie que le mot de passe dans `.env` correspond à celui de PostgreSQL
- Vérifie que l'utilisateur `postgres` existe

### Erreur : "database does not exist"
- Crée la base de données : `createdb -U postgres ing_groupe_congo`
- Ou via psql : `CREATE DATABASE ing_groupe_congo;`

### Erreur : "relation does not exist"
- Exécute le schéma SQL : `psql -U postgres -d ing_groupe_congo -f ../database_schema.sql`
- Ou utilise le script : `npm run migrate`

### Erreur : "port 5000 already in use"
- Change le PORT dans `.env` (ex: `PORT=5001`)
- Ou arrête le processus qui utilise le port 5000

## 📝 Prochaines Étapes

Une fois que tout fonctionne :
1. Connecte le frontend aux APIs
2. Teste les formulaires (Contact, Devis)
3. Vérifie que les données s'enregistrent bien dans la base

