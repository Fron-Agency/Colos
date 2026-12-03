import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  id: "home",
  internal: "/",
  pageType: "home",
  indexable: true,
  locales: {
    fr: {
      path: "/",
      title: "Courtier en assurances en Suisse : maladie, auto, ménage | COLOS",
      description: "Comparez vos primes maladie 2027 en ligne et demandez un conseil pour votre assurance voiture, ménage, RC, 3e pilier, protection juridique, voyage ou animaux.",
      label: "Courtier en assurances en Suisse",
      status: "published",
      origin: "source",
      translationReview: "legacy"
    },
    de: {
      path: "/de/",
      title: "Versicherungsbroker Schweiz: Krankenkasse, Auto, Hausrat | COLOS",
      description: "Krankenkassenprämien 2027 online vergleichen und Beratung zu Auto, Hausrat, Haftpflicht, Säule 3, Rechtsschutz, Reise- oder Tierversicherung anfragen.",
      label: "Versicherungsberatung in der Schweiz",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      aliases: [
        "/de"
      ]
    },
    en: {
      path: "/en/",
      title: "Insurance Broker in Switzerland: Health, Car, Home | COLOS",
      description: "Compare 2027 Swiss health insurance premiums online and ask for advice on car, household, liability, pillar 3, legal protection, travel or pet insurance.",
      label: "Insurance advice in Switzerland",
      status: "published",
      origin: "translation",
      translationReview: "legacy",
      aliases: [
        "/en"
      ]
    },
    it: {
      path: "/it/",
      title: "Broker assicurativo in Svizzera: malattia, auto, casa | COLOS",
      description: "Confronti online i premi malattia 2027 e chieda una consulenza per l’assicurazione auto, economia domestica, RC, 3° pilastro, protezione giuridica, viaggio o animali.",
      status: "published",
      origin: "translation",
      translationReview: "ai",
      updated: "2026-12-03",
      label: "Broker assicurativo in Svizzera"
    }
  }
}

// Keyword ownership (script-only). Preliminary: no keyword-volume or Search Console data yet.
export const seo: PageSeo = {
  id: "home",
  searchIntent: "navigational",
  intentGroup: "brand.home",
  audience: "Swiss residents looking for an insurance broker",
  userObjective: "Find a broker for several insurance lines",
  uniqueValue: "General brokerage positioning across all lines",
  primaryCta: "Request broker advice",
  customerJourney: "Choose a line or describe a multi-policy need, then request a call or email.",
  conversionObjective: "Request advice / start the health premium calculator",
  geographicScope: "CH",
  ownership: "preliminary",
  keywords: {
    fr: {
      primary: "courtier en assurances suisse",
      secondary: [
        "courtier assurance",
        "conseil en assurances"
      ]
    },
    de: {
      primary: "versicherungsbroker schweiz",
      secondary: [
        "versicherungsmakler schweiz",
        "versicherungsberatung"
      ]
    },
    en: {
      primary: "insurance broker switzerland",
      secondary: [
        "insurance advice switzerland"
      ]
    },
    it: {
      primary: "broker assicurativo svizzera",
      secondary: [
        "consulenza assicurativa"
      ]
    }
  }
}
