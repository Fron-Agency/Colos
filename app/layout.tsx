import type { Metadata, Viewport } from 'next'
import './globals.css'
import AppShell from '@/components/app-shell'
import { requestLanguage } from '@/lib/request-language'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'COLOS — Courtier en Assurances en Suisse',
  description:
    'COLOS vous accompagne dans le choix de votre assurance maladie en Suisse avec un conseil personnalisé et une rencontre humaine. Prenez rendez-vous aujourd\'hui.',
  keywords: ['assurance maladie suisse', 'courtier assurance', 'conseil assurance', 'COLOS', 'Krankenkasse Beratung'],
  icons: {
    icon: [
      { url: '/lo.svg', type: 'image/svg+xml' },
    ],
  },
  authors: [{ name: 'COLOS SA' }],
  openGraph: {
    title: 'COLOS — Votre Courtier en Assurances Suisse',
    description: 'Un conseil humain et personnalisé pour votre assurance en Suisse.',
    type: 'website',
    locale: 'fr_CH',
    siteName: 'COLOS',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1A2E1A',
  width: 'device-width',
  initialScale: 1,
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
  image: `${siteUrl}/opengraph-image.png`,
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
      telephone: '+41 21 552 60 22',
      contactType: 'customer service',
      availableLanguage: ['French', 'English', 'German'],
      areaServed: 'CH',
    },
  ],
  email: 'info@colos.ch',
  telephone: '+41 21 552 60 22',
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await requestLanguage()
  return (
    <html lang={lang}>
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
      <body>
        <AppShell initialLanguage={lang}>{children}</AppShell>
      </body>
    </html>
  )
}
