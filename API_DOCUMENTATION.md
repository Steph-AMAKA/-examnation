# Documentation des API Routes - ExamNation

## 📋 Table des matières

1. [Authentification](#authentification)
2. [Candidats](#candidats)
3. [Examens](#examens)
4. [Résultats](#résultats)
5. [Utilisateurs Admin](#utilisateurs-admin)
6. [Diplômes](#diplômes)
7. [Réclamations](#réclamations)

---

## 🔐 Authentification

### POST /api/auth/login

**Description** : Connexion d'un utilisateur admin ou agent de saisie

**Body** :
```json
{
  "email": "string",
  "password": "string",
  "role": "string" (optionnel)
}
```

**Réponse succès** (200) :
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "nom": "string",
    "prenom": "string",
    "role": "SUPER_ADMIN | ADMIN_REGIONAL | OPERATEUR_SAISIE | AUDITEUR",
    "status": "ACTIF | INACTIF | SUSPENDU",
    "lastLogin": "DateTime",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  },
  "message": "Connexion réussie"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Email et mot de passe requis"
}
```

**Réponse erreur** (401) :
```json
{
  "error": "Utilisateur non trouvé"
}
```

**Réponse erreur** (403) :
```json
{
  "error": "Compte inactif ou suspendu"
}
```

---

### POST /api/auth/register

**Description** : Inscription d'un candidat ou tuteur

**Body** :
```json
{
  "nom": "string",
  "prenom": "string",
  "email": "string",
  "telephone": "string",
  "motDePasse": "string",
  "typeCompte": "candidat | tuteur",
  "matricule": "string" (requis pour candidat),
  "serie": "string" (requis pour candidat),
  "lienParente": "string" (requis pour tuteur)
}
```

**Réponse succès** (200) :
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "nom": "string",
    "prenom": "string",
    "role": "OPERATEUR_SAISIE",
    "status": "ACTIF",
    "createdAt": "DateTime"
  },
  "message": "Inscription réussie"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Tous les champs obligatoires doivent être remplis"
}
```

**Réponse erreur** (409) :
```json
{
  "error": "Cet email est déjà utilisé"
}
```

---

## 👤 Candidats

### GET /api/candidats

**Description** : Consulter les résultats d'un candidat par matricule

**Query params** :
- `matricule` (string, requis) : Matricule du candidat

**Réponse succès** (200) :
```json
{
  "candidat": {
    "id": "string",
    "matricule": "string",
    "nom": "string",
    "prenom": "string",
    "dateNaissance": "DateTime",
    "sexe": "string",
    "centreExamen": "string",
    "region": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  },
  "resultats": [
    {
      "id": "string",
      "examId": "string",
      "candidatId": "string",
      "decision": "ADMIS | NON_ADMIS | AJOURNE",
      "mention": "TRES_BIEN | BIEN | ASSEZ_BIEN | PASSABLE | INSUFFISANT",
      "moyenne": "number",
      "rang": "number",
      "codeVerification": "string",
      "exam": { ... },
      "notes": [ ... ]
    }
  ]
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Matricule requis"
}
```

**Réponse erreur** (404) :
```json
{
  "error": "Candidat non trouvé"
}
```

---

## 📚 Examens

### GET /api/exams

**Description** : Récupérer la liste des examens

**Query params** :
- `type` (string, optionnel) : CEPE, BEPC, BAC, CAP, CONCOURS
- `year` (number, optionnel) : Année de l'examen
- `published` (boolean, optionnel) : Filtrer par statut de publication

**Réponse succès** (200) :
```json
{
  "exams": [
    {
      "id": "string",
      "type": "CEPE | BEPC | BAC | CAP | CONCOURS",
      "session": "NORMALE | RATTRAPAGE",
      "year": "number",
      "nom": "string",
      "dateDebut": "DateTime",
      "dateFin": "DateTime",
      "datePublication": "DateTime",
      "published": "boolean",
      "moyenneAdmission": "number",
      "createdAt": "DateTime",
      "updatedAt": "DateTime",
      "matieres": [ ... ],
      "resultats": [ ... ]
    }
  ]
}
```

---

### POST /api/exams

**Description** : Créer un nouvel examen

**Body** :
```json
{
  "type": "CEPE | BEPC | BAC | CAP | CONCOURS",
  "session": "NORMALE | RATTRAPAGE" (optionnel),
  "year": "number",
  "nom": "string",
  "dateDebut": "DateTime",
  "dateFin": "DateTime",
  "moyenneAdmission": "number" (optionnel, défaut: 10.0)
}
```

**Réponse succès** (200) :
```json
{
  "exam": { ... },
  "message": "Examen créé avec succès"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Champs obligatoires manquants"
}
```

---

## 📊 Résultats

### GET /api/results

**Description** : Récupérer les résultats

**Query params** :
- `examId` (string, optionnel) : ID de l'examen
- `candidatId` (string, optionnel) : ID du candidat
- `codeVerification` (string, optionnel) : Code de vérification

**Réponse succès** (200) :
```json
{
  "results": [
    {
      "id": "string",
      "examId": "string",
      "candidatId": "string",
      "decision": "ADMIS | NON_ADMIS | AJOURNE",
      "mention": "TRES_BIEN | BIEN | ASSEZ_BIEN | PASSABLE | INSUFFISANT",
      "moyenne": "number",
      "rang": "number",
      "codeVerification": "string",
      "exam": { ... },
      "candidat": { ... },
      "notes": [
        {
          "id": "string",
          "resultId": "string",
          "matiereId": "string",
          "valeur": "number",
          "matiere": { ... }
        }
      ]
    }
  ]
}
```

---

### POST /api/results

**Description** : Créer un nouveau résultat

**Body** :
```json
{
  "examId": "string",
  "candidatId": "string",
  "decision": "ADMIS | NON_ADMIS | AJOURNE",
  "mention": "TRES_BIEN | BIEN | ASSEZ_BIEN | PASSABLE | INSUFFISANT" (optionnel),
  "moyenne": "number",
  "rang": "number" (optionnel),
  "notes": [
    {
      "matiereId": "string",
      "valeur": "number"
    }
  ] (optionnel)
}
```

**Réponse succès** (200) :
```json
{
  "result": { ... },
  "message": "Résultat créé avec succès"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Champs obligatoires manquants"
}
```

---

## 👥 Utilisateurs Admin

### GET /api/users

**Description** : Récupérer la liste des utilisateurs

**Query params** :
- `role` (string, optionnel) : SUPER_ADMIN, ADMIN_REGIONAL, OPERATEUR_SAISIE, AUDITEUR
- `status` (string, optionnel) : ACTIF, INACTIF, SUSPENDU

**Réponse succès** (200) :
```json
{
  "users": [
    {
      "id": "string",
      "email": "string",
      "nom": "string",
      "prenom": "string",
      "role": "SUPER_ADMIN | ADMIN_REGIONAL | OPERATEUR_SAISIE | AUDITEUR",
      "status": "ACTIF | INACTIF | SUSPENDU",
      "lastLogin": "DateTime",
      "createdAt": "DateTime"
    }
  ]
}
```

---

### POST /api/users

**Description** : Créer un nouvel utilisateur

**Body** :
```json
{
  "email": "string",
  "password": "string",
  "nom": "string",
  "prenom": "string",
  "role": "SUPER_ADMIN | ADMIN_REGIONAL | OPERATEUR_SAISIE | AUDITEUR" (optionnel)
}
```

**Réponse succès** (200) :
```json
{
  "user": { ... },
  "message": "Utilisateur créé avec succès"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Champs obligatoires manquants"
}
```

**Réponse erreur** (409) :
```json
{
  "error": "Cet email est déjà utilisé"
}
```

---

## 🎓 Diplômes

### GET /api/diplomes

**Description** : Récupérer les demandes de diplôme

**Query params** :
- `candidatId` (string, optionnel) : ID du candidat
- `status` (string, optionnel) : EN_ATTENTE, EN_TRAITEMENT, PRET, LIVRE, ANNULEE

**Réponse succès** (200) :
```json
{
  "demandes": [
    {
      "id": "string",
      "examId": "string",
      "resultId": "string",
      "candidatId": "string",
      "dateDemande": "DateTime",
      "status": "EN_ATTENTE | EN_TRAITEMENT | PRET | LIVRE | ANNULEE",
      "adresseLivraison": "string",
      "ville": "string",
      "codePostal": "string",
      "telephone": "string",
      "documents": "string[]",
      "dateLivraison": "DateTime",
      "codeSuivi": "string",
      "createdAt": "DateTime",
      "updatedAt": "DateTime",
      "exam": { ... },
      "result": { ... },
      "candidat": { ... }
    }
  ]
}
```

---

### POST /api/diplomes

**Description** : Créer une nouvelle demande de diplôme

**Body** :
```json
{
  "examId": "string",
  "resultId": "string",
  "candidatId": "string",
  "adresseLivraison": "string",
  "ville": "string",
  "codePostal": "string" (optionnel),
  "telephone": "string"
}
```

**Réponse succès** (200) :
```json
{
  "demande": { ... },
  "message": "Demande de diplôme créée avec succès"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Champs obligatoires manquants"
}
```

---

## 📝 Réclamations

### GET /api/reclamations

**Description** : Récupérer les réclamations

**Query params** :
- `candidatId` (string, optionnel) : ID du candidat
- `statut` (string, optionnel) : EN_ATTENTE, EN_COURS, RESOLUE, REJETEE

**Réponse succès** (200) :
```json
{
  "reclamations": [
    {
      "id": "string",
      "type": "NOTE | DECISION | DIPLOME | AUTRE",
      "candidatId": "string",
      "userId": "string",
      "motif": "string",
      "description": "string",
      "statut": "EN_ATTENTE | EN_COURS | RESOLUE | REJETEE",
      "reponse": "string",
      "date": "DateTime",
      "createdAt": "DateTime",
      "updatedAt": "DateTime",
      "candidat": { ... },
      "user": { ... }
    }
  ]
}
```

---

### POST /api/reclamations

**Description** : Créer une nouvelle réclamation

**Body** :
```json
{
  "type": "NOTE | DECISION | DIPLOME | AUTRE",
  "candidatId": "string",
  "motif": "string",
  "description": "string"
}
```

**Réponse succès** (200) :
```json
{
  "reclamation": { ... },
  "message": "Réclamation créée avec succès"
}
```

**Réponse erreur** (400) :
```json
{
  "error": "Champs obligatoires manquants"
}
```

---

## 🔒 Sécurité

- Tous les mots de passe sont hachés avec bcrypt avant stockage
- Les logs d'audit sont créés automatiquement pour les actions sensibles
- Les codes de vérification sont générés de manière unique
- Les codes de suivi des diplômes sont générés de manière unique

---

## 📝 Notes

- Toutes les API retournent des réponses JSON
- Les erreurs sont retournées avec un code HTTP approprié
- Les dates sont au format ISO 8601
- Les ID sont des CUIDs (Collision-resistant Unique Identifiers)
- La base de données utilisée est PostgreSQL via Prisma ORM

---

## 🚀 Utilisation

Exemple avec fetch :

```javascript
// Connexion
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123'
  })
})
const data = await response.json()
```

```javascript
// Consulter un candidat
const response = await fetch('/api/candidats?matricule=2025-BAC-A-001')
const data = await response.json()
```
