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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await requestLanguage()
  return (
    <html lang={lang + '-CH'}>
      <head>
        {/* JSON-LD is rendered by each page from lib/structured-data.ts (components/structured-data.tsx). */}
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
