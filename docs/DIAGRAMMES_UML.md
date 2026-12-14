# DIAGRAMMES UML - EXAMNATION

Ce document contient les diagrammes UML de la plateforme ExamNation selon les normes UML 2.0.

---

## 1. DIAGRAMME DE CAS D'UTILISATION GÉNÉRAL

```mermaid
graph TB
    %% Acteurs
    Candidat[Candidat]
    Administrateur[Administrateur]
    AgentSaisie[Agent de Saisie]
    Systeme((ExamNation System))

    %% Cas d'utilisation Candidat
    ConsulterResultats(Consulter Résultats)
    VerifierResultat(Vérifier Authenticité)
    DemanderDiplome(Demander Diplôme)
    SuivreDossier(Suivre Dossier)
    FaireReclamation(Faire Réclamation)
    VoirStatistiques(Voir Statistiques Publiques)
    SimulerMoyenne(Simuler Moyenne)
    VoirPalmares(Voir Palmarès)
    ChoisirMatiere(Choisir Matières Second Tour)
    RecommandationOrientation(Obtenir Recommandations Orientation)

    %% Cas d'utilisation Administrateur
    AuthentifierAdmin(Authentifier)
    CreerSession(Créer Session d'Examen)
    ConfigurerSession(Configurer Session)
    ImporterNotes(Importer Notes)
    ValiderNotes(Valider Notes)
    PublierSession(Publier Session)
    TraiterReclamations(Traiter Réclamations)
    TraiterDiplomes(Traiter Demandes Diplômes)
    CreerUtilisateur(Créer Utilisateur)
    ModifierRole(Modifier Rôle)
    ResetPassword(Réinitialiser Mot de Passe)
    DesactiverCompte(Désactiver Compte)
    AffecterPresident(Affecter Président)
    VoirStatsAdmin(Voir Statistiques Admin)
    ConfigurerSysteme(Configurer Système)
    VoirAudit(Voir Audit Logs)

    %% Cas d'utilisation Agent de Saisie
    AuthentifierAgent(Authentifier)
    ChoisirSession(Choisir Session)
    SaisirNotes(Saisir Notes)
    ImporterFichier(Importer Fichier)
    CorrigerLignes(Corriger Lignes Rejetées)
    VerifierAperçu(Vérifier Aperçu)
    ValiderResultats(Valider Résultats)
    SignalerErreur(Signaler Erreur)
    SeDeconnecter(Se Déconnecter)

    %% Relations Candidat
    Candidat --> ConsulterResultats
    Candidat --> VerifierResultat
    Candidat --> DemanderDiplome
    Candidat --> SuivreDossier
    Candidat --> FaireReclamation
    Candidat --> VoirStatistiques
    Candidat --> SimulerMoyenne
    Candidat --> VoirPalmares
    Candidat --> ChoisirMatiere
    Candidat --> RecommandationOrientation

    %% Relations Administrateur
    Administrateur --> AuthentifierAdmin
    Administrateur --> CreerSession
    Administrateur --> ConfigurerSession
    Administrateur --> ImporterNotes
    Administrateur --> ValiderNotes
    Administrateur --> PublierSession
    Administrateur --> TraiterReclamations
    Administrateur --> TraiterDiplomes
    Administrateur --> CreerUtilisateur
    Administrateur --> ModifierRole
    Administrateur --> ResetPassword
    Administrateur --> DesactiverCompte
    Administrateur --> AffecterPresident
    Administrateur --> VoirStatsAdmin
    Administrateur --> ConfigurerSysteme
    Administrateur --> VoirAudit

    %% Relations Agent de Saisie
    AgentSaisie --> AuthentifierAgent
    AgentSaisie --> ChoisirSession
    AgentSaisie --> SaisirNotes
    AgentSaisie --> ImporterFichier
    AgentSaisie --> CorrigerLignes
    AgentSaisie --> VerifierAperçu
    AgentSaisie --> ValiderResultats
    AgentSaisie --> SignalerErreur
    AgentSaisie --> SeDeconnecter

    %% Relations d'extension et inclusion
    ConsulterResultats -.-> VerifierResultat : <<extend>>
    DemanderDiplome -.-> SuivreDossier : <<include>>
    FaireReclamation -.-> SuivreDossier : <<include>>
    ImporterNotes -.-> ValiderNotes : <<include>>
    CreerSession -.-> ConfigurerSession : <<include>>
    SaisirNotes -.-> ValiderResultats : <<include>>
    ImporterFichier -.-> CorrigerLignes : <<include>>
    VerifierAperçu -.-> ValiderResultats : <<include>>
```

