import type { Language } from './localized-routes'

type Summary = [title: string, description: string]
export const serviceSummaries: Record<string, Record<Language, Summary>> = {
  health: {
    fr: [
      'Assurance de base LAMal : prestations et modèles de soins',
      'Comparez les modèles de soins et la franchise de votre assurance de base. Examinez séparément vos besoins en assurance complémentaire.',
    ],
    de: [
      'Krankenkassenberatung in der Schweiz',
      'Welche Franchise und welches Versicherungsmodell passen zu Ihnen? COLOS berät Sie zur Grundversicherung und prüft Zusatzdeckungen separat.',
    ],
    it: [
      'Assicurazione malattia in Svizzera',
      'Confronti franchigia e modello di cura della sua assicurazione di base. Valuti separatamente le prestazioni complementari.',
    ],
    en: [
      'Swiss basic health insurance (KVG): cover and care models',
      'Compare deductibles and care models for Swiss basic health insurance. Review supplementary benefits separately with COLOS.',
    ],
  },
}
