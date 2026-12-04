import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "liability",
  internal: "/advice/liability",
  pageType: "service",
  category: "private-liability",
  parentId: "services",
  order: 4,
  relatedIds: [
    "business-liability",
    "household",
    "legal-protection",
    "pets"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/assurance-responsabilite-civile-privee",
      title: "Comparer l’assurance responsabilité civile privée | COLOS",
      description: "Comparer la RC privée en Suisse : dégâts locatifs, coûts, familles et sommes d’assurance. Vérifiez votre protection et contactez COLOS.",
      label: "Responsabilité civile privée",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-08",
      body: "liability/fr",
      updated: "2026-11-26"
    },
    de: {
      path: "/de/privathaftpflichtversicherung",
      title: "Privathaftpflichtversicherung vergleichen | COLOS",
      description: "Privathaftpflicht in der Schweiz vergleichen: Mieterschäden, Kosten, Familien und Deckungssummen. Prüfen Sie Ihren Schutz und fragen Sie COLOS an.",
      label: "Privathaftpflichtversicherung",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-08",
      body: "liability/de",
      updated: "2026-11-24"
    },
    en: {
      path: "/en/personal-liability-insurance",
      title: "Compare personal liability insurance in Switzerland | COLOS",
      description: "Compare personal liability insurance in Switzerland: tenant damage, costs, families and cover limits. Check your protection and contact COLOS.",
      label: "Personal liability insurance",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-08",
      body: "liability/en",
      updated: "2026-11-26"
    },
    it: {
      path: "/it/assicurazione-responsabilita-civile-privata",
      title: "Confrontare la responsabilità civile privata | COLOS",
      description: "Confrontare la RC privata in Svizzera: danni locativi, costi, famiglie e somme assicurate. Verifichi la Sua protezione e contatti COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-08",
      body: "liability/it",
      updated: "2026-12-03",
      label: "Responsabilità civile privata"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "liability",
  searchIntent: "commercial",
  intentGroup: "liability.advice",
  audience: "Tenants, families, private individuals",
  userObjective: "Protect against damage caused to third parties",
  uniqueValue: "Private liability (not motor, not professional), tenant damage, cover limits",
  primaryCta: "Request private liability advice",
  customerJourney: "Identify people and third-party risks to cover and request a personal assessment.",
  conversionObjective: "Liability request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance responsabilité civile privée",
      secondary: [
        "rc privée",
        "responsabilité civile privée suisse"
      ]
    },
    de: {
      primary: "privathaftpflichtversicherung",
      secondary: [
        "privathaftpflicht vergleichen",
        "haftpflichtversicherung schweiz"
      ]
    },
    en: {
      primary: "personal liability insurance switzerland",
      secondary: [
        "private liability insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione responsabilità civile privata",
      secondary: [
        "rc privata",
        "responsabilità civile privata svizzera"
      ]
    }
  },
  overlaps: [
    {
      with: "household",
      decision: "DISTINCT",
      note: "Private liability (damage to third parties) vs household contents (own belongings).",
      date: "2026-11-25"
    }
  ]
}