---

## 2. DIAGRAMME DE CAS D'UTILISATION - CANDIDAT

```mermaid
graph TB
    %% Acteur
    Candidat[Candidat]

    %% Cas d'utilisation
    UC1(Consulter Résultats)
    UC2(Vérifier Authenticité)
    UC3(Demander Diplôme)
    UC4(Suivre Dossier)
    UC5(Faire Réclamation)
    UC6(Voir Statistiques Publiques)
    UC7(Simuler Moyenne)
    UC8(Voir Palmarès)
    UC9(Choisir Matières Second Tour)
    UC10(Obtenir Recommandations Orientation)

    %% Relations
    Candidat --> UC1
    Candidat --> UC2
    Candidat --> UC3
    Candidat --> UC4
    Candidat --> UC5
    Candidat --> UC6
    Candidat --> UC7
    Candidat --> UC8
    Candidat --> UC9
    Candidat --> UC10

    %% Relations d'extension/inclusion
    UC1 -.-> UC2 : <<extend>>
    UC3 -.-> UC4 : <<include>>
    UC5 -.-> UC4 : <<include>>

    %% Sous-cas d'utilisation
    UC1 --> UC1_1(Saisir Matricule)
    UC1 --> UC1_2(Sélectionner Examen)
    UC1 --> UC1_3(Afficher Résultat)
    UC1 --> UC1_4(Télécharger PDF)

    UC3 --> UC3_1(Sélectionner Examen)
    UC3 --> UC3_2(Uploader Documents)
    UC3 --> UC3_3(Informations Livraison)
    UC3 --> UC3_4(Confirmer Demande)

    UC5 --> UC5_1(Sélectionner Type)
    UC5 --> UC5_2(Décrire Problème)
    UC5 --> UC5_3(Soumettre Réclamation)
```

---

## 3. DIAGRAMME DE CAS D'UTILISATION - ADMINISTRATEUR

```mermaid
graph TB
    %% Acteur
    Administrateur[Administrateur]

    %% Cas d'utilisation
    UC1(Authentifier)
    UC2(Créer Session d'Examen)
    UC3(Configurer Session)
    UC4(Importer Notes)
    UC5(Valider Notes)
    UC6(Publier Session)
    UC7(Traiter Réclamations)
    UC8(Traiter Demandes Diplômes)
    UC9(Créer Utilisateur)
    UC10(Modifier Rôle)
    UC11(Réinitialiser Mot de Passe)
    UC12(Désactiver Compte)
    UC13(Affecter Président)
    UC14(Voir Statistiques Admin)
    UC15(Configurer Système)
    UC16(Voir Audit Logs)

    %% Relations
    Administrateur --> UC1
    Administrateur --> UC2
    Administrateur --> UC3
    Administrateur --> UC4
    Administrateur --> UC5
    Administrateur --> UC6
    Administrateur --> UC7
    Administrateur --> UC8
    Administrateur --> UC9
    Administrateur --> UC10
    Administrateur --> UC11
    Administrateur --> UC12
    Administrateur --> UC13
    Administrateur --> UC14
    Administrateur --> UC15
    Administrateur --> UC16

    %% Relations d'extension/inclusion
    UC2 -.-> UC3 : <<include>>
    UC4 -.-> UC5 : <<include>>
    UC9 -.-> UC10 : <<extend>>
    UC9 -.-> UC11 : <<extend>>
    UC9 -.-> UC12 : <<extend>>

    %% Sous-cas d'utilisation
    UC2 --> UC2_1(Sélectionner Type Examen)
    UC2 --> UC2_2(Définir Dates)
    UC2 --> UC2_3(Définir Statut)
    UC2 --> UC2_4(Confirmer Création)

    UC3 --> UC3_1(Ajouter Matière)
    UC3 --> UC2_2(Définir Coefficient)
    UC3 --> UC3_3(Définir Moyenne Admission)

    UC4 --> UC4_1(Uploader Fichier)
    UC4 --> UC4_2(Valider Format)
    UC4 --> UC4_3(Contrôler Données)

    UC9 --> UC9_1(Saisir Informations)
    UC9 --> UC9_2(Sélectionner Rôle)
    UC9 --> UC9_3(Définir Mot de Passe)
    UC9 --> UC9_4(Valider Création)
```

