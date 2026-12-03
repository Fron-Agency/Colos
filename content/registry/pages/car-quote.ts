import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "car-quote",
  internal: "/advice/car-quote",
  pageType: "quote",
  category: "car",
  parentId: "car",
  relatedIds: [
    "car",
    "switch-car"
  ],
  partialCluster: "DE/EN/IT remain drafts pending demand and owner review. The existing FR page handles vehicle quote requests and the service page owns cover comparisons.",
  indexable: true,
  locales: {
    fr: {
      path: "/devis-assurance-auto",
      title: "Devis assurance auto en Suisse | COLOS",
      description: "Demandez un devis d’assurance auto en Suisse. Responsabilité civile, casco partielle ou complète : présentez votre véhicule et vos besoins à COLOS.",
      label: "Devis assurance auto",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "FR-04",
      body: "car-quote/fr",
      updated: "2026-11-26"
    },
    de: {
      path: "/de/autoversicherung-offerte",
      title: "Autoversicherung Offerte anfragen in der Schweiz | COLOS",
      description: "Offerte für eine Autoversicherung in der Schweiz anfragen: Haftpflicht, Teilkasko oder Vollkasko. Stellen Sie COLOS Ihr Fahrzeug und Ihre Bedürfnisse vor.",
      label: "Autoversicherung Offerte",
      status: "draft",
      origin: "translation",
      translationReview: "none",
      document: "FR-04",
      body: "car-quote/de",
      updated: "2026-11-26"
    },
    en: {
      path: "/en/car-insurance-quote",
      title: "Car insurance quote in Switzerland | COLOS",
      description: "Request a car insurance quote in Switzerland. Liability, partial or fully comprehensive cover: tell COLOS about your vehicle and your needs.",
      label: "Car insurance quote",
      status: "draft",
      origin: "translation",
      translationReview: "none",
      document: "FR-04",
      body: "car-quote/en",
      updated: "2026-11-26"
    },
    it: {
      path: "/it/preventivo-assicurazione-auto",
      title: "Preventivo assicurazione auto in Svizzera | COLOS",
      description: "Richieda un preventivo di assicurazione auto in Svizzera. Responsabilità civile, casco parziale o totale: presenti a COLOS il Suo veicolo e le Sue esigenze.",
      status: "draft",
      origin: "translation",
      translationReview: "ai",
      document: "FR-04",
      body: "car-quote/it",
      updated: "2026-12-03",
      label: "Preventivo assicurazione auto"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "car-quote",
  searchIntent: "transactional",
  intentGroup: "car.quote",
  audience: "Drivers wanting an offer",
  userObjective: "Request a car insurance offer",
  uniqueValue: "Quote request for a vehicle",
  primaryCta: "Request a vehicle offer",
  customerJourney: "Provide vehicle and cover preferences for a broker to prepare a quote.",
  conversionObjective: "Car request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "devis assurance auto",
      secondary: [
        "offre assurance voiture",
        "prix assurance auto"
      ]
    },
    de: {
      primary: "autoversicherung offerte",
      secondary: [
        "offerte autoversicherung anfragen"
      ]
    },
    en: {
      primary: "car insurance quote switzerland",
      secondary: []
    },
    it: {
      primary: "preventivo assicurazione auto",
      secondary: [
        "offerta assicurazione auto"
      ]
    }
  },
  overlaps: [
    {
      with: "car",
      decision: "MANUAL_REVIEW_REQUIRED",
      note: "Reviewed short page (188 words) for the transaction. Keep the request concise and route cover comparisons to the car service page. The form-first vehicle quote page now covers request preparation. Coverage comparisons remain on the car service page. Review organic enquiries and query overlap before publishing other variants.",
      date: "2026-11-26"
    }
  ]
}
