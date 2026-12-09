import type { Metadata, Viewport } from 'next'
import './globals.css'
import { WebVitals } from '@/components/web-vitals'
import AppShell from '@/components/app-shell'
import { requestLanguage } from '@/lib/request-language'
import { GTM_ID, gtmBootstrap, gtmEnabled } from '@/lib/gtm'

import { origin as siteUrl } from '@/lib/localized-routes'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'COLOS — Courtier en assurances en Suisse',
  description:
    'COLOS SA vous conseille sur vos assurances en Suisse : assurance maladie avec calculateur de primes, voiture, ménage, responsabilité civile, prévoyance, protection juridique, voyage et animaux.',
  icons: {
    icon: [
      { url: '/lo.svg', type: 'image/svg+xml' },
    ],
  },
  authors: [{ name: 'COLOS SA' }],
  openGraph: {
    title: 'COLOS — Courtier en assurances en Suisse',
    description: 'Un conseil personnalisé pour vos assurances en Suisse : maladie, voiture, ménage, prévoyance et plus.',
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
  image: `${siteUrl}/opengraph-image`,
  description:
    "COLOS SA, courtier en assurances en Suisse : assurance maladie (LAMal et complémentaires), assurance voiture, ménage et responsabilité civile, vie et prévoyance (3e pilier), protection juridique, voyage et animaux.",
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Route du Simplon 51',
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
  description: "Conseil et courtage en assurances en Suisse : assurance maladie, véhicule, ménage, prévoyance, protection juridique, voyage et animaux.",
  publisher: { '@id': `${siteUrl}/#organization` },
  inLanguage: ['fr-CH', 'en-CH', 'de-CH', 'it-CH'],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await requestLanguage()
  return (
    <html lang={lang + '-CH'}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {gtmEnabled && (
          <>
            <script dangerouslySetInnerHTML={{ __html: gtmBootstrap }} />
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
          </>
        )}
      </head>
      <body>
        {gtmEnabled && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <WebVitals />
        <AppShell initialLanguage={lang}>{children}</AppShell>
      </body>
    </html>
  )
}