---

## 4. DIAGRAMME DE CAS D'UTILISATION - AGENT DE SAISIE

```mermaid
graph TB
    %% Acteur
    AgentSaisie[Agent de Saisie]

    %% Cas d'utilisation
    UC1(Authentifier)
    UC2(Choisir Session)
    UC3(Saisir Notes)
    UC4(Importer Fichier)
    UC5(Corriger Lignes Rejetées)
    UC6(Vérifier Aperçu)
    UC7(Valider Résultats)
    UC8(Signaler Erreur)
    UC9(Se Déconnecter)

    %% Relations
    AgentSaisie --> UC1
    AgentSaisie --> UC2
    AgentSaisie --> UC3
    AgentSaisie --> UC4
    AgentSaisie --> UC5
    AgentSaisie --> UC6
    AgentSaisie --> UC7
    AgentSaisie --> UC8
    AgentSaisie --> UC9

    %% Relations d'extension/inclusion
    UC3 -.-> UC7 : <<include>>
    UC4 -.-> UC5 : <<include>>
    UC6 -.-> UC7 : <<include>>

    %% Sous-cas d'utilisation
    UC3 --> UC3_1(Sélectionner Candidat)
    UC3 --> UC3_2(Saisir Notes par Matière)
    UC3 --> UC3_3(Enregistrer)

    UC4 --> UC4_1(Uploader Fichier)
    UC4 --> UC4_2(Voir Rapport Validation)
    UC4 --> UC4_3(Valider Import)

    UC5 --> UC5_1(Voir Erreurs)
    UC5 --> UC5_2(Corriger Données)
    UC5 --> UC5_3(Revalider)

    UC6 --> UC6_1(Voir Statistiques)
    UC6 --> UC6_2(Voir Aperçu Résultats)
    UC6 --> UC6_3(Confirmer Validation)
```

---

## 5. DIAGRAMME DE CLASSES

