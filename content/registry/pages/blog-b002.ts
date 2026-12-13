import type { PageDefinition, PageSeo } from '../types'

export const page: PageDefinition = {
  "id": "blog-b002",
  "internal": "/blog/premiere-embauche-demarches-assurances",
  "pageType": "article",
  "parentId": "blog",
  "indexable": true,
  "locales": {
    "fr": {
      "path": "/blog/premiere-embauche-demarches-assurances",
      "title": "Première embauche en Suisse : checklist assurances",
      "description": "Avant le premier salaire, vérifiez la caisse de compensation, la couverture accidents, l’affiliation LPP et les règles de salaire en cas de maladie.",
      "label": "Première embauche en Suisse : la checklist des assurances employeur",
      "status": "published",
      "origin": "source",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B002",
      "updated": "2026-12-13"
    },
    "de": {
      "path": "/de/blog/erste-anstellung-versicherungscheckliste",
      "title": "Erste Anstellung in der Schweiz: Versicherungscheck",
      "description": "Von der Einstellung bis zur ersten Lohnabrechnung: Ausgleichskasse, Unfallversicherung, Pensionskasse und Lohnfortzahlung bei Krankheit prüfen.",
      "label": "Erste Anstellung in der Schweiz: Versicherungscheckliste bis zur ersten Lohnzahlung",
      "status": "published",
      "origin": "translation",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B002",
      "updated": "2026-12-13"
    },
    "it": {
      "path": "/it/blog/prima-assunzione-lista-assicurazioni",
      "title": "Prima assunzione in Svizzera: checklist assicurativa",
      "description": "Dall’inizio del rapporto alla prima paga: cassa di compensazione, infortuni, previdenza professionale e salario in caso di malattia.",
      "label": "Prima assunzione in Svizzera: la lista di controllo per il datore di lavoro",
      "status": "published",
      "origin": "translation",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B002",
      "updated": "2026-12-13"
    },
    "en": {
      "path": "/en/blog/first-employee-insurance-checklist",
      "title": "First Employee in Switzerland: Insurance Checklist",
      "description": "Prepare for a first hire in Switzerland. Check accident cover, pension enrolment, sickness pay and social contributions before the first payroll.",
      "label": "Hiring your first employee in Switzerland: an insurance checklist for employers",
      "status": "published",
      "origin": "translation",
      "translationReview": "ai",
      "document": "COLOS Phase 03 B002",
      "updated": "2026-12-13"
    }
  }
}

export const seo: PageSeo = {
  "id": "blog-b002",
  "searchIntent": "informational",
  "intentGroup": "blog.first-hire-insurance",
  "audience": "First-time Swiss employers",
  "userObjective": "Coordinate statutory and contractual checks from hiring to first payroll",
  "uniqueValue": "Cross-product employer preparation rather than occupational insurance, pension or daily allowance selection",
  "primaryCta": "Read the editorial checklist",
  "customerJourney": "Blog index to article with contextual editorial and official references",
  "conversionObjective": "Informational reader task completion",
  "geographicScope": "CH",
  "ownership": "preliminary",
  "keywords": {
    "fr": {
      "primary": "démarches assurances première embauche suisse",
      "secondary": []
    },
    "de": {
      "primary": "erste Mitarbeitende Versicherungen Checkliste Schweiz",
      "secondary": []
    },
    "it": {
      "primary": "prima assunzione assicurazioni lista Svizzera",
      "secondary": []
    },
    "en": {
      "primary": "first employee insurance checklist Switzerland",
      "secondary": []
    }
  }
}
