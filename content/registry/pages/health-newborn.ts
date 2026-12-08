import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health-newborn",
  internal: "/advice/health-newborn",
  pageType: "service",
  category: "family_children",
  parentId: "health",
  relatedIds: [
    "health-family",
    "calculator",
    "health-franchise"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/assurance-maladie-bebe",
      title: "Assurance maladie bébé en Suisse : démarches | COLOS",
      description: "Préparez l’assurance-maladie de votre bébé en Suisse : inscription, délai de 3 mois, franchise enfant et primes. Demandez un conseil à COLOS.",
      label: "Assurance-maladie pour bébé",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "COLOS-5P FR-2/5 newborn",
      body: "newborn/fr",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    de: {
      path: "/de/krankenkasse-baby",
      title: "Krankenkasse fürs Baby in der Schweiz | COLOS",
      description: "Wann muss Ihr Baby versichert sein? Erfahren Sie, was vor und nach der Geburt für Grundversicherung, Fristen und Kinderprämien wichtig ist.",
      label: "Krankenkasse fürs Baby",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-2/5 newborn",
      body: "newborn/de",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    en: {
      path: "/en/baby-health-insurance-switzerland",
      title: "Baby Health Insurance in Switzerland | COLOS",
      description: "Preparing for a baby in Switzerland? Understand newborn health insurance, enrolment deadlines and how to review available basic cover.",
      label: "Baby health insurance",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-2/5 newborn",
      body: "newborn/en",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    it: {
      path: "/it/assicurazione-malattia-neonato",
      title: "Assicurazione malattia per neonati in Svizzera | COLOS",
      description: "Prepari l’assicurazione malattia del Suo bebè in Svizzera: iscrizione, termine di 3 mesi, franchigia per bambini e premi. Chieda una consulenza a COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "COLOS-5P FR-2/5 newborn",
      body: "newborn/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-30",
      label: "Assicurazione malattia per neonati"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health-newborn",
  searchIntent: "problem-solving",
  intentGroup: "health.newborn",
  audience: "Expecting and new parents",
  userObjective: "Arrange insurance for a baby",
  uniqueValue: "Enrolment before/after birth, deadlines, child premiums",
  primaryCta: "Ask about newborn enrolment",
  customerJourney: "Review enrolment steps and contact a broker about cover for a child.",
  conversionObjective: "Advice request (family_children)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance maladie bébé",
      secondary: [
        "assurance maladie nouveau-né"
      ]
    },
    de: {
      primary: "krankenkasse baby",
      secondary: [
        "krankenkasse neugeborenes"
      ]
    },
    en: {
      primary: "baby health insurance switzerland",
      secondary: [
        "newborn health insurance switzerland"
      ]
    },
    it: {
      primary: "assicurazione malattia neonato",
      secondary: [
        "cassa malati bebè"
      ]
    }
  },
  overlaps: [
    {
      with: "health-newcomers",
      decision: "DISTINCT",
      note: "Birth enrolment vs. arrival in Switzerland; both explain the 3-month enrolment rule for their own case.",
      date: "2026-11-26"
    }
  ]
}