```mermaid
classDiagram
    %% Entité User
    class User {
        -id: Long
        -email: String
        -password: String
        -nom: String
        -prenom: String
        -role: Role
        -status: String
        -lastLogin: DateTime
        +modifierRole(role: Role): void
        +resetPassword(): void
        +activer(): void
        +desactiver(): void
    }

    %% Enum Role
    class Role {
        <<enumeration>>
        SUPER_ADMIN
        ADMIN_REGIONAL
        OPERATEUR_SAISIE
        AUDITEUR
    }

    %% Entité Exam
    class Exam {
        -id: Long
        -type: String
        -sessionType: String
        -year: Integer
        -startDate: Date
        -endDate: Date
        -status: String
        +activer(): void
        +desactiver(): void
        +publier(): void
    }

    %% Entité Matiere
    class Matiere {
        -id: Long
        -nom: String
        -coefficient: Integer
        -ordre: Integer
        +modifierCoefficient(coef: Integer): void
    }

    %% Entité Candidat
    class Candidat {
        -id: Long
        -matricule: String
        -nom: String
        -prenom: String
        -dateNaissance: Date
        -sexe: String
        -centre: String
        +getResultats(): List~Result~
    }

    %% Entité Result
    class Result {
        -id: Long
        -decision: String
        -mention: String
        -moyenne: Float
        -rang: Integer
        -codeVerification: String
        +calculerMoyenne(): Float
        +determinerMention(): String
        +determinerDecision(): String
        +verifier(code: String): Boolean
    }

    %% Entité Note
    class Note {
        -id: Long
        -valeur: Float
        +calculerNotePonderee(): Float
    }

    %% Entité Centre
    class Centre {
        -id: Long
        -numero: String
        -nom: String
        -localisation: String
        -region: String
        -typeExamen: String
        -capacite: Integer
        +ajouter(): void
        +modifier(): void
        +supprimer(): void
    }

    %% Entité President
    class President {
        -id: Long
        -nom: String
        -prenom: String
        -telephone: String
        -email: String
        -grade: String
        -region: String
        -statut: String
    }

    %% Entité Affectation
    class Affectation {
        -id: Long
        -dateDebut: Date
        -dateFin: Date
        +affecter(): void
    }

    %% Entité Publication
    class Publication {
        -id: Long
        -datePublication: DateTime
        -statut: String
        -candidatsCount: Integer
        +programmer(date: DateTime): void
        +publier(): void
        +bloquer(): void
    }

    %% Entité DemandeDiplome
    class DemandeDiplome {
        -id: Long
        -dateDemande: Date
        -statut: String
        -adresseLivraison: String
        -codeSuivi: String
        +modifierStatut(statut: String): void
        +suivre(): Statut
    }

    %% Entité Reclamation
    class Reclamation {
        -id: Long
        -type: String
        -motif: String
        -description: String
        -statut: String
        -date: Date
        +repondre(reponse: String): void
        +traiter(): void
    }

    %% Entité ResultImport
    class ResultImport {
        -id: Long
        -nomFichier: String
        -dateImport: Date
        -statut: String
        -totalLignes: Integer
        -lignesValides: Integer
        -lignesErreurs: Integer
        +valider(): void
        +genererRapport(): Rapport
    }

    %% Entité AuditLog
    class AuditLog {
        -id: Long
        -date: DateTime
        -utilisateur: User
        -action: String
        -entite: String
        -details: String
        +loguer(): void
    }

    %% Relations
    User "1" -- "*" Exam : gère
    User "1" -- "*" Reclamation : traite
    User "1" -- "*" DemandeDiplome : traite
    User "1" -- "*" AuditLog : effectue

    Exam "1" -- "*" Matiere : contient
    Exam "1" -- "*" Result : a
    Exam "1" -- "*" Publication : a

    Matiere "1" -- "*" Note : concerne

    Candidat "1" -- "*" Result : possède
    Result "1" -- "*" Note : a

    Centre "1" -- "*" Result : héberge
    Centre "1" -- "*" Affectation : a

    President "1" -- "*" Affectation : a

    Reclamation "1" -- "1" Result : concerne
    DemandeDiplome "1" -- "1" Result : concerne
    ResultImport "1" -- "1" Exam : importe
```

---

## 6. DIAGRAMME DE SÉQUENCE - CONSULTATION DES RÉSULTATS

```mermaid
sequenceDiagram
    actor Candidat
    participant PageConsultation
    participant Systeme
    participant BaseDonnees

    Candidat->>PageConsultation: Saisit matricule et sélectionne examen
    PageConsultation->>Systeme: Demande de recherche (matricule, examen)
    Systeme->>BaseDonnees: Recherche candidat
    BaseDonnees-->>Systeme: Informations candidat
    Systeme->>BaseDonnees: Recherche résultats
    BaseDonnees-->>Systeme: Résultats avec notes
    Systeme->>Systeme: Calcule moyenne et mention
    Systeme->>Systeme: Génère code de vérification
    Systeme-->>PageConsultation: Affiche résultats
    PageConsultation-->>Candidat: Affiche résultats complets

    alt Candidat veut télécharger PDF
        Candidat->>PageConsultation: Clique sur "Télécharger PDF"
        PageConsultation->>Systeme: Demande génération PDF
        Systeme->>Systeme: Génère PDF
        Systeme-->>PageConsultation: Fichier PDF
        PageConsultation-->>Candidat: Télécharge PDF
    end
```

---

## 7. DIAGRAMME DE SÉQUENCE - AUTHENTIFICATION ADMIN

```mermaid
sequenceDiagram
    actor Administrateur
    participant PageLogin
    participant Systeme
    participant BaseDonnees

    Administrateur->>PageLogin: Saisit email et mot de passe
    PageLogin->>Systeme: Soumet formulaire
    Systeme->>BaseDonnées: Vérifie identifiants
    BaseDonnées-->>Systeme: Utilisateur trouvé

    alt Identifiants valides
        Systeme->>Systeme: Vérifie statut compte
        Systeme->>BaseDonnées: Met à jour dernière connexion
        Systeme->>Systeme: Crée session
        Systeme-->>PageLogin: Redirection vers dashboard
        PageLogin-->>Administrateur: Affiche tableau de bord
    else Identifiants invalides
        Systeme-->>PageLogin: Erreur "Identifiants invalides"
        PageLogin-->>Administrateur: Affiche message d'erreur
    end
```

