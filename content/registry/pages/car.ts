import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "car",
  internal: "/services/assurance-voiture",
  pageType: "service",
  category: "car",
  parentId: "services",
  order: 2,
  relatedIds: [
    "motor-fleet",
    "motorcycle",
    "switch-car",
    "car-quote",
    "legal-protection"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-voiture",
      title: "Assurance voiture en Suisse",
      description: "Comparez la RC auto et les couvertures casco selon la valeur de votre voiture, votre financement et votre franchise.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-02",
      body: "car/fr",
      aliases: [
        "/assurances/assurance-voiture"
      ],
      label: "Assurance voiture"
    },
    de: {
      path: "/de/autoversicherung",
      title: "Autoversicherung vergleichen in der Schweiz | COLOS",
      description: "Autoversicherung vergleichen: Haftpflicht, Teilkasko, Vollkasko und Selbstbehalt. Lassen Sie Ihre Möglichkeiten von COLOS prüfen. Jetzt Anfrage senden.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-02",
      body: "car/de",
      aliases: [
        "/de/versicherungen/autoversicherung"
      ],
      label: "Autoversicherung"
    },
    en: {
      path: "/en/car-insurance",
      title: "Compare car insurance in Switzerland",
      description: "Compare motor liability, partial casco and collision cover for your vehicle, taking account of its value, lease and deductible.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      document: "DE-02",
      body: "car/en",
      aliases: [
        "/en/insurance/car-insurance"
      ],
      label: "Car insurance"
    },
    it: {
      path: "/it/assicurazione-auto",
      title: "Assicurazione auto in Svizzera",
      description: "Confronti la RC auto e le coperture casco in base al valore della Sua auto, al finanziamento e alla franchigia.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-02",
      body: "car/it",
      updated: "2026-12-03",
      label: "Assicurazione auto"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "car",
  searchIntent: "commercial",
  intentGroup: "car.advice",
  audience: "Drivers in Switzerland",
  userObjective: "Choose suitable car insurance cover",
  uniqueValue: "Liability vs partial/full casco explained, advice request",
  primaryCta: "Request a car quote",
  customerJourney: "Compare vehicle cover, then describe the car and request an offer.",
  conversionObjective: "Car request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance voiture",
      secondary: [
        "comparer assurance voiture",
        "casco complète",
        "casco partielle"
      ]
    },
    de: {
      primary: "autoversicherung vergleichen",
      secondary: [
        "autoversicherung schweiz",
        "teilkasko",
        "vollkasko"
      ]
    },
    en: {
      primary: "car insurance switzerland",
      secondary: [
        "compare car insurance switzerland",
        "comprehensive car insurance"
      ]
    },
    it: {
      primary: "assicurazione auto",
      secondary: [
        "confrontare assicurazione auto",
        "casco totale",
        "casco parziale"
      ]
    }
  }
}
