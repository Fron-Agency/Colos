import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "lausanne",
  internal: "/advice/lausanne",
  pageType: "local",
  parentId: "services",
  order: 9,
  relatedIds: [
    "health",
    "calculator",
    "car",
    "household",
    "contact"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/courtier-assurance-lausanne",
      title: "Courtier en assurances près de Lausanne | COLOS",
      description: "Courtier en assurances près de Lausanne : maladie, voiture, ménage, RC privée, prévoyance et plus. COLOS SA vous conseille depuis son bureau de Renens.",
      label: "Courtier en assurances près de Lausanne",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "FR-02 (general brokerage revision 2026-11-25)",
      body: "lausanne/fr",
      updated: "2026-11-25"
    },
    de: {
      path: "/de/versicherungsmakler-lausanne",
      title: "Versicherungsmakler in der Region Lausanne | COLOS",
      description: "Versicherungsmakler in der Region Lausanne: Krankenkasse, Auto, Hausrat, Privathaftpflicht, Vorsorge und mehr. COLOS SA berät Sie von seinem Büro in Renens aus.",
      label: "Versicherungsmakler in der Region Lausanne",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "FR-02 (general brokerage revision 2026-11-25)",
      body: "lausanne/de",
      updated: "2026-11-25"
    },
    en: {
      path: "/en/insurance-broker-lausanne",
      title: "Insurance broker near Lausanne | COLOS",
      description: "Insurance broker in the Lausanne area: health, car, household, personal liability, pension and more. COLOS SA advises you from its office in Renens.",
      label: "Insurance broker near Lausanne",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "FR-02 (general brokerage revision 2026-11-25)",
      body: "lausanne/en",
      updated: "2026-11-25"
    },
    it: {
      path: "/it/broker-assicurativo-losanna",
      title: "Broker assicurativo vicino a Losanna | COLOS",
      description: "Broker assicurativo nella regione di Losanna: malattia, auto, economia domestica, RC privata, previdenza e altro. COLOS SA La consiglia dal suo ufficio di Renens.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "FR-02 (general brokerage revision 2026-11-25)",
      body: "lausanne/it",
      updated: "2026-12-03",
      label: "Broker assicurativo vicino a Losanna"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "lausanne",
  searchIntent: "local",
  intentGroup: "local.lausanne",
  audience: "Residents of Lausanne and the Lausanne region",
  userObjective: "Find an insurance broker near Lausanne",
  uniqueValue: "Local office in Renens (Rue de Lausanne 75), all insurance lines",
  primaryCta: "Request local broker advice",
  customerJourney: "Choose a product and contact the team serving Lausanne from Renens.",
  conversionObjective: "Local advice request",
  geographicScope: "CH-VD:lausanne",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "courtier assurance lausanne",
      secondary: [
        "conseil assurance lausanne",
        "courtier assurance renens"
      ]
    },
    de: {
      primary: "versicherungsmakler lausanne",
      secondary: [
        "versicherungsberatung lausanne"
      ]
    },
    en: {
      primary: "insurance broker lausanne",
      secondary: [
        "insurance advice lausanne"
      ]
    },
    it: {
      primary: "broker assicurativo losanna",
      secondary: [
        "consulenza assicurativa losanna"
      ]
    }
  },
  overlaps: [
    {
      with: "home",
      decision: "DISTINCT",
      note: "Local page: Renens office and regional service; must not repeat homepage copy.",
      date: "2026-11-25"
    }
  ]
}