---

## 8. DIAGRAMME DE SÉQUENCE - CRÉATION DE SESSION

```mermaid
sequenceDiagram
    actor Administrateur
    participant PageSessions
    participant Systeme
    participant BaseDonnees

    Administrateur->>PageSessions: Clique "Nouvelle Session"
    PageSessions-->>Administrateur: Affiche formulaire
    Administrateur->>PageSessions: Remplit formulaire (examen, dates, statut)
    PageSessions->>Systeme: Soumet création session
    Systeme->>BaseDonnées: Vérifie unicité session
    BaseDonnées-->>Systeme: Session unique

    alt Validation réussie
        Systeme->>BaseDonnées: Crée session
        Systeme->>BaseDonnées: Crée matières par défaut
        Systeme-->>PageSessions: Confirmation création
        PageSessions-->>Administrateur: Affiche session dans liste
    else Validation échoue
        Systeme-->>PageSessions: Erreur "Session existe déjà"
        PageSessions-->>Administrateur: Affiche message d'erreur
    end
```

---

## 9. DIAGRAMME DE SÉQUENCE - IMPORT DE NOTES

```mermaid
sequenceDiagram
    actor AgentSaisie
    participant PageImport
    participant Systeme
    participant BaseDonnees

    AgentSaisie->>PageImport: Sélectionne session et fichier
    PageImport->>Systeme: Upload fichier
    Systeme->>Systeme: Valide format fichier
    Systeme->>Systeme: Parse fichier
    Systeme->>BaseDonnées: Vérifie candidats
    BaseDonnées-->>Systeme: Candidats valides
    Systeme->>Systeme: Valide notes (0-20)
    Systeme->>Systeme: Génère rapport validation
    Systeme-->>PageImport: Affiche rapport

    alt Erreurs détectées
        AgentSaisie->>PageImport: Clique "Corriger lignes"
        PageSessions-->>AgentSaisie: Affiche formulaire correction
        AgentSaisie->>PageSessions: Corrige données
        PageSessions->>Systeme: Soumet corrections
        Systeme->>BaseDonnées: Met à jour notes
        Systeme-->>PageSessions: Confirmation
    end

    AgentSaisie->>PageImport: Clique "Valider import"
    PageImport->>Systeme: Demande validation finale
    Systeme->>BaseDonnées: Enregistre notes
    Systeme-->>PageImport: Import validé
    PageImport-->>AgentSaisie: Confirmation
```

---

## 10. DIAGRAMME DE SÉQUENCE - DEMANDE DE DIPLÔME

```mermaid
sequenceDiagram
    actor Candidat
    participant PageDiplome
    participant Systeme
    participant BaseDonnees

    Candidat->>PageDiplome: Accède page demande diplôme
    PageDiplome-->>Candidat: Affiche formulaire
    Candidat->>PageDiplome: Remplit formulaire (examen, documents, adresse)
    PageDiplome->>Systeme: Soumet demande
    Systeme->>BaseDonnées: Vérifie résultat admis
    BaseDonnées-->>Systeme: Résultat admis confirmé
    Systeme->>BaseDonnées: Crée demande diplôme
    Systeme->>Systeme: Génère code de suivi
    Systeme-->>PageDiplome: Confirmation avec code
    PageDiplome-->>Candidat: Affiche confirmation et code de suivi

    par Candidat suit dossier
        Candidat->>PageDiplome: Saisit code de suivi
        PageDiplome->>BaseDonnées: Recherche demande
        BaseDonnées-->>PageDiplome: Statut actuel
        PageDiplome-->>Candidat: Affiche statut et timeline
    end
```

---

## 11. DIAGRAMME DE SÉQUENCE - TRAITEMENT RÉCLAMATION

