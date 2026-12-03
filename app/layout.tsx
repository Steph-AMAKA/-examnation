import type { Metadata, Viewport } from 'next'
import { Inter, Source_Sans_3 } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans' })

export const metadata: Metadata = {
  title: 'ExamNation - Plateforme Nationale des Resultats d\'Examens',
  description: 'Plateforme intelligente et securisee pour la gestion et la publication des resultats d\'examens nationaux - CEPE, BEPC, BAC, Concours',
}

export const viewport: Viewport = {
  themeColor: '#1e5091',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${sourceSans.variable} font-sans antialiased`}>
        {/* Drapeau RCA Bandeau au-dessus du menu */}
        <div className="relative h-2 w-full">
          <div className="flex h-full">
            {/* Bleu à gauche */}
            <div className="flex-1 bg-[#0055A5] relative">
              {/* Étoile jaune */}
              <div className="absolute top-0 left-1 text-[#FFD700] text-[6px]">
                ★
              </div>
            </div>
            {/* Blanc à gauche */}
            <div className="flex-1 bg-white"></div>
            {/* Rouge au milieu */}
            <div className="flex-1 bg-[#CE1126]"></div>
            {/* Vert à droite */}
            <div className="flex-1 bg-[#009843]"></div>
            {/* Jaune à droite */}
            <div className="flex-1 bg-[#FFD700]"></div>
          </div>
        </div>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
