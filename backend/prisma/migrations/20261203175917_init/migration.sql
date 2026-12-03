-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('SUPER_ADMIN', 'ADMIN_REGIONAL', 'OPERATEUR_SAISIE', 'AUDITEUR');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACTIF', 'INACTIF', 'SUSPENDU');

-- CreateEnum
CREATE TYPE "ExamType" AS ENUM ('CEPE', 'BEPC', 'BAC', 'CAP', 'CONCOURS');

-- CreateEnum
CREATE TYPE "ExamSession" AS ENUM ('NORMALE', 'RATTRAPAGE');

-- CreateEnum
CREATE TYPE "Decision" AS ENUM ('ADMIS', 'NON_ADMIS', 'AJOURNE');

-- CreateEnum
CREATE TYPE "Mention" AS ENUM ('TRES_BIEN', 'BIEN', 'ASSEZ_BIEN', 'PASSABLE', 'INSUFFISANT');

-- CreateEnum
CREATE TYPE "PublicationStatus" AS ENUM ('PROGRAMMEE', 'PUBLIEE', 'ANNULEE', 'EN_ATTENTE');

-- CreateEnum
CREATE TYPE "DemandeStatus" AS ENUM ('EN_ATTENTE', 'EN_TRAITEMENT', 'PRET', 'LIVRE', 'ANNULEE');

-- CreateEnum
CREATE TYPE "ReclamationType" AS ENUM ('NOTE', 'DECISION', 'DIPLOME', 'AUTRE');

-- CreateEnum
CREATE TYPE "ReclamationStatut" AS ENUM ('EN_ATTENTE', 'EN_COURS', 'RESOLUE', 'REJETEE');

-- CreateEnum
CREATE TYPE "ImportStatus" AS ENUM ('EN_COURS', 'VALIDE', 'ERREUR');