```mermaid
sequenceDiagram
    actor Candidat
    actor Administrateur
    participant PageReclamation
    participant Systeme
    participant BaseDonnees

    Candidat->>PageReclamation: Soumet réclamation
    PageReclamation->>Systeme: Enregistre réclamation
    Systeme->>BaseDonnées: Crée réclamation
    Systeme-->>PageReclamation: Confirmation
    PageReclamation-->>Candidat: Code de suivi

    par Administrateur traite
        Administrateur->>PageReclamation: Accède liste réclamations
        PageReclamation->>BaseDonnées: Liste réclamations en attente
        BaseDonnées-->>PageReclamation: Affiche liste
        Administrateur->>PageReclamation: Sélectionne réclamation
        PageReclamation-->>Administrateur: Affiche détails
        Administrateur->>PageReclamation: Rédige réponse
        PageReclamation->>Systeme: Soumet réponse
        Systeme->>BaseDonnées: Met à jour statut réclamation
        Systeme->>Systeme: Envoie notification candidat
        Systeme-->>PageReclamation: Confirmation
    end
```

---

## 12. DIAGRAMME DE SÉQUENCE - PUBLICATION DE SESSION

```mermaid
sequenceDiagram
    actor Administrateur
    participant PagePublications
    participant Systeme
    participant BaseDonnees

    Administrateur->>PagePublications: Accède page publications
    PagePublications->>BaseDonnées: Liste sessions à publier
    BaseDonnées-->>PagePublications: Affiche liste
    Administrateur->>PagePublications: Sélectionne session
    PagePublications-->>Administrateur: Affiche détails session
    Administrateur->>PagePublications: Clique "Publier"
    PagePublications->>Systeme: Demande publication
    Systeme->>BaseDonnées: Vérifie résultats validés
    BaseDonnées-->>Systeme: Résultats validés

    alt Résultats prêts
        Systeme->>BaseDonnées: Met à jour statut session
        Systeme->>BaseDonnées: Met à jour publication
        Systeme->>Systeme: Génère codes vérification
        Systeme->>Systeme: Envoie notifications
        Systeme-->>PagePublications: Publication réussie
        PagePublications-->>Administrateur: Confirmation
    else Résultats non prêts
        Systeme-->>PagePublications: Erreur "Résultats non validés"
        PagePublications-->>Administrateur: Message d'erreur
    end
```

---

## 13. DIAGRAMME DE SÉQUENCE - CRÉATION UTILISATEUR

```mermaid
sequenceDiagram
    actor Administrateur
    participant PageUtilisateurs
    participant Systeme
    participant BaseDonnees

    Administrateur->>PageUtilisateurs: Clique "Nouvel Utilisateur"
    PageUtilisateurs-->>Administrateur: Affiche formulaire
    Administrateur->>PageUtilisateurs: Remplit formulaire (nom, email, rôle, mot de passe)
    PageUtilisateurs->>Systeme: Soumet création
    Systeme->>Systeme: Valide données
    Systeme->>BaseDonnées: Vérifie email unique
    BaseDonnées-->>Systeme: Email unique

    alt Validation réussie
        Systeme->>Systeme: Hash mot de passe
        Systeme->>BaseDonnées: Crée utilisateur
        Systeme->>BaseDonnées: Enregistre audit log
        Systeme-->>PageUtilisateurs: Confirmation création
        PageUtilisateurs-->>Administrateur: Affiche utilisateur dans liste
    else Validation échoue
        Systeme-->>PageUtilisateurs: Erreur validation
        PageUtilisateurs-->>Administrateur: Affiche message d'erreur
    end
```

---

## 14. DIAGRAMME DE SÉQUENCE - SIGNALEMENT ERREUR APRES PUBLICATION

```mermaid
sequenceDiagram
    actor AgentSaisie
    actor Administrateur
    participant PageErreurs
    participant Systeme
    participant BaseDonnees

    AgentSaisie->>PageErreurs: Remplit formulaire signalement
    PageErreurs->>Systeme: Soumet signalement
    Systeme->>BaseDonnées: Crée signalement
    Systeme->>BaseDonnées: Enregistre audit log
    Systeme->>Systeme: Notifie administrateur
    Systeme-->>PageErreurs: Confirmation avec code
    PageErreurs-->>AgentSaisie: Affiche confirmation

    par Administrateur traite
        Administrateur->>PageErreurs: Accède liste signalements
        PageErreurs->>BaseDonnées: Liste signalements
        BaseDonnées-->>PageErreurs: Affiche liste
        Administrateur->>PageErreurs: Sélectionne signalement
        PageErreurs-->>Administrateur: Affiche détails
        Administrateur->>PageErreurs: Traite l'erreur
        PageErreurs->>Systeme: Met à jour signalement
        Systeme->>BaseDonnées: Enregistre modification
        Systeme->>BaseDonnées: Enregistre audit log
        Systeme-->>PageErreurs: Confirmation
    end
```

