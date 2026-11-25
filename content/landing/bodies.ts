import { previewDrafts, type Language } from '@/lib/localized-routes'
import type { LandingBody, LandingStatus } from './types'
import { healthLandingStatus } from './manifest'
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
import NewcomersFr from './newcomers/fr'
import NewcomersDe from './newcomers/de'
import NewcomersEn from './newcomers/en'
import NewbornFr from './newborn/fr'
import NewbornDe from './newborn/de'
import NewbornEn from './newborn/en'
import FranchiseFr from './franchise/fr'
import FranchiseDe from './franchise/de'
import FranchiseEn from './franchise/en'
import FamilyFr from './family/fr'
import FamilyDe from './family/de'
import FamilyEn from './family/en'
import ModelsFr from './models/fr'
import ModelsDe from './models/de'
import ModelsEn from './models/en'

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

// COLOS 5-page package: unpublished until owner, legal, editorial and translation approval.
// Status follows `healthLandingStatus` in manifest.ts, so all 15 pages publish together.
const pending = (document: string, body: LandingBody, origin: LandingEntry['origin']): LandingEntry => ({
  body,
  status: healthLandingStatus,
  origin,
  document,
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
  'health-newcomers': {
    fr: pending('COLOS-5P FR-1/5', NewcomersFr, 'source'),
    de: pending('COLOS-5P FR-1/5', NewcomersDe, 'translation'),
    en: pending('COLOS-5P FR-1/5', NewcomersEn, 'translation'),
  },
  'health-newborn': {
    fr: pending('COLOS-5P FR-2/5', NewbornFr, 'source'),
    de: pending('COLOS-5P FR-2/5', NewbornDe, 'translation'),
    en: pending('COLOS-5P FR-2/5', NewbornEn, 'translation'),
  },
  'health-franchise': {
    fr: pending('COLOS-5P FR-3/5', FranchiseFr, 'source'),
    de: pending('COLOS-5P FR-3/5', FranchiseDe, 'translation'),
    en: pending('COLOS-5P FR-3/5', FranchiseEn, 'translation'),
  },
  'health-family': {
    fr: pending('COLOS-5P FR-4/5', FamilyFr, 'source'),
    de: pending('COLOS-5P FR-4/5', FamilyDe, 'translation'),
    en: pending('COLOS-5P FR-4/5', FamilyEn, 'translation'),
  },
  'health-models': {
    fr: pending('COLOS-5P FR-5/5', ModelsFr, 'source'),
    de: pending('COLOS-5P FR-5/5', ModelsDe, 'translation'),
    en: pending('COLOS-5P FR-5/5', ModelsEn, 'translation'),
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
