import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const candidatId = searchParams.get('candidatId')
    const status = searchParams.get('status')

    const where: any = {}

    if (candidatId) {
      where.candidatId = candidatId
    }

    if (status) {
      where.status = status
    }

    const demandes = await prisma.demandeDiplome.findMany({
      where,
      include: {
        exam: true,
        result: {
          include: {
            candidat: true,
          },
        },
        candidat: true,
      },
      orderBy: {
        dateDemande: 'desc',
      },
    })

    return NextResponse.json({ demandes })
  } catch (error) {
    console.error('Erreur de récupération des demandes de diplôme:', error)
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
      resultId, 
      candidatId, 
      adresseLivraison, 
      ville, 
      codePostal, 
      telephone 
    } = body

    if (!examId || !resultId || !candidatId || !adresseLivraison || !ville || !telephone) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    // Générer un code de suivi unique
    const codeSuivi = `DIP-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

    const demande = await prisma.demandeDiplome.create({
      data: {
        examId,
        resultId,
        candidatId,
        adresseLivraison,
        ville,
        codePostal: codePostal || '',
        telephone,
        codeSuivi,
        status: 'EN_ATTENTE',
      },
    })

    return NextResponse.json({
      demande,
      message: 'Demande de diplôme créée avec succès',
    })
  } catch (error) {
    console.error('Erreur de création de demande de diplôme:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
