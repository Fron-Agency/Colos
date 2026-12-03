import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "travel-quote",
  internal: "/advice/travel-quote",
  pageType: "quote",
  category: "travel",
  parentId: "travel",
  relatedIds: [
    "travel",
    "health"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/devis-assurance-voyage",
      title: "Devis assurance voyage en Suisse | COLOS",
      description: "Demandez un devis d’assurance voyage en Suisse. Annulation, assistance, rapatriement ou bagages : indiquez vos besoins à COLOS.",
      label: "Devis assurance voyage",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "FR-05",
      body: "travel-quote/fr",
      updated: "2026-11-24"
    },
    de: {
      path: "/de/reiseversicherung-offerte",
      title: "Reiseversicherung: Offerte anfragen in der Schweiz | COLOS",
      description: "Offerte für eine Reiseversicherung anfragen: Annullierung, Assistance, Rückführung oder Gepäck. Teilen Sie COLOS Ihre Bedürfnisse mit.",
      label: "Offerte Reiseversicherung",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "FR-05",
      body: "travel-quote/de",
      updated: "2026-11-26"
    },
    en: {
      path: "/en/travel-insurance-quote",
      title: "Travel insurance quote in Switzerland | COLOS",
      description: "Request a travel insurance quote in Switzerland. Cancellation, assistance, repatriation or baggage: tell COLOS what you need.",
      label: "Travel insurance quote",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "FR-05",
      body: "travel-quote/en",
      updated: "2026-11-26"
    },
    it: {
      path: "/it/preventivo-assicurazione-viaggio",
      title: "Preventivo assicurazione viaggio in Svizzera | COLOS",
      description: "Richieda un preventivo di assicurazione viaggio in Svizzera. Annullamento, assistenza, rimpatrio o bagagli: indichi le Sue esigenze a COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "FR-05",
      body: "travel-quote/it",
      updated: "2026-12-03",
      label: "Preventivo assicurazione viaggio"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "travel-quote",
  searchIntent: "transactional",
  intentGroup: "travel.quote",
  audience: "Travellers preparing a trip",
  userObjective: "Request a travel insurance offer for a trip",
  uniqueValue: "Trip-based guidance: cancellation, assistance, single vs annual cover",
  primaryCta: "Request a travel offer",
  customerJourney: "Specify the trip or annual protection needed and request an offer.",
  conversionObjective: "Travel request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "devis assurance voyage",
      secondary: [
        "offre assurance voyage",
        "assurance voyage annuelle"
      ]
    },
    de: {
      primary: "reiseversicherung offerte",
      secondary: [
        "offerte reiseversicherung",
        "jahresreiseversicherung"
      ]
    },
    en: {
      primary: "travel insurance quote switzerland",
      secondary: [
        "annual travel insurance switzerland"
      ]
    },
    it: {
      primary: "preventivo assicurazione viaggio",
      secondary: [
        "assicurazione viaggio annuale"
      ]
    }
  },
  overlaps: [
    {
      with: "travel",
      decision: "DISTINCT",
      note: "Service page is the short travel overview; the quote page is the trip-based long-form guide with the request form. Keep the service page short and linking to it.",
      date: "2026-11-25"
    }
  ]
}
