import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "health-franchise",
  internal: "/advice/health-franchise",
  pageType: "guide",
  category: "franchise_model",
  parentId: "health",
  relatedIds: [
    "calculator",
    "health-models",
    "switch-health"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/franchise-assurance-maladie",
      title: "Franchise assurance maladie : CHF 300 ou 2’500 ? | COLOS",
      description: "Franchise CHF 300 ou 2’500 en Suisse ? Comparez prime, quote-part et risque de frais médicaux avec des exemples clairs. Demandez conseil à COLOS.",
      label: "Franchise d’assurance-maladie",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "COLOS-5P FR-3/5 franchise",
      body: "franchise/fr",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    de: {
      path: "/de/krankenkasse-franchise-vergleichen",
      title: "Krankenkasse Franchise 300 oder 2500? | COLOS",
      description: "Welche Franchise ist für Sie sinnvoll? Vergleichen Sie Prämie, Selbstbehalt und mögliche Jahreskosten statt nur den Monatsbetrag.",
      label: "Franchise vergleichen",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-3/5 franchise",
      body: "franchise/de",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    en: {
      path: "/en/swiss-health-insurance-deductible",
      title: "Swiss Health Insurance Deductible: 300 vs 2500 | COLOS",
      description: "Compare a CHF 300 and CHF 2,500 deductible using total annual costs, cost sharing and realistic scenarios before choosing Swiss basic cover.",
      label: "Health insurance deductible",
      status: "published",
      origin: "translation",
      translationReview: "owner",
      document: "COLOS-5P FR-3/5 franchise",
      body: "franchise/en",
      updated: "2026-11-25",
      reviewBy: "2027-09-30"
    },
    it: {
      path: "/it/franchigia-assicurazione-malattia",
      title: "Franchigia cassa malati: CHF 300 o 2’500? | COLOS",
      description: "Franchigia di CHF 300 o 2500 in Svizzera? Confronti premio, aliquota percentuale e rischio di spese mediche con esempi chiari. Chieda consiglio a COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "COLOS-5P FR-3/5 franchise",
      body: "franchise/it",
      updated: "2026-12-03",
      reviewBy: "2027-09-30",
      label: "Franchigia dell’assicurazione malattia"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "health-franchise",
  searchIntent: "problem-solving",
  intentGroup: "health.deductible",
  audience: "Insured persons choosing a deductible",
  userObjective: "Understand and choose a deductible",
  uniqueValue: "CHF 300 vs 2,500 scenarios, cost sharing",
  primaryCta: "Ask about a deductible",
  customerJourney: "Assess premium and out-of-pocket trade-offs, then request help choosing a deductible.",
  conversionObjective: "Advice request (franchise_model)",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "franchise assurance maladie",
      secondary: [
        "franchise 300 ou 2500",
        "quote-part assurance maladie"
      ]
    },
    de: {
      primary: "krankenkasse franchise",
      secondary: [
        "franchise 300 oder 2500",
        "selbstbehalt krankenkasse"
      ]
    },
    en: {
      primary: "swiss health insurance deductible",
      secondary: [
        "deductible 300 vs 2500 switzerland"
      ]
    },
    it: {
      primary: "franchigia cassa malati",
      secondary: [
        "franchigia 300 o 2500",
        "aliquota percentuale cassa malati"
      ]
    }
  }
}