---

## 15. DIAGRAMME DE SEQUENCE - SAISIE MANUELLE DES NOTES

```mermaid
sequenceDiagram
    actor AgentSaisie
    participant PageSaisie
    participant Systeme
    participant BaseDonnees

    AgentSaisie->>PageSaisie: Sélectionne session et examen
    PageSaisie->>BaseDonnées: Récupère candidats et matières
    BaseDonnées-->>PageSaisie: Affiche tableau de saisie
    AgentSaisie->>PageSaisie: Saisit notes pour un candidat
    PageSaisie->>Systeme: Soumet notes
    Systeme->>Systeme: Valide notes (0-20)
    Systeme->>Systeme: Calcule moyenne
    Systeme->>Systeme: Détermine mention et décision
    Systeme-->>PageSaisie: Affiche résultats calculés

    par Enregistrement
        AgentSaisie->>PageSaisie: Clique "Enregistrer"
        PageSaisie->>Systeme: Demande enregistrement
        Systeme->>BaseDonnées: Enregistre notes
        Systeme->>BaseDonnées: Crée/MAJ résultat
        Systeme-->>PageSaisie: Confirmation
        PageSaisie-->>AgentSaisie: "Notes enregistrées"
    end
```

---

## 16. DIAGRAMME DE SÉQUENCE - VÉRIFICATION D'AUTHENTICITÉ

```mermaid
sequenceDiagram
    actor Candidat
    participant PageVerification
    participant Systeme
    participant BaseDonnees

    Candidat->>PageVerification: Saisit code de vérification
    PageVerification->>Systeme: Demande vérification
    Systeme->>BaseDonnees: Recherche résultat par code
    BaseDonnées-->>Systeme: Résultat trouvé

    alt Code valide
        Systeme->>Systeme: Vérifie authenticité
        Systeme-->>PageVerification: Statut "Authentique"
        PageVerification-->>Candidat: Affiche détails et statut
    else Code invalide
        Systeme-->>PageVerification: Statut "Non authentique"
        PageVerification-->>Candidat: Affiche message d'erreur
    end
```

---

## LÉGENDE DES SYMBOLES UML

### Cas d'Utilisation
- **Acteur** : Représenté par un stickman
- **Cas d'utilisation** : Représenté par une ellipse
- **Association** : Ligne simple entre acteur et cas d'utilisation
- **<<include>>** : Relation d'inclusion (cas inclus obligatoire)
- **<<extend>>** : Relation d'extension (cas optionnel)

### Classes
- **Classe** : Rectangle avec 3 sections (nom, attributs, méthodes)
- **Association** : Ligne simple entre classes
- **Composition** : Losange plein (relation forte)
- **Agrégation** : Losange vide (relation faible)
- **Héritage** : Flèche avec triangle vide
- **Multiplicité** : 1, *, 0..1, 1..*

### Séquence
- **Acteur** : Stickman
- **Objet/Participant** : Rectangle
- **Message** : Flèche horizontale
- **Renvoi** : Flèche pointillée
- **Activation** : Rectangle sur ligne de vie
- **alt/opt/loop** : Fragments combinés

---

## CONCLUSION

Ce document présente l'ensemble des diagrammes UML de la plateforme ExamNation selon les normes UML 2.0. Ces diagrammes couvrent :

1. ✅ Diagramme de cas d'utilisation général
2. ✅ Diagramme de cas d'utilisation détaillé pour chaque acteur (Candidat, Administrateur, Agent de Saisie)
3. ✅ Diagramme de classes complet avec toutes les entités
4. ✅ Diagrammes de séquence pour les principaux scénarios

Ces diagrammes servent de base pour :
- La compréhension du système
- La communication avec les parties prenantes
- La conception technique
- La documentation du projet
