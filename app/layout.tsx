import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sudak Maroc — La Chimie qui Bâtit le Maroc',
  description:
    'Colles à carrelage et adjuvants pour mortier et béton de haute qualité, conformes aux normes internationales. Votre partenaire de confiance depuis 2008 à Agadir, Maroc.',
  keywords: [
    'colles carrelage Maroc',
    'adjuvants mortier Agadir',
    'béton chimie construction',
    'SUDAK MAROC',
    'colle carrelage Agadir',
  ],
  openGraph: {
    title: 'Sudak Maroc — La Chimie qui Bâtit le Maroc',
    description: 'Colles à carrelage & adjuvants pour mortier et béton. Votre partenaire qualité depuis 2008.',
    locale: 'fr_MA',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
