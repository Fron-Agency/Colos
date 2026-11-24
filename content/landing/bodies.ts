import { previewDrafts, type Language } from '@/lib/localized-routes'
import type { LandingBody, LandingStatus } from './types'
import switchHealthFr from './switch-health/fr'
import switchHealthDe from './switch-health/de'
import switchHealthEn from './switch-health/en'
import carDe from './car/de'
import carFr from './car/fr'
import carEn from './car/en'
import lifeDe from './life/de'
import lifeFr from './life/fr'
import lifeEn from './life/en'
import householdDe from './household/de'
import householdFr from './household/fr'
import householdEn from './household/en'
import legalDe from './legal-protection/de'
import legalFr from './legal-protection/fr'
import legalEn from './legal-protection/en'
import healthDe from './health/de'
import healthFr from './health/fr'
import healthEn from './health/en'
import liabilityDe from './liability/de'
import liabilityFr from './liability/fr'
import liabilityEn from './liability/en'
import healthQuoteDe from './health-quote/de'
import healthQuoteFr from './health-quote/fr'
import healthQuoteEn from './health-quote/en'
import switchCarDe from './switch-car/de'
import switchCarFr from './switch-car/fr'
import switchCarEn from './switch-car/en'
import lausanneFr from './lausanne/fr'
import travelQuoteFr from './travel-quote/fr'
import travelQuoteDe from './travel-quote/de'
import travelQuoteEn from './travel-quote/en'
import carQuoteFr from './car-quote/fr'
import carQuoteDe from './car-quote/de'
import carQuoteEn from './car-quote/en'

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
  'switch-car': {
    de: source('DE-10', switchCarDe),
    fr: draft('DE-10', switchCarFr),
    en: draft('DE-10', switchCarEn),
  },
  liability: {
    de: source('DE-08', liabilityDe),
    fr: draft('DE-08', liabilityFr),
    en: draft('DE-08', liabilityEn),
  },
  'health-quote': {
    de: source('DE-09', healthQuoteDe),
    fr: draft('DE-09', healthQuoteFr),
    en: draft('DE-09', healthQuoteEn),
  },
  'travel-quote': {
    fr: source('FR-05', travelQuoteFr),
    de: draft('FR-05', travelQuoteDe),
    en: draft('FR-05', travelQuoteEn),
  },
  'car-quote': {
    fr: source('FR-04', carQuoteFr),
    de: draft('FR-04', carQuoteDe),
    en: draft('FR-04', carQuoteEn),
  },

  // Long-form copy for existing service pages (/services/*). Where no published body is
  // available for a language, the page keeps its existing short content.
  car: {
    de: source(
      'DE-02',
      carDe,
      'Autoversicherung vergleichen in der Schweiz | COLOS',
      'Autoversicherung vergleichen: Haftpflicht, Teilkasko, Vollkasko und Selbstbehalt. Lassen Sie Ihre Möglichkeiten von COLOS prüfen. Jetzt Anfrage senden.',
    ),
    fr: draft(
      'DE-02',
      carFr,
      'Comparer l’assurance voiture en Suisse | COLOS',
      'Comparer l’assurance voiture : responsabilité civile, casco partielle, casco complète et franchise. Faites examiner vos possibilités par COLOS.',
    ),
    en: draft(
      'DE-02',
      carEn,
      'Compare car insurance in Switzerland | COLOS',
      'Compare car insurance: liability, partial and fully comprehensive cover and deductibles. Have COLOS review your options. Send your request now.',
    ),
  },
  life: {
    de: source(
      'DE-03',
      lifeDe,
      'Lebensversicherung vergleichen Schweiz | COLOS',
      'Lebensversicherung in der Schweiz vergleichen: Risikoschutz, Todesfallsumme, Säule 3a und 3b. Lassen Sie Ihre Möglichkeiten prüfen.',
    ),
    fr: draft(
      'DE-03',
      lifeFr,
      'Comparer l’assurance vie en Suisse | COLOS',
      'Comparer l’assurance vie en Suisse : protection risque, capital décès, pilier 3a et 3b. Faites examiner vos possibilités.',
    ),
    en: draft(
      'DE-03',
      lifeEn,
      'Compare life insurance in Switzerland | COLOS',
      'Compare life insurance in Switzerland: risk cover, death benefit, pillar 3a and 3b. Have your options reviewed.',
    ),
  },
  household: {
    de: source(
      'DE-04',
      householdDe,
      'Hausratversicherung vergleichen Schweiz | COLOS',
      'Hausratversicherung in der Schweiz vergleichen: Kosten, Diebstahl, Wasserschäden und Selbstbehalt. Stellen Sie Ihre Anfrage an COLOS.',
    ),
    fr: draft(
      'DE-04',
      householdFr,
      'Comparer l’assurance ménage en Suisse | COLOS',
      'Comparer l’assurance ménage en Suisse : coûts, vol, dégâts d’eau et franchise. Envoyez votre demande à COLOS.',
    ),
    en: draft(
      'DE-04',
      householdEn,
      'Compare household insurance in Switzerland | COLOS',
      'Compare household contents insurance in Switzerland: costs, theft, water damage and deductibles. Send your enquiry to COLOS.',
    ),
  },
  'legal-protection': {
    de: source(
      'DE-05',
      legalDe,
      'Rechtsschutzversicherung vergleichen Schweiz | COLOS',
      'Rechtsschutzversicherung in der Schweiz vergleichen: Privat, Verkehr, Kosten, Wartefristen und Ausschlüsse. Jetzt persönliche Anfrage an COLOS senden.',
    ),
    fr: draft(
      'DE-05',
      legalFr,
      'Comparer l’assurance protection juridique en Suisse | COLOS',
      'Comparer la protection juridique en Suisse : privée, circulation, coûts, délais d’attente et exclusions. Envoyez votre demande personnelle à COLOS.',
    ),
    en: draft(
      'DE-05',
      legalEn,
      'Compare legal protection insurance in Switzerland | COLOS',
      'Compare legal protection insurance in Switzerland: private, traffic, costs, waiting periods and exclusions. Send your personal enquiry to COLOS.',
    ),
  },
  health: {
    de: source(
      'DE-06',
      healthDe,
      'Krankenkassenberatung Schweiz – Prämien 2027 | COLOS',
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
