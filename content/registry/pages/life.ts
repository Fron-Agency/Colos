import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "life",
  internal: "/services/assurance-vie",
  pageType: "service",
  category: "life",
  parentId: "services",
  order: 5,
  relatedIds: [
    "income-protection",
    "retirement-planning",
    "vested-benefits",
    "pillar-3a",
    "pillar-3b",
    "health",
    "household"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-vie",
      title: "Assurance vie et décès en Suisse",
      description: "Évaluez le capital nécessaire à vos proches et les différences entre protection décès et épargne à long terme.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-03",
      body: "life/fr",
      aliases: [
        "/assurances/assurance-vie"
      ],
      label: "Vie et prévoyance"
    },
    de: {
      path: "/de/lebensversicherung",
      title: "Lebensversicherung und Todesfallschutz | COLOS",
      description: "Vergleichen Sie Lebensversicherungen in der Schweiz nach Todesfallkapital, Laufzeit, Begünstigung und Bedingungen.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-03",
      body: "life/de",
      aliases: [
        "/de/versicherungen/lebensversicherung"
      ],
      label: "Leben und Vorsorge"
    },
    en: {
      path: "/en/life-insurance",
      title: "Life and death benefit insurance in Switzerland",
      description: "Review the benefit your family would need, the length of cover and the costs of combining protection and savings.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-03",
      body: "life/en",
      aliases: [
        "/en/insurance/life-insurance"
      ],
      label: "Life and pension"
    },
    it: {
      path: "/it/assicurazione-vita",
      title: "Assicurazione vita e decesso in Svizzera",
      description: "Valuti il capitale necessario ai Suoi cari e le differenze tra protezione in caso di decesso e risparmio a lungo termine.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-03",
      body: "life/it",
      updated: "2026-12-03",
      label: "Vita e previdenza"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "life",
  searchIntent: "commercial",
  intentGroup: "life.advice",
  audience: "Families and savers",
  userObjective: "Protect relatives and assess life insurance",
  uniqueValue: "Compare insured risks, beneficiaries, premiums and surrender terms",
  primaryCta: "Request a pension consultation",
  customerJourney: "Identify a family protection or retirement goal and request a consultation.",
  conversionObjective: "Life/pension request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance vie",
      secondary: [
        "assurance décès"
      ]
    },
    de: {
      primary: "lebensversicherung",
      secondary: [
        "risikolebensversicherung",
        "todesfallversicherung"
      ]
    },
    en: {
      primary: "life insurance switzerland",
      secondary: [
        "term life insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione vita",
      secondary: [
        "assicurazione in caso di decesso"
      ]
    }
  }
}
