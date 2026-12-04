import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health-newcomers",
  internal: "/advice/health-newcomers",
  pageType: "guide",
  category: "new_to_switzerland",
  parentId: "health",
  relatedIds: [
    "welcome-switzerland",
    "occupational-accident",
    "calculator",
    "health-models",
    "health-franchise"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/assurance-maladie-nouveaux-arrivants",
      title: "Assurance maladie nouveaux arrivants en Suisse | COLOS",
      description: "Vous venez vivre en Suisse ? Comprenez vos obligations LAMal, les délais et les options de caisse-maladie. Préparez votre demande de conseil COLOS.",
      label: "Assurance-maladie pour les nouveaux arrivants",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "COLOS-5P FR-1/5 newcomers",
      body: "newcomers/fr",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    de: {
      path: "/de/krankenkasse-neuzuzueger",
      title: "Krankenkasse für Neuzuzüger in der Schweiz | COLOS",
      description: "Neu in der Schweiz? Erfahren Sie, wann Sie eine Krankenkasse benötigen, welche Fristen gelten und wie Sie Ihre Grundversicherung vergleichen.",
      label: "Krankenkasse für Neuzuzüger",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-1/5 newcomers",
      body: "newcomers/de",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    en: {
      path: "/en/health-insurance-newcomers-switzerland",
      title: "Health Insurance for Newcomers to Switzerland | COLOS",
      description: "Moving to Switzerland? Learn about compulsory health cover, enrolment deadlines, costs and options before requesting tailored guidance.",
      label: "Health insurance for newcomers",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-1/5 newcomers",
      body: "newcomers/en",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    it: {
      path: "/it/assicurazione-malattia-nuovi-arrivati",
      title: "Cassa malati per nuovi arrivati in Svizzera | COLOS",
      description: "Si trasferisce in Svizzera? Capisca i Suoi obblighi LAMal, i termini e le opzioni di cassa malati. Prepari la Sua richiesta di consulenza a COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "COLOS-5P FR-1/5 newcomers",
      body: "newcomers/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-30",
      label: "Assicurazione malattia per nuovi arrivati"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health-newcomers",
  searchIntent: "problem-solving",
  intentGroup: "health.newcomers",
  audience: "People moving to Switzerland",
  userObjective: "Understand insurance obligations after moving",
  uniqueValue: "3-month enrolment rule, first steps",
  primaryCta: "Request newcomer advice",
  customerJourney: "Understand the enrolment steps after moving and ask for help arranging cover.",
  conversionObjective: "Advice request (new_to_switzerland)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "assurance maladie nouveaux arrivants",
      secondary: [
        "assurance maladie arrivée en suisse",
        "lamal délai 3 mois"
      ]
    },
    de: {
      primary: "krankenkasse neuzuzüger",
      secondary: [
        "krankenkasse zuzug schweiz"
      ]
    },
    en: {
      primary: "health insurance newcomers switzerland",
      secondary: [
        "health insurance moving to switzerland",
        "expat health insurance switzerland"
      ]
    },
    it: {
      primary: "cassa malati nuovi arrivati svizzera",
      secondary: [
        "assicurazione malattia trasferimento in svizzera",
        "lamal termine 3 mesi"
      ]
    }
  },
  overlaps: [
    {
      with: "health",
      decision: "DISTINCT",
      note: "Newcomer obligations guide vs. general advice service page (parent).",
      date: "2026-11-26"
    }
  ]
}
