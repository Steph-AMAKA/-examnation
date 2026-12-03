import { NextRequest, NextResponse } from 'next/server'
// import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      error: 'Base de données temporairement désactivée pour le déploiement',
      status: 503
    })
  } catch (error) {
    console.error('Erreur de consultation:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
