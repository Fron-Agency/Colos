import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health-quote",
  internal: "/advice/health-quote",
  pageType: "quote",
  category: "premium_review",
  parentId: "health",
  relatedIds: [
    "health",
    "calculator"
  ],
  partialCluster: "FR/EN/IT remain drafts pending demand and owner review. The DE page handles personal offer enquiries, while the calculator shows premium results.",
  indexable: true,
  locales: {
    fr: {
      path: "/offre-assurance-maladie",
      title: "Demander une offre d’assurance maladie en Suisse | COLOS",
      description: "Demander une offre d’assurance maladie : examiner l’assurance de base ou complémentaire, comprendre les primes et obtenir un conseil personnalisé de COLOS.",
      label: "Offre d’assurance maladie",
      status: "draft",
      origin: "translation",
      translationReview: "none",
      document: "DE-09",
      body: "health-quote/fr",
      updated: "2026-11-26",
      reviewBy: "2027-09-01"
    },
    de: {
      path: "/de/krankenkassenofferte",
      title: "Krankenkassenofferte anfragen in der Schweiz | COLOS",
      description: "Krankenkassenofferte anfragen: Grundversicherung oder Zusatzversicherung prüfen, Prämien verstehen und persönliche Beratung bei COLOS anfordern.",
      label: "Krankenkassenofferte",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-09",
      body: "health-quote/de",
      updated: "2026-11-26",
      reviewBy: "2027-09-01"
    },
    en: {
      path: "/en/health-insurance-quote",
      title: "Request a health insurance quote in Switzerland | COLOS",
      description: "Request a Swiss health insurance quote: review basic or supplementary cover, understand premiums and ask COLOS for personal advice.",
      label: "Health insurance quote",
      status: "draft",
      origin: "translation",
      translationReview: "none",
      document: "DE-09",
      body: "health-quote/en",
      updated: "2026-11-26",
      reviewBy: "2027-09-01"
    },
    it: {
      path: "/it/offerta-assicurazione-malattia",
      title: "Richiedere un’offerta di assicurazione malattia | COLOS",
      description: "Richiedere un’offerta di assicurazione malattia: esaminare l’assicurazione di base o complementare, capire i premi e ottenere una consulenza personalizzata da COLOS.",
      status: "draft",
      origin: "translation",
      translationReview: "ai",
      document: "DE-09",
      body: "health-quote/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-01",
      label: "Offerta di assicurazione malattia"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health-quote",
  searchIntent: "transactional",
  intentGroup: "health.quote",
  audience: "People wanting a personalised offer",
  userObjective: "Request a personalised health insurance offer",
  uniqueValue: "Offer request for basic/supplementary cover; review of an offer already received",
  primaryCta: "Request a health insurance offer",
  customerJourney: "Identify the cover or offer to review and request a personal reply.",
  conversionObjective: "Advice request (premium_review)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    de: {
      primary: "krankenkassenofferte",
      secondary: [
        "krankenkasse offerte anfragen",
        "offerte zusatzversicherung"
      ]
    },
    fr: {
      primary: "offre assurance maladie",
      secondary: [
        "devis assurance maladie"
      ]
    },
    en: {
      primary: "health insurance quote switzerland",
      secondary: [
        "swiss health insurance offer"
      ]
    },
    it: {
      primary: "offerta assicurazione malattia",
      secondary: [
        "preventivo cassa malati"
      ]
    }
  },
  overlaps: [
    {
      with: "health",
      decision: "MANUAL_REVIEW_REQUIRED",
      note: "Reviewed short page (186 words) for an offer enquiry. Keep policy comparisons on the health advice page. The form-first page now answers questions about requesting or reviewing an offer. Health advice and premium results have separate owners. Review organic enquiries and query overlap before expanding the cluster.",
      date: "2026-11-26"
    },
    {
      with: "calculator",
      decision: "MANUAL_REVIEW_REQUIRED",
      note: "Calculator meta description also invites an offer request. Calculator is a distinct tool; keep \"Offerte\" wording off the calculator if the quote page is kept.",
      date: "2026-11-26"
    }
  ]
}
