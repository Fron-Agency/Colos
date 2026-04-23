import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'COLOS SA — Couverture colossale pour votre vie',
  description:
    "COLOS comble le fossé entre les clients et les compagnies d'assurance. Découvrez nos meilleures offres adaptées à vos besoins.",
  keywords: ['assurance', 'Suisse', 'COLOS', 'couverture', 'assurance santé', 'assurance vie'],
  icons: {
    icon: '/placeholder.jpg',
  },
}

export const viewport = {
  themeColor: '#3D006E',
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
