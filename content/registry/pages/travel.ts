import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "travel",
  internal: "/services/assurance-voyage",
  pageType: "service",
  category: "travel",
  parentId: "services",
  order: 7,
  relatedIds: [
    "travel-quote",
    "health"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/services/assurance-voyage",
      title: "Assurance voyage en Suisse",
      description: "Comparez annulation avant le départ et assistance sur place selon votre destination, vos réservations et la durée du voyage.",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      aliases: [
        "/assurances/assurance-voyage"
      ],
      label: "Assurance voyage"
    },
    de: {
      path: "/de/reiseversicherung",
      title: "Reiseversicherungen vergleichen",
      description: "Prüfen Sie Annullierungskosten und Assistance für Ihre Reise. Vergleichen Sie Geltungsgebiet und die Dauer je Aufenthalt.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      aliases: [
        "/de/versicherungen/reiseversicherung"
      ],
      label: "Reiseversicherung"
    },
    en: {
      path: "/en/travel-insurance",
      title: "Compare travel insurance",
      description: "Check cancellation costs before departure and assistance abroad against your bookings, destinations and trip length.",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      aliases: [
        "/en/insurance/travel-insurance"
      ],
      label: "Travel insurance"
    },
    it: {
      path: "/it/assicurazione-viaggio",
      title: "Assicurazione viaggio in Svizzera",
      description: "Confronti l’annullamento prima della partenza e l’assistenza sul posto in base alla destinazione, alle prenotazioni e alla durata del viaggio.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03",
      label: "Assicurazione viaggio"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "travel",
  searchIntent: "commercial",
  intentGroup: "travel.advice",
  audience: "Travellers resident in Switzerland",
  userObjective: "Overview of travel insurance cover",
  uniqueValue: "Short overview: cancellation and assistance",
  primaryCta: "Request a travel quote",
  customerJourney: "Consider cancellation and assistance needs and request suitable travel cover.",
  conversionObjective: "Travel request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance voyage",
      secondary: [
        "assurance annulation",
        "assistance voyage"
      ]
    },
    de: {
      primary: "reiseversicherung",
      secondary: [
        "annullierungsversicherung",
        "reiseversicherung schweiz"
      ]
    },
    en: {
      primary: "travel insurance switzerland",
      secondary: [
        "trip cancellation insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione viaggio",
      secondary: [
        "assicurazione annullamento",
        "assistenza viaggio"
      ]
    }
  }
}
