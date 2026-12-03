import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Début du seeding...')

  // Créer l'administrateur
  const hashedPassword = await bcrypt.hash('Steph', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'steph@gmail.com' },
    update: {},
    create: {
      email: 'steph@gmail.com',
      password: hashedPassword,
      nom: 'Admin',
      prenom: 'Steph',
      role: 'SUPER_ADMIN',
      status: 'ACTIF',
    },
  })
  console.log('✅ Administrateur créé:', admin.email)

  // Créer quelques présidents
  const president1 = await prisma.president.create({
    data: {
      nom: 'NGUEMA',
      prenom: 'Jean-Baptiste',
      telephone: '+236 72 00 11 22',
      email: 'jb.nguema@education.cf',
      grade: 'Inspecteur General',
      region: 'Bangui',
      statut: 'disponible',
    },
  })

  const president2 = await prisma.president.create({
    data: {
      nom: 'KOLINGBA',
      prenom: 'Marie',
      telephone: '+236 72 33 44 55',
      email: 'm.kolingba@education.cf',
      grade: 'Inspecteur',
      region: 'Ombella-M\'Poko',
      statut: 'disponible',
    },
  })
  console.log('✅ Présidents créés')

  // Créer un examen
  const exam = await prisma.exam.create({
    data: {
      type: 'BAC',
      session: 'NORMALE',
      year: 2025,
      nom: 'Baccalauréat 2025 - Session Normale',
      dateDebut: new Date('2025-06-01'),
      dateFin: new Date('2025-06-30'),
      datePublication: new Date('2025-07-15'),
      published: false,
      moyenneAdmission: 10.0,
    },
  })
  console.log('✅ Examen créé:', exam.nom)

  // Créer des matières
  const matieres = await Promise.all([
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'Mathématiques', coefficient: 5, ordre: 1 },
    }),
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'Physique-Chimie', coefficient: 4, ordre: 2 },
    }),
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'SVT', coefficient: 3, ordre: 3 },
    }),
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'Français', coefficient: 4, ordre: 4 },
    }),
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'Histoire-Géographie', coefficient: 3, ordre: 5 },
    }),
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'Anglais', coefficient: 3, ordre: 6 },
    }),
    prisma.matiere.create({
      data: { examId: exam.id, nom: 'Philosophie', coefficient: 4, ordre: 7 },
    }),
  ])
  console.log('✅ Matières créées')

  // Créer des candidats
  const candidat1 = await prisma.candidat.create({
    data: {
      matricule: '2025-BAC-001',
      nom: 'RAKOTOARISOA',
      prenom: 'Jean',
      dateNaissance: new Date('2005-05-15'),
      sexe: 'M',
      centreExamen: 'Lycée Technique',
      region: 'Bangui',
    },
  })

  const candidat2 = await prisma.candidat.create({
    data: {
      matricule: '2025-BAC-002',
      nom: 'ANDRIANAIVO',
      prenom: 'Marie',
      dateNaissance: new Date('2005-08-20'),
      sexe: 'F',
      centreExamen: 'Lycée Boganda',
      region: 'Bangui',
    },
  })
  console.log('✅ Candidats créés')

  // Créer des résultats
  const result1 = await prisma.result.create({
    data: {
      examId: exam.id,
      candidatId: candidat1.id,
      decision: 'ADmis',
      mention: 'BIEN',
      moyenne: 14.29,
      rang: 45,
      codeVerification: 'VER-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    },
  })

  const result2 = await prisma.result.create({
    data: {
      examId: exam.id,
      candidatId: candidat2.id,
      decision: 'ADmis',
      mention: 'TRES_BIEN',
      moyenne: 16.5,
      rang: 12,
      codeVerification: 'VER-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    },
  })
  console.log('✅ Résultats créés')

  // Créer des notes
  await Promise.all([
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[0].id, valeur: 12 } }),
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[1].id, valeur: 14 } }),
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[2].id, valeur: 13 } }),
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[3].id, valeur: 16 } }),
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[4].id, valeur: 14 } }),
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[5].id, valeur: 13 } }),
    prisma.note.create({ data: { resultId: result1.id, matiereId: matieres[6].id, valeur: 15 } }),
  ])
  console.log('✅ Notes créées')

  console.log('🎉 Seeding terminé avec succès!')
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
