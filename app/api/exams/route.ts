import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const year = searchParams.get('year')
    const published = searchParams.get('published')

    const where: any = {}

    if (type) {
      where.type = type
    }

    if (year) {
      where.year = parseInt(year)
    }

    if (published !== null) {
      where.published = published === 'true'
    }

    const exams = await prisma.exam.findMany({
      where,
      include: {
        matieres: {
          orderBy: { ordre: 'asc' },
        },
        resultats: {
          include: {
            candidat: true,
          },
        },
      },
      orderBy: [
        { year: 'desc' },
        { type: 'asc' },
      ],
    })

    return NextResponse.json({ exams })
  } catch (error) {
    console.error('Erreur de récupération des examens:', error)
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
      session, 
      year, 
      nom, 
      dateDebut, 
      dateFin, 
      moyenneAdmission 
    } = body

    if (!type || !year || !nom || !dateDebut || !dateFin) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    const exam = await prisma.exam.create({
      data: {
        type,
        session: session || 'NORMALE',
        year: parseInt(year),
        nom,
        dateDebut: new Date(dateDebut),
        dateFin: new Date(dateFin),
        moyenneAdmission: moyenneAdmission || 10.0,
      },
    })

    return NextResponse.json({
      exam,
      message: 'Examen créé avec succès',
    })
  } catch (error) {
    console.error('Erreur de création d\'examen:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
