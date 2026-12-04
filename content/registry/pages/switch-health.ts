import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "switch-health",
  internal: "/advice/switch-health",
  pageType: "guide",
  category: "switch_health",
  parentId: "health",
  relatedIds: [
    "cancellation-claims",
    "calculator",
    "health-franchise",
    "health-models"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/changer-caisse-maladie",
      title: "Changer de caisse maladie : Guide | COLOS",
      description: "Changer de caisse maladie en Suisse : délai du 30 novembre, démarches, lettre de résiliation et erreurs à éviter. Demandez conseil à COLOS.",
      label: "Changer de caisse maladie",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "FR-03",
      body: "switch-health/fr",
      updated: "2026-11-26",
      reviewBy: "2027-09-01"
    },
    de: {
      path: "/de/krankenkasse-wechseln",
      title: "Krankenkasse wechseln: Fristen & Anleitung | COLOS",
      description: "Krankenkasse wechseln: Kündigungsfrist, Musterbrief und die wichtigsten Schritte. Prüfen Sie Ihre Möglichkeiten und fragen Sie COLOS um Rat.",
      label: "Krankenkasse wechseln",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-07",
      body: "switch-health/de",
      updated: "2026-11-26",
      reviewBy: "2027-09-01"
    },
    en: {
      path: "/en/switch-health-insurance",
      title: "Switching health insurance in Switzerland: deadlines & guide | COLOS",
      description: "Switch your Swiss health insurer: cancellation deadline, template letter and the key steps. Review your options and ask COLOS for advice.",
      label: "Switch health insurance",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-07 / FR-03",
      body: "switch-health/en",
      updated: "2026-11-26",
      reviewBy: "2027-09-01"
    },
    it: {
      path: "/it/cambiare-cassa-malati",
      title: "Cambiare cassa malati: guida e termini | COLOS",
      description: "Cambiare cassa malati in Svizzera: termine del 30 novembre, procedura, lettera di disdetta ed errori da evitare. Chieda consiglio a COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-07 / FR-03",
      body: "switch-health/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-01",
      label: "Cambiare cassa malati"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "switch-health",
  searchIntent: "informational",
  intentGroup: "health.switch",
  audience: "Insured persons wanting to change insurer",
  userObjective: "Understand and complete a health insurer switch",
  uniqueValue: "Deadlines, steps, cancellation letter template",
  primaryCta: "Get help switching insurer",
  customerJourney: "Check timing and cancellation steps, then ask for switching advice.",
  conversionObjective: "Advice request (switch_health)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "changer de caisse maladie",
      secondary: [
        "résilier assurance maladie",
        "lettre résiliation caisse maladie",
        "délai changement caisse maladie"
      ]
    },
    de: {
      primary: "krankenkasse wechseln",
      secondary: [
        "krankenkasse kündigen",
        "kündigungsfrist krankenkasse",
        "musterbrief kündigung krankenkasse"
      ]
    },
    en: {
      primary: "switch health insurance switzerland",
      secondary: [
        "cancel swiss health insurance",
        "health insurance cancellation deadline switzerland"
      ]
    },
    it: {
      primary: "cambiare cassa malati",
      secondary: [
        "disdire cassa malati",
        "lettera disdetta cassa malati",
        "termine cambio cassa malati"
      ]
    }
  },
  overlaps: [
    {
      with: "health",
      decision: "DISTINCT",
      note: "Switching process and letter vs general advice.",
      date: "2026-11-25"
    }
  ]
}
