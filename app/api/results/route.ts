import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const examId = searchParams.get('examId')
    const candidatId = searchParams.get('candidatId')
    const codeVerification = searchParams.get('codeVerification')

    const where: any = {}

    if (examId) {
      where.examId = examId
    }

    if (candidatId) {
      where.candidatId = candidatId
    }

    if (codeVerification) {
      where.codeVerification = codeVerification
    }

    const results = await prisma.result.findMany({
      where,
      include: {
        exam: true,
        candidat: true,
        notes: {
          include: {
            matiere: true,
          },
        },
      },
      orderBy: {
        moyenne: 'desc',
      },
    })

    return NextResponse.json({ results })
  } catch (error) {
    console.error('Erreur de récupération des résultats:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      examId, 
      candidatId, 
      decision, 
      mention, 
      moyenne, 
      rang, 
      notes 
    } = body

    if (!examId || !candidatId || !decision || !moyenne) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    // Générer un code de vérification unique
    const codeVerification = `VERIF-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

    const result = await prisma.result.create({
      data: {
        examId,
        candidatId,
        decision,
        mention,
        moyenne: parseFloat(moyenne),
        rang: rang ? parseInt(rang) : null,
        codeVerification,
      },
    })

    // Ajouter les notes si fournies
    if (notes && Array.isArray(notes)) {
      for (const note of notes) {
        await prisma.note.create({
          data: {
            resultId: result.id,
            matiereId: note.matiereId,
            valeur: parseFloat(note.valeur),
          },
        })
      }
    }

    return NextResponse.json({
      result,
      message: 'Résultat créé avec succès',
    })
  } catch (error) {
    console.error('Erreur de création de résultat:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
