import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import AppShell from '@/components/app-shell'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700', '800'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'COLOS SA — Courtier en Assurances en Suisse | Comparez & Économisez',
    template: '%s | COLOS SA',
  },
  description:
    "Comparez les assurances santé, vie, voiture, habitation et voyage en Suisse. COLOS SA, courtier FINMA agréé, vous trouve la meilleure couverture au meilleur prix. Devis gratuit en 2 minutes.",
  keywords: [
    'assurance Suisse',
    'courtier assurance',
    'assurance santé Suisse',
    'assurance vie Suisse',
    'assurance voiture Suisse',
    'assurance habitation',
    'comparateur assurance',
    'COLOS SA',
    'FINMA',
    'devis assurance',
  ],
  authors: [{ name: 'COLOS SA', url: siteUrl }],
  creator: 'COLOS SA',
  publisher: 'COLOS SA',
  openGraph: {
    type: 'website',
    locale: 'fr_CH',
    alternateLocale: ['en_CH', 'de_CH'],
    url: siteUrl,
    siteName: 'COLOS SA',
    title: 'COLOS SA — Comparez vos Assurances en Suisse',
    description:
      "Courtier FINMA agréé. Comparez et souscrivez vos assurances santé, vie, voiture et habitation. Plus de 10 000 clients satisfaits en Suisse.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'COLOS SA — Courtier en assurances en Suisse',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'COLOS SA — Comparez vos Assurances en Suisse',
    description:
      "Courtier FINMA agréé. Comparez et souscrivez vos assurances santé, vie, voiture et habitation.",
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/lo.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'fr-CH': `${siteUrl}`,
      'en-CH': `${siteUrl}`,
      'de-CH': `${siteUrl}`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  },
}

export const viewport = {
  themeColor: '#3D006E',
  userScalable: true,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'InsuranceAgency',
  '@id': `${siteUrl}/#organization`,
  name: 'COLOS SA',
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/lo.svg`,
    width: 200,
    height: 60,
  },
  image: `${siteUrl}/og-image.png`,
  description:
    "COLOS SA est un courtier en assurances indépendant, enregistré auprès de la FINMA (F01459929). Spécialiste des assurances santé, vie, voiture, habitation, voyage et juridique en Suisse.",
  address: {
    '@type': 'PostalAddress',
    streetAddress: '',
    addressLocality: 'Evionnaz',
    postalCode: '1902',
    addressCountry: 'CH',
    addressRegion: 'Valais',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+41786053758',
      contactType: 'customer service',
      availableLanguage: ['French', 'English', 'German'],
      areaServed: 'CH',
    },
  ],
  email: 'info@colos.ch',
  telephone: '+41786053758',
  foundingDate: '2009',
  numberOfEmployees: {
    '@type': 'QuantitativeValue',
    value: 10,
  },
  legalName: 'COLOS SA',
  taxID: 'CHE-298.621.528',
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'FINMA Registration',
      name: 'Registre FINMA F01459929',
    },
  ],
  areaServed: {
    '@type': 'Country',
    name: 'Switzerland',
    sameAs: 'https://en.wikipedia.org/wiki/Switzerland',
  },
  sameAs: [siteUrl],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: siteUrl,
  name: 'COLOS SA',
  description: "Courtier en assurances en Suisse — comparez et souscrivez facilement.",
  publisher: { '@id': `${siteUrl}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${siteUrl}/calculator?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
  inLanguage: ['fr-CH', 'en-CH', 'de-CH'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
