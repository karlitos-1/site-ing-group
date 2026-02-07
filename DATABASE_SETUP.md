# Guide de Configuration de la Base de Données PostgreSQL

## 📋 Prérequis

- PostgreSQL 12 ou supérieur installé
- Accès administrateur à PostgreSQL
- Outil de gestion PostgreSQL (pgAdmin, DBeaver, ou ligne de commande `psql`)

## 🚀 Installation

### 1. Créer la base de données

```sql
-- Se connecter à PostgreSQL en tant que superutilisateur
CREATE DATABASE ing_groupe_congo;
```

### 2. Exécuter le schéma

```bash
# Via ligne de commande
psql -U postgres -d ing_groupe_congo -f database_schema.sql

# Ou via pgAdmin
# Ouvrir database_schema.sql et exécuter le script complet
```

### 3. Vérifier l'installation

```sql
-- Vérifier que les tables sont créées
\dt

-- Vérifier les vues
\dv

-- Vérifier les données initiales
SELECT * FROM admins;
SELECT * FROM site_statistics;
```

## 📊 Structure de la Base de Données

### Tables Principales

1. **admins** - Gestion des administrateurs
2. **services** - Services proposés par ING-GROUPE
3. **projects** - Projets réalisés
4. **project_highlights** - Points clés des projets
5. **contact_messages** - Messages de contact avec IA
6. **quote_requests** - Demandes de devis avec IA
7. **careers** - Offres d'emploi
8. **job_applications** - Candidatures
9. **partners** - Partenaires
10. **site_statistics** - Statistiques du site

### Vues Utiles

- `dashboard_stats` - Statistiques pour le dashboard admin
- `recent_quotes_view` - Devis récents avec détails
- `recent_messages_view` - Messages récents

## 🔐 Compte Administrateur par Défaut

**⚠️ IMPORTANT : Changer le mot de passe en production !**

- **Email** : `admin@ing-groupe.cg`
- **Mot de passe** : `Admin123!` (à changer immédiatement)
- **Rôle** : `superadmin`

Pour générer un nouveau hash de mot de passe :

```javascript
// Node.js avec bcrypt
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('VotreNouveauMotDePasse', 10);
console.log(hash);
```

Puis mettre à jour dans la base :

```sql
UPDATE admins 
SET password_hash = 'VotreNouveauHash' 
WHERE email = 'admin@ing-groupe.cg';
```

## 🔄 Migrations

### Créer une nouvelle migration

```sql
-- Exemple : Ajouter une colonne
ALTER TABLE quote_requests 
ADD COLUMN admin_notes TEXT;

-- Exemple : Créer un index
CREATE INDEX idx_quote_requests_admin_notes 
ON quote_requests(admin_notes);
```

## 📈 Requêtes Utiles

### Statistiques du Dashboard

```sql
SELECT * FROM dashboard_stats;
```

### Devis récents

```sql
SELECT * FROM recent_quotes_view LIMIT 10;
```

### Messages non lus

```sql
SELECT * FROM contact_messages 
WHERE status = 'new' 
ORDER BY created_at DESC;
```

### Projets actifs

```sql
SELECT * FROM projects 
WHERE is_active = true 
ORDER BY created_at DESC;
```

## 🛠️ Maintenance

### Sauvegarde

```bash
# Sauvegarde complète
pg_dump -U postgres ing_groupe_congo > backup_$(date +%Y%m%d).sql

# Restauration
psql -U postgres -d ing_groupe_congo < backup_20250101.sql
```

### Nettoyage des données anciennes

```sql
-- Archiver les messages de plus de 1 an
UPDATE contact_messages 
SET status = 'archived' 
WHERE created_at < NOW() - INTERVAL '1 year' 
AND status != 'archived';

-- Archiver les devis perdus de plus de 6 mois
UPDATE quote_requests 
SET status = 'archived' 
WHERE status = 'lost' 
AND created_at < NOW() - INTERVAL '6 months';
```

## 🔍 Index et Performances

Les index suivants sont déjà créés pour optimiser les performances :

- Index sur les emails (recherche rapide)
- Index sur les statuts (filtrage)
- Index sur les dates (tri chronologique)
- Index sur les catégories (filtrage par type)

## 📝 Notes Importantes

1. **Sécurité** : Toujours utiliser des requêtes préparées pour éviter les injections SQL
2. **Backup** : Effectuer des sauvegardes régulières
3. **Index** : Surveiller les performances et ajouter des index si nécessaire
4. **Triggers** : Les triggers `updated_at` sont automatiquement gérés
5. **UUID** : Toutes les clés primaires utilisent UUID pour la sécurité

## 🐛 Dépannage

### Erreur : Extension uuid-ossp non trouvée

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

### Erreur : Contrainte CHECK

Vérifier que les valeurs respectent les contraintes définies (ex: `status IN ('new', 'read', ...)`)

### Erreur : Clé étrangère

Vérifier que les références existent avant d'insérer des données liées

## 📞 Support

Pour toute question sur la base de données, consulter la documentation PostgreSQL ou contacter l'équipe technique.