-- CreateEnum
CREATE TYPE "AuditAction" AS ENUM ('LOGIN', 'LOGOUT', 'CREATE', 'UPDATE', 'DELETE', 'PUBLISH', 'IMPORT', 'EXPORT', 'VALIDATE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'OPERATEUR_SAISIE',
    "status" "UserStatus" NOT NULL DEFAULT 'ACTIF',
    "lastLogin" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Exam" (
    "id" TEXT NOT NULL,
    "type" "ExamType" NOT NULL,
    "session" "ExamSession" NOT NULL DEFAULT 'NORMALE',
    "year" INTEGER NOT NULL,
    "nom" TEXT NOT NULL,
    "dateDebut" TIMESTAMP(3) NOT NULL,
    "dateFin" TIMESTAMP(3) NOT NULL,
    "datePublication" TIMESTAMP(3),
    "published" BOOLEAN NOT NULL DEFAULT false,
    "moyenneAdmission" DOUBLE PRECISION NOT NULL DEFAULT 10.0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Exam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Matiere" (
    "id" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "coefficient" INTEGER NOT NULL,
    "ordre" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Matiere_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Candidat" (
    "id" TEXT NOT NULL,
    "matricule" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "dateNaissance" TIMESTAMP(3) NOT NULL,
    "sexe" TEXT NOT NULL,
    "centreExamen" TEXT,
    "region" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Candidat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Result" (
    "id" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "candidatId" TEXT NOT NULL,
    "decision" "Decision" NOT NULL,
    "mention" "Mention",
    "moyenne" DOUBLE PRECISION NOT NULL,
    "rang" INTEGER,
    "codeVerification" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Result_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Note" (
    "id" TEXT NOT NULL,
    "resultId" TEXT NOT NULL,
    "matiereId" TEXT NOT NULL,
    "valeur" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Note_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Centre" (
    "id" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "localisation" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "typeExamen" "ExamType" NOT NULL,
    "capacite" INTEGER NOT NULL,
    "presidentId" TEXT,
    "statut" TEXT NOT NULL DEFAULT 'actif',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Centre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "President" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "grade" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "centreActuel" TEXT,
    "statut" TEXT NOT NULL DEFAULT 'disponible',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "President_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Affectation" (
    "id" TEXT NOT NULL,
    "presidentId" TEXT NOT NULL,
    "centreId" TEXT NOT NULL,
    "session" TEXT NOT NULL,
    "dateDebut" TIMESTAMP(3) NOT NULL,
    "dateFin" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Affectation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Publication" (
    "id" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "datePublication" TIMESTAMP(3) NOT NULL,
    "heurePublication" TEXT NOT NULL,
    "statut" "PublicationStatus" NOT NULL DEFAULT 'PROGRAMMEE',
    "candidats" INTEGER NOT NULL,
    "bloquee" BOOLEAN NOT NULL DEFAULT false,
    "publiePar" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Publication_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DemandeDiplome" (
    "id" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "resultId" TEXT NOT NULL,
    "candidatId" TEXT NOT NULL,
    "dateDemande" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "DemandeStatus" NOT NULL DEFAULT 'EN_ATTENTE',
    "adresseLivraison" TEXT NOT NULL,
    "ville" TEXT NOT NULL,
    "codePostal" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "documents" TEXT[],
    "dateLivraison" TIMESTAMP(3),
    "codeSuivi" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DemandeDiplome_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reclamation" (
    "id" TEXT NOT NULL,
    "type" "ReclamationType" NOT NULL,
    "candidatId" TEXT NOT NULL,
    "userId" TEXT,
    "motif" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "statut" "ReclamationStatut" NOT NULL DEFAULT 'EN_ATTENTE',
    "reponse" TEXT,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Reclamation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResultImport" (
    "id" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "nomFichier" TEXT NOT NULL,
    "lignesTotal" INTEGER NOT NULL,
    "lignesValide" INTEGER NOT NULL,
    "lignesErreur" INTEGER NOT NULL,
    "statut" "ImportStatus" NOT NULL DEFAULT 'EN_COURS',
    "rapport" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResultImport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "action" "AuditAction" NOT NULL,
    "entity" TEXT NOT NULL,
    "entityId" TEXT,
    "details" TEXT,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE INDEX "User_status_idx" ON "User"("status");

-- CreateIndex
CREATE INDEX "Exam_type_idx" ON "Exam"("type");

-- CreateIndex
CREATE INDEX "Exam_year_idx" ON "Exam"("year");

-- CreateIndex
CREATE INDEX "Exam_published_idx" ON "Exam"("published");

-- CreateIndex
CREATE UNIQUE INDEX "Exam_type_session_year_key" ON "Exam"("type", "session", "year");

-- CreateIndex
CREATE INDEX "Matiere_examId_idx" ON "Matiere"("examId");

-- CreateIndex
CREATE UNIQUE INDEX "Candidat_matricule_key" ON "Candidat"("matricule");

-- CreateIndex
CREATE INDEX "Candidat_matricule_idx" ON "Candidat"("matricule");

-- CreateIndex
CREATE INDEX "Candidat_nom_prenom_idx" ON "Candidat"("nom", "prenom");

-- CreateIndex
CREATE UNIQUE INDEX "Result_codeVerification_key" ON "Result"("codeVerification");

-- CreateIndex
CREATE INDEX "Result_examId_idx" ON "Result"("examId");

-- CreateIndex
CREATE INDEX "Result_candidatId_idx" ON "Result"("candidatId");

-- CreateIndex
CREATE INDEX "Result_codeVerification_idx" ON "Result"("codeVerification");

-- CreateIndex
CREATE INDEX "Result_decision_idx" ON "Result"("decision");

-- CreateIndex
CREATE UNIQUE INDEX "Result_examId_candidatId_key" ON "Result"("examId", "candidatId");

-- CreateIndex
CREATE INDEX "Note_resultId_idx" ON "Note"("resultId");

-- CreateIndex
CREATE INDEX "Note_matiereId_idx" ON "Note"("matiereId");

-- CreateIndex
CREATE UNIQUE INDEX "Note_resultId_matiereId_key" ON "Note"("resultId", "matiereId");

-- CreateIndex
CREATE UNIQUE INDEX "Centre_numero_key" ON "Centre"("numero");

-- CreateIndex
CREATE INDEX "Centre_region_idx" ON "Centre"("region");

-- CreateIndex
CREATE INDEX "Centre_typeExamen_idx" ON "Centre"("typeExamen");

-- CreateIndex
CREATE INDEX "President_region_idx" ON "President"("region");

-- CreateIndex
CREATE INDEX "President_statut_idx" ON "President"("statut");

-- CreateIndex
CREATE INDEX "Affectation_presidentId_idx" ON "Affectation"("presidentId");

-- CreateIndex
CREATE INDEX "Affectation_centreId_idx" ON "Affectation"("centreId");

-- CreateIndex
CREATE INDEX "Affectation_session_idx" ON "Affectation"("session");

-- CreateIndex
CREATE INDEX "Publication_examId_idx" ON "Publication"("examId");

-- CreateIndex
CREATE INDEX "Publication_statut_idx" ON "Publication"("statut");

-- CreateIndex
CREATE INDEX "Publication_datePublication_idx" ON "Publication"("datePublication");

-- CreateIndex
CREATE UNIQUE INDEX "DemandeDiplome_codeSuivi_key" ON "DemandeDiplome"("codeSuivi");

-- CreateIndex
CREATE INDEX "DemandeDiplome_candidatId_idx" ON "DemandeDiplome"("candidatId");

-- CreateIndex
CREATE INDEX "DemandeDiplome_status_idx" ON "DemandeDiplome"("status");

-- CreateIndex
CREATE INDEX "DemandeDiplome_codeSuivi_idx" ON "DemandeDiplome"("codeSuivi");

-- CreateIndex
CREATE INDEX "Reclamation_candidatId_idx" ON "Reclamation"("candidatId");

-- CreateIndex
CREATE INDEX "Reclamation_statut_idx" ON "Reclamation"("statut");

-- CreateIndex
CREATE INDEX "Reclamation_date_idx" ON "Reclamation"("date");

-- CreateIndex
CREATE INDEX "ResultImport_examId_idx" ON "ResultImport"("examId");

-- CreateIndex
CREATE INDEX "ResultImport_userId_idx" ON "ResultImport"("userId");

-- CreateIndex
CREATE INDEX "ResultImport_statut_idx" ON "ResultImport"("statut");

-- CreateIndex
CREATE INDEX "AuditLog_userId_idx" ON "AuditLog"("userId");

-- CreateIndex
CREATE INDEX "AuditLog_action_idx" ON "AuditLog"("action");

-- CreateIndex
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");

-- AddForeignKey
ALTER TABLE "Matiere" ADD CONSTRAINT "Matiere_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Result" ADD CONSTRAINT "Result_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Result" ADD CONSTRAINT "Result_candidatId_fkey" FOREIGN KEY ("candidatId") REFERENCES "Candidat"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Note" ADD CONSTRAINT "Note_resultId_fkey" FOREIGN KEY ("resultId") REFERENCES "Result"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Note" ADD CONSTRAINT "Note_matiereId_fkey" FOREIGN KEY ("matiereId") REFERENCES "Matiere"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Centre" ADD CONSTRAINT "Centre_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Affectation" ADD CONSTRAINT "Affectation_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Affectation" ADD CONSTRAINT "Affectation_centreId_fkey" FOREIGN KEY ("centreId") REFERENCES "Centre"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Publication" ADD CONSTRAINT "Publication_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DemandeDiplome" ADD CONSTRAINT "DemandeDiplome_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DemandeDiplome" ADD CONSTRAINT "DemandeDiplome_resultId_fkey" FOREIGN KEY ("resultId") REFERENCES "Result"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DemandeDiplome" ADD CONSTRAINT "DemandeDiplome_candidatId_fkey" FOREIGN KEY ("candidatId") REFERENCES "Candidat"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reclamation" ADD CONSTRAINT "Reclamation_candidatId_fkey" FOREIGN KEY ("candidatId") REFERENCES "Candidat"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reclamation" ADD CONSTRAINT "Reclamation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ResultImport" ADD CONSTRAINT "ResultImport_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ResultImport" ADD CONSTRAINT "ResultImport_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
