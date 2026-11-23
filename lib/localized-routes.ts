import { guides } from './advice-content'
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
      fr: variant(
        '/',
        'Courtier en assurances en Suisse',
        'COLOS SA vous accompagne pour comparer vos assurances maladie, voiture, ménage et prévoyance en Suisse.',
      ),
      de: variant(
        '/de/',
        'Versicherungsbroker in der Schweiz',
        'Besprechen Sie Ihre Versicherungen mit COLOS SA. Wir vergleichen Deckungen für Krankenkasse, Auto, Hausrat und Vorsorge.',
        '/de',
      ),
      it: draft(
        '/it/',
        'Broker assicurativo in Svizzera',
        'COLOS SA la aiuta a confrontare le coperture per la cassa malati, la casa, l’auto e la previdenza.',
      ),
      en: variant(
        '/en/',
        'Insurance broker in Switzerland',
        'Talk to COLOS SA about health, car, household and life insurance. Compare cover in the context of your needs in Switzerland.',
        '/en',
      ),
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
        'Découvrez le courtage en assurances de COLOS SA, son siège à Evionnaz et son bureau de vente à Renens.',
        '/about',
      ),
      de: variant(
        '/de/ueber-uns',
        'Über COLOS SA',
        'Lernen Sie das Versicherungsunternehmen COLOS SA mit Sitz in Evionnaz und Verkaufsbüro in Renens kennen.',
      ),
      en: variant(
        '/en/about',
        'About COLOS SA',
        'Meet the Swiss insurance brokerage based in Evionnaz with a sales office in Renens.',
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
        'Nos assurances en Suisse',
        'Explorez les couvertures proposées pour votre santé, votre ménage, vos déplacements et votre prévoyance.',
        '/services',
      ),
      de: variant(
        '/de/versicherungen',
        'Versicherungen für Ihren Alltag',
        'Entdecken Sie Versicherungen für Gesundheit, Haushalt, Mobilität und Vorsorge in der Schweiz.',
      ),
      it: draft(
        '/it/assicurazioni',
        'Le nostre assicurazioni',
        'Scopra le coperture per salute, casa, mobilità e previdenza in Svizzera.',
      ),
      en: variant(
        '/en/insurance',
        'Insurance services in Switzerland',
        'Explore insurance for your family, home, car, travel and financial protection in Switzerland.',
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
        'Indiquez votre besoin en assurance ou appelez notre équipe au +41 21 552 60 22.',
      ),
      de: variant(
        '/de/kontakt',
        'Kontakt zur Versicherungsberatung',
        'Beschreiben Sie Ihr Anliegen im Kontaktformular oder erreichen Sie COLOS SA unter +41 21 552 60 22.',
      ),
      it: draft(
        '/it/contatti',
        'Contatti e consulenza assicurativa',
        'Descriva le sue esigenze nel modulo o contatti COLOS SA al +41 21 552 60 22.',
      ),
      en: variant(
        '/en/contact',
        'Contact our insurance advisers',
        'Send COLOS SA your insurance enquiry or call the team on +41 21 552 60 22.',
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
        'Conseils et articles sur les assurances',
        'Retrouvez les sujets de la rédaction COLOS sur la famille, les voyages et la protection du ménage.',
      ),
      de: variant(
        '/de/blog',
        'Ratgeber zu Versicherungen',
        'Lesen Sie die Beiträge von COLOS zu Familie, Reisen und Versicherungsschutz für Ihren Haushalt.',
      ),
      en: variant(
        '/en/blog',
        'Insurance articles and guides',
        'Explore the COLOS editorial selection on insurance for travel, family and home.',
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

for (const guide of guides) {
  const variants: Page['variants'] = {}
  for (const lang of languages) {
    const data = guide.editions[lang]
    if (data) variants[lang] = draft(data.path, data.title, data.description)
  }
  pages.push({
    id: guide.id,
    internal: '/advice/' + guide.id,
    category: guide.category,
    indexable: true,
    variants,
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
