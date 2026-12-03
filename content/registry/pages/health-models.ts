import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health-models",
  internal: "/advice/health-models",
  pageType: "guide",
  category: "franchise_model",
  parentId: "health",
  relatedIds: [
    "health-franchise",
    "calculator",
    "switch-health"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/modeles-assurance-maladie",
      title: "Modèles assurance maladie : HMO, Telmed, 2027 | COLOS",
      description: "Modèle standard, médecin de famille, HMO, télémédecine ou pharmacie ? Comprenez les règles et catégories 2027 pour mieux choisir votre LAMal.",
      label: "Modèles d’assurance-maladie",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "COLOS-5P FR-5/5 models",
      body: "models/fr",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    de: {
      path: "/de/krankenkassenmodelle-vergleichen",
      title: "Krankenkassenmodelle vergleichen: HMO & Co. | COLOS",
      description: "Hausarzt, HMO, Telmed oder Apothekenmodell? Verstehen Sie die Regeln und Modellkategorien für 2027, bevor Sie Ihre Kasse wählen.",
      label: "Krankenkassenmodelle",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-5/5 models",
      body: "models/de",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    en: {
      path: "/en/swiss-health-insurance-models",
      title: "Swiss Health Insurance Models Explained | COLOS",
      description: "Standard, family doctor, HMO, telemedicine or pharmacy model? Compare the care pathways and conditions of Swiss basic health insurance.",
      label: "Health insurance models",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-5/5 models",
      body: "models/en",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    it: {
      path: "/it/modelli-assicurazione-malattia",
      title: "Modelli di cassa malati: HMO, Telmed 2027 | COLOS",
      description: "Modello standard, medico di famiglia, HMO, telemedicina o farmacia? Capisca le regole e le categorie 2027 per scegliere meglio la Sua LAMal.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "COLOS-5P FR-5/5 models",
      body: "models/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-30",
      label: "Modelli di assicurazione malattia"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health-models",
  searchIntent: "problem-solving",
  intentGroup: "health.models",
  audience: "Insured persons choosing a care model",
  userObjective: "Compare insurance models",
  uniqueValue: "Standard, family doctor, HMO, telmed, pharmacy models",
  primaryCta: "Ask about a care model",
  customerJourney: "Compare access rules and discuss a model compatible with the visitor’s care preferences.",
  conversionObjective: "Advice request (franchise_model)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "modèles assurance maladie",
      secondary: [
        "modèle hmo",
        "modèle telmed",
        "modèle médecin de famille"
      ]
    },
    de: {
      primary: "krankenkassenmodelle",
      secondary: [
        "hmo modell",
        "telmed modell",
        "hausarztmodell"
      ]
    },
    en: {
      primary: "swiss health insurance models",
      secondary: [
        "hmo model switzerland",
        "telmed model switzerland"
      ]
    },
    it: {
      primary: "modelli cassa malati",
      secondary: [
        "modello hmo",
        "modello telmed",
        "modello medico di famiglia"
      ]
    }
  }
}
