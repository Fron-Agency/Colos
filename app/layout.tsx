import type { Metadata, Viewport } from 'next'
import './globals.css'
import { WebVitals } from '@/components/web-vitals'
import AppShell from '@/components/app-shell'
import { requestLanguage } from '@/lib/request-language'
import { GTM_ID, gtmBootstrap, gtmEnabled } from '@/lib/gtm'

import { origin as siteUrl } from '@/lib/localized-routes'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'COLOS — Courtier en Assurances en Suisse',
  description:
    'COLOS vous accompagne dans le choix de votre assurance maladie en Suisse avec un conseil personnalisé et une rencontre humaine. Prenez rendez-vous aujourd\'hui.',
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
  image: `${siteUrl}/opengraph-image`,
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
  inLanguage: ['fr-CH', 'en-CH', 'de-CH'],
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
