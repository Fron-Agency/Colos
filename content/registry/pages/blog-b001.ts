import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  "id": "blog-b001",
  "internal": "/blog/assurer-immatriculer-voiture-achat",
  "pageType": "article",
  "parentId": "blog",
  "indexable": true,
  "locales": {
    "fr": {
      "path": "/blog/assurer-immatriculer-voiture-achat",
      "title": "Première voiture en Suisse : achat et immatriculation",
      "description": "Préparez l’achat et le retrait de votre première voiture en Suisse. Vérifiez les documents, l’attestation d’assurance et les démarches cantonales.",
      "label": "Acheter et immatriculer sa première voiture en Suisse",
      "status": "published",
      "origin": "source",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B001",
      "updated": "2026-12-13"
    },
    "de": {
      "path": "/de/blog/auto-kaufen-versichern-einloesen",
      "title": "Erstes Auto in der Schweiz kaufen und einlösen",
      "description": "Vom Kauf bis zur Abholung: So planen Sie Fahrzeugausweis, Versicherungsnachweis, Kontrollschilder und die Anmeldung beim kantonalen Amt.",
      "label": "Das erste Auto in der Schweiz kaufen und einlösen",
      "status": "published",
      "origin": "translation",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B001",
      "updated": "2026-12-13"
    },
    "it": {
      "path": "/it/blog/assicurare-immatricolare-auto-acquistata",
      "title": "Prima auto in Svizzera: acquisto e immatricolazione",
      "description": "Dall’accordo di vendita al ritiro: documenti, attestato RC, targhe e passaggi da verificare presso l’ufficio cantonale.",
      "label": "Comprare e immatricolare la prima auto in Svizzera",
      "status": "published",
      "origin": "translation",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B001",
      "updated": "2026-12-13"
    },
    "en": {
      "path": "/en/blog/insure-register-newly-bought-car",
      "title": "First Car in Switzerland: Buying and Registration",
      "description": "Plan your first car purchase in Switzerland, from the sale documents and insurance certificate to cantonal registration, plates and collection.",
      "label": "Buying and registering your first car in Switzerland",
      "status": "published",
      "origin": "translation",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B001",
      "updated": "2026-12-13"
    }
  }
}

export const seo: PageSeo = {
  "id": "blog-b001",
  "searchIntent": "informational",
  "intentGroup": "blog.first-vehicle-registration",
  "audience": "First-time vehicle buyers in Switzerland",
  "userObjective": "Coordinate documents, insurance confirmation and cantonal registration before collection",
  "uniqueValue": "Domestic first-purchase logistics rather than policy selection or switching",
  "primaryCta": "Read the editorial checklist",
  "customerJourney": "Blog index to article with contextual editorial and official references",
  "conversionObjective": "Informational reader task completion",
  "geographicScope": "CH",
  "ownership": "preliminary",
  "keywords": {
    "fr": {
      "primary": "immatriculer une voiture après achat",
      "secondary": []
    },
    "de": {
      "primary": "erstes Auto kaufen und einlösen Schweiz",
      "secondary": []
    },
    "it": {
      "primary": "comprare e immatricolare la prima auto in Svizzera",
      "secondary": []
    },
    "en": {
      "primary": "buying and registering a first car in Switzerland",
      "secondary": []
    }
  }
}
