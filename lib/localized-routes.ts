import { serviceSummaries } from './service-summaries'
import { landings } from '../content/landing/manifest'

export const origin = 'https://colos.ch'
export const languages = ['fr', 'de', 'it', 'en'] as const
export type Language = (typeof languages)[number]
export type Variant = {
  path: string
  title: string
  description: string
  published: boolean
  aliases: string[]
  // Short name for breadcrumbs and link text (defaults to title).
  label?: string
  // Last meaningful content change, used as sitemap lastmod.
  updated?: string
}
export type Page = {
  id: string
  internal: string
  indexable: boolean
  category?: string
  variants: Partial<Record<Language, Variant>>
}

// Paths are explicit public URLs. The internal path selects the existing App Router component.
function variant(
  path: string,
  title: string,
  description: string,
  ...aliases: string[]
): Variant {
  return { path, title, description, aliases, published: true }
}
function draft(path: string, title: string, description: string): Variant {
  return { ...variant(path, title, description), published: false }
}

export const pages: Page[] = [
  {
    id: 'home',
    internal: '/',
    indexable: true,
    variants: {
      // FR-01 / DE-01 SEO titles and meta descriptions. `label` keeps breadcrumbs short.
      fr: {
        ...variant(
          '/',
          'Comparer son assurance maladie en Suisse | COLOS',
          'Assurance maladie en Suisse : primes 2027, franchise, modèle de soins et changement de caisse. Envoyez une demande de conseil à COLOS SA.',
        ),
        label: 'Assurance maladie en Suisse',
      },
      de: {
        ...variant(
          '/de/',
          'Krankenkassenberatung Schweiz | COLOS',
          'Krankenkasse in der Schweiz prüfen: Prämien 2027, Franchise, Modelle und Wechsel. Persönliche Anfrage bei COLOS.',
          '/de',
        ),
        label: 'Krankenkassenberatung in der Schweiz',
      },
      it: draft(
        '/it/',
        'Consulenza sull’assicurazione malattia in Svizzera',
        'COLOS SA la aiuta a capire premi, franchigia, modelli e cambio di cassa malati in Svizzera.',
      ),
      en: {
        ...variant(
          '/en/',
          'Swiss Health Insurance Advice & Comparison | COLOS',
          'Understand Swiss basic health insurance, deductibles and provider-switch rules. Send a health-insurance consultation request to COLOS.',
          '/en',
        ),
        label: 'Swiss health insurance advice',
      },
    },
  },
  {
    id: 'calculator',
    internal: '/calculator',
    indexable: true,
    category: 'basic-health',
    variants: {
      fr: variant(
        '/calculateur',
        'Calculateur de primes maladie',
        'Comparez les primes de l’assurance de base selon votre lieu de résidence, votre année de naissance et votre franchise.',
        '/calculator',
      ),
      de: variant(
        '/de/praemienrechner',
        'Prämienrechner für die Krankenkasse',
        'Vergleichen Sie die Grundversicherungsprämien für Ihren Wohnort und Ihre Franchise und fordern Sie eine persönliche Offerte an.',
      ),
      en: variant(
        '/en/calculator',
        'Swiss health insurance premium calculator',
        'Compare basic health insurance premiums by municipality, year of birth and deductible, then request an offer.',
      ),
    },
  },
  {
    id: 'about',
    internal: '/about',
    indexable: true,
    variants: {
      fr: variant(
        '/a-propos',
        'À propos de COLOS SA',
        'COLOS SA, conseil en assurance maladie en Suisse : siège à Evionnaz et bureau de vente à Renens, près de Lausanne.',
        '/about',
      ),
      de: variant(
        '/de/ueber-uns',
        'Über COLOS SA',
        'COLOS SA berät zur Krankenversicherung in der Schweiz – mit Sitz in Evionnaz und Verkaufsbüro in Renens.',
      ),
      en: variant(
        '/en/about',
        'About COLOS SA',
        'COLOS SA provides Swiss health insurance advice, with its registered office in Evionnaz and a sales office in Renens.',
      ),
    },
  },
  {
    id: 'services',
    internal: '/services',
    indexable: true,
    variants: {
      fr: variant(
        '/assurances',
        'Assurance maladie en Suisse : les thèmes clés',
        'Assurance de base LAMal, primes 2027, franchise, modèles de soins et changement de caisse : choisissez le sujet qui vous concerne.',
        '/services',
      ),
      de: variant(
        '/de/versicherungen',
        'Krankenversicherung in der Schweiz: die wichtigsten Themen',
        'Grundversicherung (KVG), Prämien 2027, Franchise, Versicherungsmodelle und Kassenwechsel: Wählen Sie Ihr Thema.',
      ),
      it: draft(
        '/it/assicurazioni',
        'Assicurazione malattia in Svizzera',
        'Assicurazione di base, premi, franchigia, modelli e cambio di cassa malati.',
      ),
      en: variant(
        '/en/insurance',
        'Swiss health insurance topics',
        'Basic health insurance (KVG/LAMal), 2027 premiums, deductibles, care models and switching insurer: choose your topic.',
      ),
    },
  },
  {
    id: 'contact',
    internal: '/contact',
    indexable: true,
    variants: {
      fr: variant(
        '/contact',
        'Contacter COLOS SA',
        'Posez votre question sur l’assurance maladie ou appelez notre équipe au +41 21 552 60 22.',
      ),
      de: variant(
        '/de/kontakt',
        'Kontakt zur Krankenkassenberatung',
        'Beschreiben Sie Ihr Anliegen zur Krankenversicherung im Kontaktformular oder erreichen Sie COLOS SA unter +41 21 552 60 22.',
      ),
      it: draft(
        '/it/contatti',
        'Contatti e consulenza sull’assicurazione malattia',
        'Descriva le sue esigenze nel modulo o contatti COLOS SA al +41 21 552 60 22.',
      ),
      en: variant(
        '/en/contact',
        'Contact our health insurance advisers',
        'Send COLOS SA your health insurance enquiry or call the team on +41 21 552 60 22.',
      ),
    },
  },
  {
    id: 'blog',
    internal: '/blog',
    indexable: true,
    variants: {
      fr: variant(
        '/blog',
        'Guides sur l’assurance maladie',
        'Guides COLOS sur l’assurance maladie en Suisse : primes, franchises, modèles de soins et changement de caisse.',
      ),
      de: variant(
        '/de/blog',
        'Ratgeber zur Krankenversicherung',
        'Ratgeber von COLOS zur Krankenversicherung in der Schweiz: Prämien, Franchise, Modelle und Kassenwechsel.',
      ),
      en: variant(
        '/en/blog',
        'Health insurance guides',
        'COLOS guides to Swiss health insurance: premiums, deductibles, care models and switching insurer.',
      ),
    },
  },
  {
    id: 'privacy',
    internal: '/privacy',
    indexable: true,
    variants: {
      fr: variant(
        '/confidentialite',
        'Politique de confidentialité',
        'Comment COLOS SA traite les données personnelles transmises sur son site et dans ses formulaires.',
        '/privacy',
      ),
      de: variant(
        '/de/datenschutz',
        'Datenschutzerklärung',
        'Erfahren Sie, wie COLOS SA personenbezogene Daten aus Websitebesuchen und Anfragen bearbeitet.',
      ),
      it: draft(
        '/it/protezione-dei-dati',
        'Protezione dei dati',
        'Come COLOS SA tratta i dati personali trasmessi durante una visita al sito o una richiesta di consulenza.',
      ),
      en: variant(
        '/en/privacy',
        'Privacy policy',
        'Read how COLOS SA processes personal information from website visits and insurance enquiries.',
      ),
    },
  },
  {
    id: 'legal',
    internal: '/impressum',
    indexable: true,
    variants: {
      fr: variant(
        '/mentions-legales',
        'Mentions légales',
        'Coordonnées, identification de la société et informations légales concernant le site de COLOS SA.',
        '/impressum',
      ),
      de: variant(
        '/de/impressum',
        'Impressum',
        'Firmenangaben, Kontakt und rechtliche Hinweise zur Website von COLOS SA.',
      ),
      it: draft(
        '/it/note-legali',
        'Note legali',
        'Recapiti, dati societari e informazioni legali sul sito di COLOS SA.',
      ),
      en: variant(
        '/en/legal-notice',
        'Legal notice',
        'Company identification, contact details and legal information for the COLOS SA website.',
      ),
    },
  },
  {
    id: 'confirmation',
    internal: '/thank-you',
    indexable: false,
    variants: {
      fr: variant(
        '/merci',
        'Demande transmise',
        'Confirmation de votre demande à COLOS SA.',
        '/thank-you',
      ),
      de: variant(
        '/de/danke',
        'Anfrage übermittelt',
        'Bestätigung Ihrer Anfrage an COLOS SA.',
      ),
      en: variant(
        '/en/thank-you',
        'Request received',
        'Confirmation of your enquiry to COLOS SA.',
      ),
    },
  },
]

