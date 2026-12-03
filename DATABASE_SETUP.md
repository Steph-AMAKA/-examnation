# Configuration de la Base de Données - Prisma

## 📋 Étapes pour configurer la base de données

### Option 1: Supabase (Recommandé - Gratuit et simple)

1. **Créer un compte Supabase**
   - Allez sur https://supabase.com
   - Créez un compte gratuit
   - Créez un nouveau projet

2. **Obtenir la connection string**
   - Dans votre projet Supabase, allez dans Settings > Database
   - Copiez la "Connection string" avec le format:
     ```
     postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
     ```

3. **Configurer le fichier .env**
   - Ouvrez le fichier `.env` à la racine du projet
   - Remplacez `DATABASE_URL` par votre connection string:
     ```
     DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
     ```

4. **Générer le client Prisma**
   ```bash
   pnpm db:generate
   ```

5. **Pousser le schéma vers la base de données**
   ```bash
   pnpm db:push
   ```

6. **Remplir la base de données avec des données de test**
   ```bash
   pnpm db:seed
   ```

7. **Vérifier avec Prisma Studio**
   ```bash
   pnpm db:studio
   ```
   Cela ouvrira une interface visuelle pour voir vos données.

---

### Option 2: PostgreSQL Local

1. **Installer PostgreSQL**
   - Windows: Téléchargez sur https://www.postgresql.org/download/windows/
   - Mac: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Créer une base de données**
   ```bash
   createdb examnation
   ```

3. **Configurer le fichier .env**
   ```
   DATABASE_URL="postgresql://postgres:password@localhost:5432/examnation"
   ```
   Remplacez `password` par votre mot de passe PostgreSQL.

4. **Suivre les étapes 4-7 de l'option 1**

---

### Option 3: Neon (Alternative gratuite - Serverless PostgreSQL)

1. **Créer un compte Neon**
   - Allez sur https://neon.tech
   - Créez un compte gratuit
   - Créez un nouveau projet

2. **Obtenir la connection string**
   - Copiez la connection string fournie

3. **Configurer le fichier .env**
   ```
   DATABASE_URL="postgresql://[user]:[password]@[neon-host-name]/[dbname]?sslmode=require"
   ```

4. **Suivre les étapes 4-7 de l'option 1**

---

## 📚 Commandes Prisma disponibles

```bash
# Générer le client Prisma après modification du schéma
pnpm db:generate

# Pousser le schéma vers la base de données
pnpm db:push

# Ouvrir Prisma Studio (interface visuelle)
pnpm db:studio

# Remplir la base de données avec des données de test
pnpm db:seed

# Créer une nouvelle migration (si vous utilisez migrate au lieu de push)
npx prisma migrate dev --name init
```

---

## 🗄️ Schéma de la base de données

Le schéma Prisma (`prisma/schema.prisma`) contient les tables suivantes:

### Utilisateurs & Authentification
- **User** - Utilisateurs (admin, agents de saisie, auditeurs)
- **AuditLog** - Journal d'audit des actions

### Examens & Résultats
- **Exam** - Sessions d'examen (CEPE, BEPC, BAC, CAP, Concours)
- **Matiere** - Matières avec coefficients
- **Candidat** - Informations des candidats
- **Result** - Résultats par candidat
- **Note** - Notes détaillées par matière

### Centres & Présidents
- **Centre** - Centres d'examen
- **President** - Présidents de centre
- **Affectation** - Affectation des présidents aux centres

### Publications & Diplômes
- **Publication** - Programmation des publications
- **DemandeDiplome** - Demandes de diplômes

### Réclamations
- **Reclamation** - Réclamations des candidats

### Imports
- **ResultImport** - Imports de fichiers de résultats

---

## 🔐 Identifiants de test après seeding

Après avoir exécuté `pnpm db:seed`, vous aurez:

- **Administrateur**: `steph@gmail.com` / `Steph`
- **Données de test**: 
  - 2 présidents
  - 1 examen (BAC 2025)
  - 7 matières
  - 2 candidats
  - 2 résultats avec notes

---

## 🚫 Fichiers à ne pas versionner

Le fichier `.env` contient des informations sensibles et ne doit PAS être commité sur Git.

Le fichier `.env.example` est fourni comme template et peut être versionné.
