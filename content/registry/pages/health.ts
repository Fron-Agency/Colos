import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health",
  internal: "/services/assurance-sante",
  pageType: "service",
  category: "basic-health",
  parentId: "services",
  order: 1,
  relatedIds: [
    "personal-accident",
    "supplementary-outpatient",
    "supplementary-dental",
    "supplementary-hospital",
    "calculator",
    "switch-health",
    "health-franchise",
    "health-models",
    "health-family",
    "health-newborn",
    "health-newcomers",
    "lausanne",
    "travel"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-sante",
      title: "Assurance de base LAMal : comparer les primes en Suisse",
      description: "Comparez les primes de l’assurance de base LAMal, les franchises et la participation aux coûts. Préparez une affiliation ou un changement de caisse.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-06",
      body: "health/fr",
      updated: "2026-12-07",
      aliases: [
        "/assurances/assurance-sante"
      ],
      label: "Assurance maladie"
    },
    de: {
      path: "/de/krankenversicherung",
      title: "Grundversicherung in der Schweiz: Prämien vergleichen | COLOS",
      description: "Krankenkassenberatung in der Schweiz: Prämien, Franchise, Versicherungsmodell und Kassenwechsel prüfen. Jetzt persönliche Beratung bei COLOS anfragen.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-06",
      body: "health/de",
      updated: "2026-11-26",
      reviewBy: "2027-09-01",
      aliases: [
        "/de/versicherungen/krankenversicherung"
      ],
      label: "Krankenversicherung"
    },
    en: {
      path: "/en/health-insurance",
      title: "Swiss basic health insurance (KVG): compare premiums and get advice",
      description: "Compare Swiss basic health insurance premiums and deductibles. Get advice on enrolment or switching, and review supplementary cover separately.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-06",
      body: "health/en",
      updated: "2026-12-05",
      aliases: [
        "/en/insurance/health-insurance"
      ],
      label: "Health insurance"
    },
    it: {
      path: "/it/assicurazione-malattia",
      title: "Assicurazione di base LAMal: confronto premi in Svizzera",
      description: "Confrontate premi LAMal e franchigie in Svizzera. Verificate la partecipazione ai costi e preparate l’iscrizione o il cambio di cassa malati.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-06",
      body: "health/it",
      updated: "2026-12-03",
      label: "Assicurazione malattia"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health",
  searchIntent: "commercial",
  intentGroup: "health.advice",
  audience: "Residents reviewing their health insurance",
  userObjective: "Understand and obtain health insurance advice",
  uniqueValue: "Advice on basic + supplementary cover, entry to all health guides",
  primaryCta: "Request health insurance advice",
  customerJourney: "Review model and deductible choices and ask for a personal assessment.",
  conversionObjective: "Advice request (health intents)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "conseil assurance maladie",
      secondary: [
        "assurance maladie suisse",
        "assurance de base lamal",
        "assurance complémentaire"
      ]
    },
    de: {
      primary: "krankenkassenberatung",
      secondary: [
        "krankenkasse schweiz",
        "grundversicherung",
        "zusatzversicherung"
      ]
    },
    en: {
      primary: "swiss health insurance advice",
      secondary: [
        "health insurance switzerland",
        "basic health insurance switzerland"
      ]
    },
    it: {
      primary: "consulenza assicurazione malattia",
      secondary: [
        "assicurazione malattia svizzera",
        "assicurazione di base lamal",
        "assicurazione complementare"
      ]
    }
  }
}
