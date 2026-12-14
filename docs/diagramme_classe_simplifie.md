@startuml
skinparam classAttributeIconSize 0
skinparam classIconSize 0

' ===== ÉNUMÉRATIONS ======

enum UserRole {
  ADMINISTRATEUR
  AGENT_SAISIE
  CANDIDAT
}

enum UserStatus {
  ACTIF
  INACTIF
  SUSPENDU
}

enum ExamType {
  CEPE
  BEPC
  BAC
  CAP
  CONCOURS
}

enum ExamSession {
  NORMALE
  RATTRAPAGE
}

enum ResultatDecision {
  ADMIS
  AJOURNE
  REFUSE
}

enum Mention {
  TRES_BIEN
  BIEN
  ASSEZ_BIEN
  PASSABLE
  INSUFFISANT
}

enum StatutReclamation {
  EN_ATTENTE
  EN_COURS
  RESOLU
  REJETE
}

enum StatutDiplome {
  EN_ATTENTE
  EN_PREPARATION
  EXPEDIE
  LIVRE
}

' ===== CLASSES PRINCIPALES ======

class User {
  + id: String (PK)
  + email: String (unique)
  + password: String
  + nom: String
  + prenom: String
  + role: UserRole
  + status: UserStatus
  + createdAt: DateTime
  + updatedAt: DateTime
  + login()
  + logout()
  + updatePassword()
}

class Candidat {
  + matricule: String (unique)
  + dateNaissance: Date
  + sexe: String
  + centreExamen: String
  + telephone: String
  + voirResultats()
  + demanderDiplome()
  + creerReclamation()
}

class AgentSaisie {
  + numeroMatricule: String
  + region: String
  + importerNotes()
  + validerResultats()
  + signalerErreur()
}

class Administrateur {
  + fonction: String
  + region: String
  + creerSession()
  + publierResultats()
  + gererUtilisateurs()
}

class Exam {
  + id: String (PK)
  + type: ExamType
  + session: ExamSession
  + annee: Int
  + nom: String
  + dateDebut: Date
  + dateFin: Date
  + datePublication: Date
  + publie: Boolean
  + seuilAdmission: Float
  + ajouterMatiere()
  + definirSeuil()
  + publier()
}

class Matiere {
  + id: String (PK)
  + nom: String
  + coefficient: Int
  + ordre: Int
}

class Resultat {
  + id: String (PK)
  + codeVerification: String (unique)
  + decision: ResultatDecision
  + mention: Mention
  + moyenne: Float
  + rang: Int
  + calculerMoyenne()
  + genererCodeVerification()
}

class Note {
  + id: String (PK)
  + valeur: Float
  + noteMax: Float
}

class Reclamation {
  + id: String (PK)
  + type: String
  + motif: String
  + description: String
  + statut: StatutReclamation
  + soumettre()
  + traiter()
}

class DemandeDiplome {
  + id: String (PK)
  + codeSuivi: String (unique)
  + adresse: String
  + ville: String
  + telephone: String
  + statut: StatutDiplome
  + demander()
  + suivre()
}

' ===== RELATIONS ======

User <|-- Candidat
User <|-- AgentSaisie
User <|-- Administrateur

Exam "1" --> "*" Matiere : contient
Exam "1" --> "*" Resultat : a
Candidat "1" --> "*" Resultat : obtient
Resultat "1" --> "*" Note : compose
Candidat "1" --> "*" Reclamation : fait
Candidat "1" --> "*" DemandeDiplome : demande
Administrateur "1" --> "*" Exam : organise
AgentSaisie "1" --> "*" Resultat : saisit

@enduml
