import type { Metadata } from 'next'
import './globals.css'
import AnimatedBackground from '../components/AnimatedBackground'

export const metadata: Metadata = {
  title: 'MILA #9 — Meeting International du Livre et des Arts Associés',
  description:
    'Du 23 au 25 juillet 2026 à la Bibliothèque Hortense Aka-Anghui de Port-Bouët, Abidjan. Thème : Ressusciter le Futur, Visualiser le Passé.',
  openGraph: {
    title: 'MILA #9 — 23 au 25 Juillet 2026',
    description: 'Meeting International et des Arts Associés. Pays à l\'honneur : Le Gabon. Auteure à l\'honneur : Anzata Ouattara.',
    locale: 'fr_CI',
    type: 'website',
  },
  keywords: ['MILA', 'salon livre', 'Abidjan', 'Côte d\'Ivoire', 'littérature africaine', 'Gabon'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AnimatedBackground />
        {children}
      </body>
    </html>
  )
}