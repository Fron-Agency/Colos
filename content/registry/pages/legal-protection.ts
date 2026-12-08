import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "legal-protection",
  internal: "/services/assurance-protection-juridique",
  pageType: "service",
  category: "juridique",
  parentId: "services",
  order: 6,
  relatedIds: ['business-legal',
    "car",
    "household"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-protection-juridique",
      title: "Comparer la protection juridique",
      description: "Vérifiez les domaines du droit assurés, les délais de carence et la prise en charge des frais en cas de litige.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-05",
      body: "legal-protection/fr",
      aliases: [
        "/assurances/assurance-protection-juridique"
      ],
      label: "Protection juridique"
    },
    de: {
      path: "/de/rechtsschutzversicherung",
      title: "Rechtsschutzversicherung vergleichen Schweiz | COLOS",
      description: "Rechtsschutzversicherung in der Schweiz vergleichen: Privat, Verkehr, Kosten, Wartefristen und Ausschlüsse. Jetzt persönliche Anfrage an COLOS senden.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-05",
      body: "legal-protection/de",
      aliases: [
        "/de/versicherungen/rechtsschutzversicherung"
      ],
      label: "Rechtsschutzversicherung"
    },
    en: {
      path: "/en/legal-protection-insurance",
      title: "Compare legal protection insurance",
      description: "Check which private and motoring disputes a policy covers, its waiting periods and how it pays legal costs.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-05",
      body: "legal-protection/en",
      aliases: [
        "/en/insurance/legal-protection-insurance"
      ],
      label: "Legal protection insurance"
    },
    it: {
      path: "/it/assicurazione-protezione-giuridica",
      title: "Confrontare la protezione giuridica",
      description: "Verifichi gli ambiti del diritto assicurati, i termini di carenza e l’assunzione dei costi in caso di controversia.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-05",
      body: "legal-protection/it",
      updated: "2026-12-03",
      label: "Protezione giuridica"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "legal-protection",
  searchIntent: "commercial",
  intentGroup: "legal-protection.advice",
  audience: "Private individuals and drivers",
  userObjective: "Cover legal costs in disputes",
  uniqueValue: "Private vs traffic legal protection, waiting periods",
  primaryCta: "Request legal protection advice",
  customerJourney: "Compare private and traffic risks and ask about suitable protection.",
  conversionObjective: "Legal protection request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance protection juridique",
      secondary: [
        "protection juridique circulation",
        "protection juridique privée"
      ]
    },
    de: {
      primary: "rechtsschutzversicherung",
      secondary: [
        "verkehrsrechtsschutz",
        "privatrechtsschutz"
      ]
    },
    en: {
      primary: "legal protection insurance switzerland",
      secondary: [
        "legal expenses insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione protezione giuridica",
      secondary: [
        "protezione giuridica circolazione",
        "protezione giuridica privata"
      ]
    }
  }
}
