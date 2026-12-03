import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const candidatId = searchParams.get('candidatId')
    const statut = searchParams.get('statut')

    const where: any = {}

    if (candidatId) {
      where.candidatId = candidatId
    }

    if (statut) {
      where.statut = statut
    }

    const reclamations = await prisma.reclamation.findMany({
      where,
      include: {
        candidat: true,
        user: {
          select: {
            id: true,
            nom: true,
            prenom: true,
            email: true,
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    })

    return NextResponse.json({ reclamations })
  } catch (error) {
    console.error('Erreur de récupération des réclamations:', error)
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
      type, 
      candidatId, 
      motif, 
      description 
    } = body

    if (!type || !candidatId || !motif || !description) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    const reclamation = await prisma.reclamation.create({
      data: {
        type,
        candidatId,
        motif,
        description,
        statut: 'EN_ATTENTE',
      },
    })

    return NextResponse.json({
      reclamation,
      message: 'Réclamation créée avec succès',
    })
  } catch (error) {
    console.error('Erreur de création de réclamation:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
