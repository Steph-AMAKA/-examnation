import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      nom, 
      prenom, 
      email, 
      telephone, 
      motDePasse, 
      typeCompte, 
      matricule, 
      serie, 
      lienParente 
    } = body

    // Validation de base
    if (!nom || !prenom || !email || !telephone || !motDePasse) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      )
    }

    if (!email.includes('@')) {
      return NextResponse.json(
        { error: 'Email invalide' },
        { status: 400 }
      )
    }

    if (motDePasse.length < 6) {
      return NextResponse.json(
        { error: 'Le mot de passe doit contenir au moins 6 caractères' },
        { status: 400 }
      )
    }

    if (typeCompte === 'candidat' && !matricule) {
      return NextResponse.json(
        { error: 'Le matricule est requis pour les candidats' },
        { status: 400 }
      )
    }

    if (typeCompte === 'candidat' && !serie) {
      return NextResponse.json(
        { error: 'La série est requise pour les candidats' },
        { status: 400 }
      )
    }

    if (typeCompte === 'tuteur' && !lienParente) {
      return NextResponse.json(
        { error: 'Le lien de parenté est requis pour les tuteurs' },
        { status: 400 }
      )
    }

    // Vérifier si l'email existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Cet email est déjà utilisé' },
        { status: 409 }
      )
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(motDePasse, 10)

    // Créer l'utilisateur
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        nom: nom.toUpperCase(),
        prenom,
        role: 'OPERATEUR_SAISIE', // Rôle par défaut, peut être ajusté
        status: 'ACTIF',
      },
    })

    // Si c'est un candidat, créer ou mettre à jour le candidat
    if (typeCompte === 'candidat') {
      const existingCandidat = await prisma.candidat.findUnique({
        where: { matricule },
      })

      if (existingCandidat) {
        // Mettre à jour le candidat existant
        await prisma.candidat.update({
          where: { matricule },
          data: {
            nom: nom.toUpperCase(),
            prenom,
          },
        })
      } else {
        // Créer un nouveau candidat
        await prisma.candidat.create({
          data: {
            matricule,
            nom: nom.toUpperCase(),
            prenom,
            dateNaissance: new Date(), // Devrait être fourni dans le formulaire
            sexe: 'M', // Devrait être fourni dans le formulaire
          },
        })
      }
    }

    // Créer un log d'audit
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: 'CREATE',
        entity: 'User',
        entityId: user.id,
        details: `Inscription ${typeCompte}: ${email}`,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    })

    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      user: userWithoutPassword,
      message: 'Inscription réussie',
    })
  } catch (error) {
    console.error('Erreur d\'inscription:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
