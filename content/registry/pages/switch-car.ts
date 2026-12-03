import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "switch-car",
  internal: "/advice/switch-car",
  pageType: "guide",
  category: "car",
  parentId: "car",
  relatedIds: [
    "car",
    "car-quote"
  ],
  indexable: true,
  locales: {
    fr: {
      path: "/changer-assurance-auto",
      title: "Changer d’assurance voiture en Suisse : délais et conseils | COLOS",
      description: "Changer d’assurance auto en Suisse : délais de résiliation, hausse de prime, changement de véhicule et modèle de lettre. Examinez vos possibilités avec COLOS.",
      label: "Changer d’assurance voiture",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-10",
      body: "switch-car/fr",
      updated: "2026-11-26"
    },
    de: {
      path: "/de/autoversicherung-wechseln",
      title: "Autoversicherung wechseln Schweiz: Fristen & Tipps | COLOS",
      description: "Autoversicherung in der Schweiz wechseln: Kündigungsfristen, Prämienerhöhung, Fahrzeugwechsel und Musterbrief. Jetzt Wechselmöglichkeiten mit COLOS prüfen.",
      label: "Autoversicherung wechseln",
      status: "published",
      origin: "source",
      translationReview: "legacy",
      document: "DE-10",
      body: "switch-car/de",
      updated: "2026-11-24"
    },
    en: {
      path: "/en/switch-car-insurance",
      title: "Switching car insurance in Switzerland: deadlines & tips | COLOS",
      description: "Switch car insurance in Switzerland: notice periods, premium increases, changing vehicles and a template letter. Review your options with COLOS.",
      label: "Switch car insurance",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-10",
      body: "switch-car/en",
      updated: "2026-11-26"
    },
    it: {
      path: "/it/cambiare-assicurazione-auto",
      title: "Cambiare assicurazione auto in Svizzera | COLOS",
      description: "Cambiare assicurazione auto in Svizzera: termini di disdetta, aumento del premio, cambio di veicolo e modello di lettera. Esamini le Sue possibilità con COLOS.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      document: "DE-10",
      body: "switch-car/it",
      updated: "2026-12-03",
      label: "Cambiare assicurazione auto"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "switch-car",
  searchIntent: "informational",
  intentGroup: "car.switch",
  audience: "Drivers with an existing policy",
  userObjective: "Understand and complete a car insurance switch",
  uniqueValue: "Notice periods, special termination cases, template letter",
  primaryCta: "Discuss switching car insurance",
  customerJourney: "Check renewal or vehicle change circumstances and ask for replacement cover.",
  conversionObjective: "Car request form",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "changer assurance auto",
      secondary: [
        "résilier assurance voiture",
        "changer d’assurance voiture"
      ]
    },
    de: {
      primary: "autoversicherung wechseln",
      secondary: [
        "autoversicherung kündigen",
        "kündigungsfrist autoversicherung"
      ]
    },
    en: {
      primary: "switch car insurance switzerland",
      secondary: [
        "cancel car insurance switzerland"
      ]
    },
    it: {
      primary: "cambiare assicurazione auto",
      secondary: [
        "disdire assicurazione auto"
      ]
    }
  },
  overlaps: [
    {
      with: "car",
      decision: "DISTINCT",
      note: "Switching intent: notice periods, termination cases, letter template, bonus level.",
      date: "2026-11-25"
    }
  ]
}
