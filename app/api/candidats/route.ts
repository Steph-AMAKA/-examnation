import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const matricule = searchParams.get('matricule')

    if (!matricule) {
      return NextResponse.json(
        { error: 'Matricule requis' },
        { status: 400 }
      )
    }

    const candidat = await prisma.candidat.findUnique({
      where: { matricule },
      include: {
        resultats: {
          include: {
            exam: true,
            notes: {
              include: {
                matiere: true,
              },
            },
          },
        },
      },
    })

    if (!candidat) {
      return NextResponse.json(
        { error: 'Candidat non trouvé' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      candidat,
      resultats: candidat.resultats,
    })
  } catch (error) {
    console.error('Erreur de consultation:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