type ServiceRow = [
  id: string,
  category: string,
  french: string,
  german: string,
  italian: string,
  english: string,
  oldGerman: string,
  oldEnglish: string,
]
const services: ServiceRow[] = [
  [
    'health',
    'basic-health',
    'assurance-sante',
    'krankenversicherung',
    'assicurazione-malattia',
    'health-insurance',
    'krankenversicherung',
    'health-insurance',
  ],
  [
    'life',
    'life',
    'assurance-vie',
    'lebensversicherung',
    'assicurazione-vita',
    'life-insurance',
    'lebensversicherung',
    'life-insurance',
  ],
  [
    'legal-protection',
    'juridique',
    'assurance-protection-juridique',
    'rechtsschutzversicherung',
    'assicurazione-protezione-giuridica',
    'legal-protection-insurance',
    'rechtsschutzversicherung',
    'legal-protection-insurance',
  ],
  [
    'household',
    'home',
    'assurance-habitation',
    'hausratversicherung',
    'assicurazione-economia-domestica',
    'household-insurance',
    'haushaltsversicherung',
    'home-insurance',
  ],
  [
    'travel',
    'travel',
    'assurance-voyage',
    'reiseversicherung',
    'assicurazione-viaggio',
    'travel-insurance',
    'reiseversicherung',
    'travel-insurance',
  ],
  [
    'pets',
    'animaux',
    'assurance-animaux',
    'tierversicherung',
    'assicurazione-animali',
    'pet-insurance',
    'tierversicherung',
    'pet-insurance',
  ],
  [
    'car',
    'car',
    'assurance-voiture',
    'autoversicherung',
    'assicurazione-auto',
    'car-insurance',
    'autoversicherung',
    'car-insurance',
  ],
]
for (const [
  id,
  category,
  french,
  german,
  italian,
  english,
  oldGerman,
  oldEnglish,
] of services) {
  const copy = serviceSummaries[id]
  const internal = '/services/' + french
  pages.push({
    id,
    internal,
    category,
    indexable: true,
    variants: {
      fr: variant(internal, ...copy.fr, '/assurances/' + french),
      de: variant(
        '/de/' + german,
        ...copy.de,
        '/de/versicherungen/' + oldGerman,
      ),
      en: variant('/en/' + english, ...copy.en, '/en/insurance/' + oldEnglish),
      it: draft('/it/' + italian, ...copy.it),
    },
  })
}

