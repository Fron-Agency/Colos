import type { LandingMeta, LandingStatus } from './types'

type Lang = 'fr' | 'de' | 'it' | 'en'

// Publication switch for the five health landing groups (15 pages: newcomers, newborn,
// franchise, family, models). Set to 'published' only after owner, legal, editorial and
// translation approval; all three languages of every group then go live together.
export const healthLandingStatus: LandingStatus = 'published'

// Metadata only. This file is shared with client code (routing, language switcher),
// so page bodies live in separate files loaded by the server page.
// `draft` variants are not served in production, not in the sitemap and not in hreflang.
export const landings: {
  id: string
  category: string
  variants: Partial<Record<Lang, LandingMeta>>
}[] = [
  {
    id: 'switch-health',
    category: 'basic-health',
    variants: {
      fr: {
        path: '/changer-caisse-maladie',
        title: 'Changer de caisse maladie en 2027 : Guide | COLOS',
        description:
          'Changer de caisse maladie en Suisse : délai du 30 novembre 2026, démarches, lettre de résiliation et erreurs à éviter. Demandez conseil à COLOS.',
        label: 'Changer de caisse maladie',
        status: 'published',
        origin: 'source',
        document: 'FR-03',
        updated: '2026-11-23',
        reviewBy: '2026-12-01',
      },
      de: {
        path: '/de/krankenkasse-wechseln',
        title: 'Krankenkasse wechseln 2027: Fristen & Anleitung | COLOS',
        description:
          'Krankenkasse wechseln 2027: Kündigungsfrist, Musterbrief und die wichtigsten Schritte. Prüfen Sie Ihre Möglichkeiten und fragen Sie COLOS um Rat.',
        label: 'Krankenkasse wechseln',
        status: 'published',
        origin: 'source',
        document: 'DE-07',
        updated: '2026-11-23',
        reviewBy: '2026-12-01',
      },
      en: {
        path: '/en/switch-health-insurance',
        title: 'Switching health insurance in 2027: deadlines & guide | COLOS',
        description:
          'Switch your Swiss health insurer for 2027: cancellation deadline, template letter and the key steps. Review your options and ask COLOS for advice.',
        label: 'Switch health insurance',
        status: 'draft',
        origin: 'translation',
        document: 'DE-07 / FR-03',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
    },
  },
  {
    id: 'lausanne',
    category: 'basic-health',
    variants: {
      fr: {
        // URL kept until a slug change is approved (spec §5: GSC/backlinks review first).
        path: '/courtier-assurance-lausanne',
        title: 'Conseil en assurance maladie près de Lausanne | COLOS',
        description:
          'Assurance maladie près de Lausanne : primes 2027, franchise, modèle de soins et changement de caisse. COLOS SA vous conseille depuis son bureau de Renens.',
        label: 'Conseil en assurance maladie près de Lausanne',
        status: 'published',
        origin: 'source',
        document: 'FR-02 (health-only revision)',
        updated: '2026-11-24',
      },
    },
  },
  {
    id: 'health-quote',
    category: 'basic-health',
    variants: {
      de: {
        path: '/de/krankenkassenofferte',
        title: 'Krankenkassenofferte anfragen in der Schweiz | COLOS',
        description:
          'Krankenkassenofferte anfragen: Grundversicherung oder Zusatzversicherung prüfen, Prämien verstehen und persönliche Beratung bei COLOS anfordern.',
        label: 'Krankenkassenofferte',
        status: 'published',
        origin: 'source',
        document: 'DE-09',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
      fr: {
        path: '/offre-assurance-maladie',
        title: 'Demander une offre d’assurance maladie en Suisse | COLOS',
        description:
          'Demander une offre d’assurance maladie : examiner l’assurance de base ou complémentaire, comprendre les primes et obtenir un conseil personnalisé de COLOS.',
        label: 'Offre d’assurance maladie',
        status: 'draft',
        origin: 'translation',
        document: 'DE-09',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
      en: {
        path: '/en/health-insurance-quote',
        title: 'Request a health insurance quote in Switzerland | COLOS',
        description:
          'Request a Swiss health insurance quote: review basic or supplementary cover, understand premiums and ask COLOS for personal advice.',
        label: 'Health insurance quote',
        status: 'draft',
        origin: 'translation',
        document: 'DE-09',
        updated: '2026-11-24',
        reviewBy: '2026-12-01',
      },
    },
  },
  {
    // COLOS 5-page package: one logical page, three localized drafts published together.
    id: 'health-newcomers',
    category: 'new_to_switzerland',
    variants: {
      fr: {
        path: '/assurance-maladie-nouveaux-arrivants',
        title: 'Assurance maladie nouveaux arrivants en Suisse | COLOS',
        description:
          'Vous venez vivre en Suisse ? Comprenez vos obligations LAMal, les délais et les options de caisse-maladie. Préparez votre demande de conseil COLOS.',
        label: 'Assurance-maladie pour les nouveaux arrivants',
        status: healthLandingStatus,
        origin: 'source',
        document: 'COLOS-5P FR-1/5 newcomers',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      de: {
        path: '/de/krankenkasse-neuzuzueger',
        title: 'Krankenkasse für Neuzuzüger in der Schweiz | COLOS',
        description:
          'Neu in der Schweiz? Erfahren Sie, wann Sie eine Krankenkasse benötigen, welche Fristen gelten und wie Sie Ihre Grundversicherung vergleichen.',
        label: 'Krankenkasse für Neuzuzüger',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-1/5 newcomers',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      en: {
        path: '/en/health-insurance-newcomers-switzerland',
        title: 'Health Insurance for Newcomers to Switzerland | COLOS',
        description:
          'Moving to Switzerland? Learn about compulsory health cover, enrolment deadlines, costs and options before requesting tailored guidance.',
        label: 'Health insurance for newcomers',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-1/5 newcomers',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
    },
  },
  {
    // COLOS 5-page package: one logical page, three localized drafts published together.
    id: 'health-newborn',
    category: 'family_children',
    variants: {
      fr: {
        path: '/assurance-maladie-bebe',
        title: 'Assurance maladie bébé en Suisse : démarches | COLOS',
        description:
          'Préparez l’assurance-maladie de votre bébé en Suisse : inscription, délai de 3 mois, franchise enfant et primes. Demandez un conseil à COLOS.',
        label: 'Assurance-maladie pour bébé',
        status: healthLandingStatus,
        origin: 'source',
        document: 'COLOS-5P FR-2/5 newborn',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      de: {
        path: '/de/krankenkasse-baby',
        title: 'Krankenkasse fürs Baby in der Schweiz | COLOS',
        description:
          'Wann muss Ihr Baby versichert sein? Erfahren Sie, was vor und nach der Geburt für Grundversicherung, Fristen und Kinderprämien wichtig ist.',
        label: 'Krankenkasse fürs Baby',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-2/5 newborn',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      en: {
        path: '/en/baby-health-insurance-switzerland',
        title: 'Baby Health Insurance in Switzerland | COLOS',
        description:
          'Preparing for a baby in Switzerland? Understand newborn health insurance, enrolment deadlines and how to review available basic cover.',
        label: 'Baby health insurance',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-2/5 newborn',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
    },
  },
  {
    // COLOS 5-page package: one logical page, three localized drafts published together.
    id: 'health-franchise',
    category: 'franchise_model',
    variants: {
      fr: {
        path: '/franchise-assurance-maladie',
        title: 'Franchise assurance maladie : CHF 300 ou 2’500 ? | COLOS',
        description:
          'Franchise CHF 300 ou 2’500 en Suisse ? Comparez prime, quote-part et risque de frais médicaux avec des exemples clairs. Demandez conseil à COLOS.',
        label: 'Franchise d’assurance-maladie',
        status: healthLandingStatus,
        origin: 'source',
        document: 'COLOS-5P FR-3/5 franchise',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      de: {
        path: '/de/krankenkasse-franchise-vergleichen',
        title: 'Krankenkasse Franchise 300 oder 2500? | COLOS',
        description:
          'Welche Franchise ist für Sie sinnvoll? Vergleichen Sie Prämie, Selbstbehalt und mögliche Jahreskosten statt nur den Monatsbetrag.',
        label: 'Franchise vergleichen',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-3/5 franchise',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      en: {
        path: '/en/swiss-health-insurance-deductible',
        title: 'Swiss Health Insurance Deductible: 300 vs 2500 | COLOS',
        description:
          'Compare a CHF 300 and CHF 2,500 deductible using total annual costs, cost sharing and realistic scenarios before choosing Swiss basic cover.',
        label: 'Health insurance deductible',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-3/5 franchise',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
    },
  },
  {
    // COLOS 5-page package: one logical page, three localized drafts published together.
    id: 'health-family',
    category: 'family_children',
    variants: {
      fr: {
        path: '/assurance-maladie-famille',
        title: 'Assurance maladie famille en Suisse | COLOS',
        description:
          'Comparez les assurances-maladie des parents et des enfants : primes, franchises, modèles et choix adaptés à chaque membre du foyer.',
        label: 'Assurance-maladie pour la famille',
        status: healthLandingStatus,
        origin: 'source',
        document: 'COLOS-5P FR-4/5 family',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      de: {
        path: '/de/krankenkasse-familie',
        title: 'Krankenkasse für Familien in der Schweiz | COLOS',
        description:
          'Vergleichen Sie die Grundversicherung für Eltern und Kinder: Prämien, Franchisen, Modelle und die Bedürfnisse der ganzen Familie.',
        label: 'Krankenkasse für Familien',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-4/5 family',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      en: {
        path: '/en/family-health-insurance-switzerland',
        title: 'Family Health Insurance in Switzerland | COLOS',
        description:
          'Compare Swiss compulsory health insurance for parents and children, with practical guidance on premiums, deductibles and care models.',
        label: 'Family health insurance',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-4/5 family',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
    },
  },
  {
    // COLOS 5-page package: one logical page, three localized drafts published together.
    id: 'health-models',
    category: 'franchise_model',
    variants: {
      fr: {
        path: '/modeles-assurance-maladie',
        title: 'Modèles assurance maladie : HMO, Telmed, 2027 | COLOS',
        description:
          'Modèle standard, médecin de famille, HMO, télémédecine ou pharmacie ? Comprenez les règles et catégories 2027 pour mieux choisir votre LAMal.',
        label: 'Modèles d’assurance-maladie',
        status: healthLandingStatus,
        origin: 'source',
        document: 'COLOS-5P FR-5/5 models',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      de: {
        path: '/de/krankenkassenmodelle-vergleichen',
        title: 'Krankenkassenmodelle vergleichen: HMO & Co. | COLOS',
        description:
          'Hausarzt, HMO, Telmed oder Apothekenmodell? Verstehen Sie die Regeln und Modellkategorien für 2027, bevor Sie Ihre Kasse wählen.',
        label: 'Krankenkassenmodelle',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-5/5 models',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
      en: {
        path: '/en/swiss-health-insurance-models',
        title: 'Swiss Health Insurance Models Explained | COLOS',
        description:
          'Standard, family doctor, HMO, telemedicine or pharmacy model? Compare the care pathways and conditions of Swiss basic health insurance.',
        label: 'Health insurance models',
        status: healthLandingStatus,
        origin: 'translation',
        document: 'COLOS-5P FR-5/5 models',
        updated: '2026-11-25',
        reviewBy: '2027-09-30',
      },
    },
  },
  {
    id: 'switch-car',
    category: 'car',
    variants: {
      de: {
        path: '/de/autoversicherung-wechseln',
        title: 'Autoversicherung wechseln Schweiz: Fristen & Tipps | COLOS',
        description:
          'Autoversicherung in der Schweiz wechseln: Kündigungsfristen, Prämienerhöhung, Fahrzeugwechsel und Musterbrief. Jetzt Wechselmöglichkeiten mit COLOS prüfen.',
        label: 'Autoversicherung wechseln',
        status: 'published',
        origin: 'source',
        document: 'DE-10',
        updated: '2026-11-24',
      },
      fr: {
        path: '/changer-assurance-voiture',
        title: 'Changer d’assurance voiture en Suisse : délais et conseils | COLOS',
        description:
          'Changer d’assurance auto en Suisse : délais de résiliation, hausse de prime, changement de véhicule et modèle de lettre. Examinez vos possibilités avec COLOS.',
        label: 'Changer d’assurance voiture',
        status: 'draft',
        origin: 'translation',
        document: 'DE-10',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/switch-car-insurance',
        title: 'Switching car insurance in Switzerland: deadlines & tips | COLOS',
        description:
          'Switch car insurance in Switzerland: notice periods, premium increases, changing vehicles and a template letter. Review your options with COLOS.',
        label: 'Switch car insurance',
        status: 'draft',
        origin: 'translation',
        document: 'DE-10',
        updated: '2026-11-24',
      },
    },
  },  {
    id: 'liability',
    category: 'private-liability',
    variants: {
      de: {
        path: '/de/privathaftpflichtversicherung',
        title: 'Privathaftpflichtversicherung vergleichen | COLOS',
        description:
          'Privathaftpflicht in der Schweiz vergleichen: Mieterschäden, Kosten, Familien und Deckungssummen. Prüfen Sie Ihren Schutz und fragen Sie COLOS an.',
        label: 'Privathaftpflichtversicherung',
        status: 'published',
        origin: 'source',
        document: 'DE-08',
        updated: '2026-11-24',
      },
      fr: {
        path: '/assurance-responsabilite-civile',
        title: 'Comparer l’assurance responsabilité civile privée | COLOS',
        description:
          'Comparer la RC privée en Suisse : dégâts locatifs, coûts, familles et sommes d’assurance. Vérifiez votre protection et contactez COLOS.',
        label: 'Responsabilité civile privée',
        status: 'draft',
        origin: 'translation',
        document: 'DE-08',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/personal-liability-insurance',
        title: 'Compare personal liability insurance in Switzerland | COLOS',
        description:
          'Compare personal liability insurance in Switzerland: tenant damage, costs, families and cover limits. Check your protection and contact COLOS.',
        label: 'Personal liability insurance',
        status: 'draft',
        origin: 'translation',
        document: 'DE-08',
        updated: '2026-11-24',
      },
    },
  },  {
    // FR-04: quote-request intent. The general car page stays /services/assurance-voiture.
    id: 'car-quote',
    category: 'car',
    variants: {
      fr: {
        path: '/devis-assurance-auto',
        title: 'Devis assurance auto en Suisse | COLOS',
        description:
          'Demandez un devis d’assurance auto en Suisse. Responsabilité civile, casco partielle ou complète : présentez votre véhicule et vos besoins à COLOS.',
        label: 'Devis assurance auto',
        status: 'published',
        origin: 'source',
        document: 'FR-04',
        updated: '2026-11-24',
      },
      de: {
        path: '/de/autoversicherung-offerte',
        title: 'Autoversicherung Offerte anfragen in der Schweiz | COLOS',
        description:
          'Offerte für eine Autoversicherung in der Schweiz anfragen: Haftpflicht, Teilkasko oder Vollkasko. Stellen Sie COLOS Ihr Fahrzeug und Ihre Bedürfnisse vor.',
        label: 'Autoversicherung Offerte',
        status: 'draft',
        origin: 'translation',
        document: 'FR-04',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/car-insurance-quote',
        title: 'Car insurance quote in Switzerland | COLOS',
        description:
          'Request a car insurance quote in Switzerland. Liability, partial or fully comprehensive cover: tell COLOS about your vehicle and your needs.',
        label: 'Car insurance quote',
        status: 'draft',
        origin: 'translation',
        document: 'FR-04',
        updated: '2026-11-24',
      },
    },
  },  {
    id: 'travel-quote',
    category: 'travel',
    variants: {
      fr: {
        path: '/devis-assurance-voyage',
        title: 'Devis assurance voyage en Suisse | COLOS',
        description:
          'Demandez un devis d’assurance voyage en Suisse. Annulation, assistance, rapatriement ou bagages : indiquez vos besoins à COLOS.',
        label: 'Devis assurance voyage',
        status: 'published',
        origin: 'source',
        document: 'FR-05',
        updated: '2026-11-24',
      },
      de: {
        path: '/de/reiseversicherung-offerte',
        title: 'Reiseversicherung: Offerte anfragen in der Schweiz | COLOS',
        description:
          'Offerte für eine Reiseversicherung anfragen: Annullierung, Assistance, Rückführung oder Gepäck. Teilen Sie COLOS Ihre Bedürfnisse mit.',
        label: 'Offerte Reiseversicherung',
        status: 'draft',
        origin: 'translation',
        document: 'FR-05',
        updated: '2026-11-24',
      },
      en: {
        path: '/en/travel-insurance-quote',
        title: 'Travel insurance quote in Switzerland | COLOS',
        description:
          'Request a travel insurance quote in Switzerland. Cancellation, assistance, repatriation or baggage: tell COLOS what you need.',
        label: 'Travel insurance quote',
        status: 'draft',
        origin: 'translation',
        document: 'FR-05',
        updated: '2026-11-24',
      },
    },
  },]
