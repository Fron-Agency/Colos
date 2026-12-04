import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health-family",
  internal: "/advice/health-family",
  pageType: "guide",
  category: "family_children",
  parentId: "health",
  relatedIds: [
    "colos-junior",
    "health-newborn",
    "calculator",
    "health-franchise",
    "life"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/assurance-maladie-famille",
      title: "Assurance maladie famille en Suisse | COLOS",
      description: "Comparez les assurances-maladie des parents et des enfants : primes, franchises, modèles et choix adaptés à chaque membre du foyer.",
      label: "Assurance-maladie pour la famille",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "COLOS-5P FR-4/5 family",
      body: "family/fr",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    de: {
      path: "/de/krankenkasse-familie",
      title: "Krankenkasse für Familien in der Schweiz | COLOS",
      description: "Vergleichen Sie die Grundversicherung für Eltern und Kinder: Prämien, Franchisen, Modelle und die Bedürfnisse der ganzen Familie.",
      label: "Krankenkasse für Familien",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-4/5 family",
      body: "family/de",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    en: {
      path: "/en/family-health-insurance-switzerland",
      title: "Family Health Insurance in Switzerland | COLOS",
      description: "Compare Swiss compulsory health insurance for parents and children, with practical guidance on premiums, deductibles and care models.",
      label: "Family health insurance",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-4/5 family",
      body: "family/en",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    it: {
      path: "/it/assicurazione-malattia-famiglia",
      title: "Assicurazione malattia per la famiglia | COLOS",
      description: "Confronti le assicurazioni malattia di genitori e figli: premi, franchigie, modelli e scelte adatte a ogni membro della famiglia.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "COLOS-5P FR-4/5 family",
      body: "family/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-30",
      label: "Assicurazione malattia per la famiglia"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health-family",
  searchIntent: "problem-solving",
  intentGroup: "health.family",
  audience: "Parents",
  userObjective: "Understand family-specific health insurance needs",
  uniqueValue: "Parents and children: premiums, deductibles, models",
  primaryCta: "Request family advice",
  customerJourney: "Compare family members’ needs and ask for advice about their cover.",
  conversionObjective: "Advice request (family_children)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance maladie famille",
      secondary: [
        "assurance maladie enfants"
      ]
    },
    de: {
      primary: "krankenkasse familie",
      secondary: [
        "krankenkasse kinder"
      ]
    },
    en: {
      primary: "family health insurance switzerland",
      secondary: [
        "health insurance for children switzerland"
      ]
    },
    it: {
      primary: "assicurazione malattia famiglia",
      secondary: [
        "assicurazione malattia figli"
      ]
    }
  },
  overlaps: [
    {
      with: "health-newborn",
      decision: "DISTINCT",
      note: "Family = several insured members (parents and children); newborn = enrolment around birth. Cross-linked, different user problem.",
      date: "2026-11-26"
    },
    {
      with: "health-newcomers",
      decision: "DISTINCT",
      note: "Family composition vs. obligations after moving to Switzerland. Shared vocabulary only.",
      date: "2026-11-26"
    }
  ]
}