// Structured SEO landing pages (content/landing). Only `published` variants are served and indexed.
for (const landing of landings) {
  const variants: Page['variants'] = {}
  for (const lang of languages) {
    const meta = landing.variants[lang]
    if (meta)
      variants[lang] = {
        path: meta.path,
        title: meta.title,
        description: meta.description,
        label: meta.label,
        updated: meta.updated,
        aliases: [],
        published: meta.status === 'published',
      }
  }
  pages.push({
    id: landing.id,
    internal: '/advice/' + landing.id,
    category: landing.category,
    indexable: true,
    variants,
  })
}

export function pageById(id: string) {
  return pages.find((page) => page.id === id)
}

export function isLanguage(value: unknown): value is Language {
  return languages.some((lang) => value === lang)
}

export const previewDrafts = process.env.NEXT_PUBLIC_SEO_REVIEW === '1'
export function available(page: Page, lang: Language) {
  const v = page.variants[lang]
  return v && (v.published || previewDrafts) ? v : undefined
}

const byInternal = new Map(pages.map((page) => [page.internal, page]))
export function pageFor(path: string) {
  return byInternal.get(path)
}

export function localizedHref(href: string, lang: Language): string {
  const [path] = href.split(/[?#]/, 1)
  const page = pageFor(path)
  if (!page) return href
  const v = available(page, lang)
  if (!v) throw new Error(`Missing ${lang} destination for ${page.id}`)
  return v.path + href.slice(path.length)
}

export function matchLocalizedPath(input: string) {
  const normalized = input.replace(/\/+$/, '') || '/'
  // Historically /fr plus a recognized public French path redirected to its unprefixed version.
  const frenchPrefix = normalized === '/fr' || normalized.startsWith('/fr/')
  const lookup = frenchPrefix ? normalized.slice(3) || '/' : normalized
  for (const page of pages) {
    for (const lang of languages) {
      if (frenchPrefix && lang !== 'fr') continue
      const v = available(page, lang)
      if (
        v &&
        (v.path === lookup ||
          v.path === lookup + '/' ||
          (!frenchPrefix && v.aliases.includes(lookup)) ||
          (frenchPrefix &&
            v.aliases.includes(lookup) &&
            lookup.startsWith('/assurances/')))
      ) {
        return { page, path: page.internal, lang, variant: v }
      }
    }
  }
}

export function alternates(page: Page) {
  const urls: Record<string, string> = {}
  if (page.indexable)
    for (const lang of languages) {
      const v = page.variants[lang]
      if (v?.published) urls[lang + '-CH'] = origin + v.path
    }
  if (page.id === 'home') urls['x-default'] = origin + '/'
  return urls
}
