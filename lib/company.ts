// Verified company facts: the single source for the company entity in the structured data
// (lib/structured-data.ts). Every value must be published on colos.ch or in an official register.
// Sources: About page (app/about/page.tsx), legal notice (lib/translations.ts › legal/contact),
// FINMA register of insurance intermediaries, Swiss UID register.
//
// Fields set to `undefined` or `[]` have NO verified value yet. Do not fill them from guesses:
// add the value with its source, and the structured data picks it up automatically.

type Address = {
  streetAddress: string
  postalCode: string
  addressLocality: string
  addressRegion: string
  addressCountry: 'CH'
}

type Office = {
  key: 'sales' | 'headquarters'
  name: Record<'fr' | 'de' | 'en' | 'it', string>
  address: Address
  // WGS84 coordinates of the office entrance, with their source (e.g. swisstopo, Google Business Profile).
  geo?: { latitude: number; longitude: number; source: string }
}

export const company = {
  legalName: 'COLOS SA',
  name: 'COLOS SA',
  alternateName: ['COLOS'],
  email: 'info@colos.ch',
  // Published on every page (header, footer, contact page).
  telephone: '+41 21 552 60 22',
  // Swiss UID register and FINMA register of insurance intermediaries (both published on the About page).
  uid: 'CHE-298.621.528',
  finma: 'F01459929',
  // Logo file served from /public (PNG, 421 × 196 px).
  logo: { path: '/colosLogo.png', width: 421, height: 196 },
  // Languages in which customer service is offered. The existing production markup listed these
  // three; Italian is NOT listed until the owner confirms advice is available in Italian.
  availableLanguage: ['French', 'German', 'English'],
  // Customer-facing office: the location of the Google Business Profile (Renens).
  salesOffice: {
    key: 'sales',
    name: {
      fr: 'COLOS SA – Bureau de vente de Renens',
      de: 'COLOS SA – Verkaufsbüro Renens',
      en: 'COLOS SA – Renens sales office',
      it: 'COLOS SA – Ufficio vendite di Renens',
    },
    address: { streetAddress: 'Rue de Lausanne 75', postalCode: '1020', addressLocality: 'Renens', addressRegion: 'VD', addressCountry: 'CH' },
    geo: undefined,
  } satisfies Office,
  // Registered office (commercial register of the canton of Valais).
  headquarters: {
    key: 'headquarters',
    name: {
      fr: 'COLOS SA – Siège social',
      de: 'COLOS SA – Hauptsitz',
      en: 'COLOS SA – Registered office',
      it: 'COLOS SA – Sede legale',
    },
    address: { streetAddress: 'Route du Simplon 51', postalCode: '1902', addressLocality: 'Evionnaz', addressRegion: 'VS', addressCountry: 'CH' },
    geo: undefined,
  } satisfies Office,
  // Opening hours of the Renens office, e.g. { days: ['Monday', ...], opens: '08:30', closes: '17:30' }.
  // Not published anywhere on colos.ch yet: left empty on purpose.
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  // Official social and directory profiles (exact URLs). None are linked from colos.ch yet.
  sameAs: [] as string[],
  // Price range is not meaningful for a broker whose advice and quotes are free: left out on purpose.
} as const

export type Company = typeof company
