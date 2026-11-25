import { previewDrafts, type Language } from '@/lib/localized-routes'
import type { LandingBody, LandingStatus } from './types'
import switchHealthFr from './switch-health/fr'
import switchHealthDe from './switch-health/de'
import switchHealthEn from './switch-health/en'
import healthDe from './health/de'
import healthFr from './health/fr'
import healthEn from './health/en'
import healthQuoteDe from './health-quote/de'
import healthQuoteFr from './health-quote/fr'
import healthQuoteEn from './health-quote/en'
import lausanneFr from './lausanne/fr'

export type LandingEntry = {
  body: LandingBody
  // Only `published` bodies are served in production; drafts render in SEO review mode.
  status: LandingStatus
  // `source` = supplied editorial document. `translation` = generated draft awaiting review.
  origin: 'source' | 'translation'
  document: string
  // SEO title/description for bodies placed on an existing service page
  // (manifest pages carry their metadata in manifest.ts).
  title?: string
  description?: string
}

const source = (document: string, body: LandingBody, title?: string, description?: string): LandingEntry => ({
  body,
  status: 'published',
  origin: 'source',
  document,
  title,
  description,
})

// Generated translation awaiting editorial review: never served in production, noindex in review mode.
const draft = (document: string, body: LandingBody, title?: string, description?: string): LandingEntry => ({
  body,
  status: 'draft',
  origin: 'translation',
  document,
  title,
  description,
})

// Server-side only: imported by page components, never by client components.
export const bodies: Record<string, Partial<Record<Language, LandingEntry>>> = {
  // Structured landing pages (routing and status in manifest.ts).
  'switch-health': {
    fr: source('FR-03', switchHealthFr),
    de: source('DE-07', switchHealthDe),
    en: draft('DE-07 / FR-03', switchHealthEn),
  },
  lausanne: { fr: source('FR-02', lausanneFr) },
  'health-quote': {
    de: source('DE-09', healthQuoteDe),
    fr: draft('DE-09', healthQuoteFr),
    en: draft('DE-09', healthQuoteEn),
  },
  // Long-form copy for existing service pages (/services/*). Where no published body is
  // available for a language, the page keeps its existing short content.
  health: {
    de: source(
      'DE-06',
      healthDe,
      'Krankenkassenberatung Schweiz: Grundversicherung & Modelle | COLOS',
      'Krankenkassenberatung in der Schweiz: Prämien 2027, Franchise, Versicherungsmodell und Kassenwechsel prüfen. Jetzt persönliche Beratung bei COLOS anfragen.',
    ),
    fr: draft(
      'DE-06',
      healthFr,
      'Conseil en assurance maladie en Suisse – primes 2027 | COLOS',
      'Conseil en assurance maladie en Suisse : primes 2027, franchise, modèle d’assurance et changement de caisse. Demandez un conseil personnalisé à COLOS.',
    ),
    en: draft(
      'DE-06',
      healthEn,
      'Health insurance advice in Switzerland – 2027 premiums | COLOS',
      'Health insurance advice in Switzerland: 2027 premiums, deductible, insurance model and switching insurer. Ask COLOS for personal advice.',
    ),
  },
}

export function landingEntry(id: string, lang: Language) {
  const entry = bodies[id]?.[lang]
  return entry && (entry.status === 'published' || previewDrafts) ? entry : undefined
}
