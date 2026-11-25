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
          'Courtier en assurances en Suisse : maladie, auto, ménage | COLOS',
          'Comparez vos primes maladie 2027 en ligne et demandez un conseil pour votre assurance voiture, ménage, RC, 3e pilier, protection juridique, voyage ou animaux.',
        ),
        label: 'Courtier en assurances en Suisse',
      },
      de: {
        ...variant(
          '/de/',
          'Versicherungsbroker Schweiz: Krankenkasse, Auto, Hausrat | COLOS',
          'Krankenkassenprämien 2027 online vergleichen und Beratung zu Auto, Hausrat, Haftpflicht, Säule 3, Rechtsschutz, Reise- oder Tierversicherung anfragen.',
          '/de',
        ),
        label: 'Versicherungsberatung in der Schweiz',
      },
      it: draft(
        '/it/',
        'Consulenza assicurativa in Svizzera',
        'COLOS SA la aiuta a capire le sue assicurazioni in Svizzera: malattia, auto, economia domestica, previdenza e altro.',
      ),
      en: {
        ...variant(
          '/en/',
          'Insurance Broker in Switzerland: Health, Car, Home | COLOS',
          'Compare 2027 Swiss health insurance premiums online and ask for advice on car, household, liability, pillar 3, legal protection, travel or pet insurance.',
          '/en',
        ),
        label: 'Insurance advice in Switzerland',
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
        'Calculateur de primes d’assurance maladie 2027',
        'Comparez les primes de l’assurance de base selon votre lieu de résidence, votre année de naissance et votre franchise.',
        '/calculator',
      ),
      de: variant(
        '/de/praemienrechner',
        'Prämienrechner Krankenkasse 2027',
        'Vergleichen Sie die Grundversicherungsprämien für Ihren Wohnort und Ihre Franchise und fordern Sie eine persönliche Offerte an.',
      ),
      en: variant(
        '/en/calculator',
        'Swiss health insurance premium calculator 2027',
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
        'COLOS SA, courtier en assurances en Suisse : siège à Evionnaz et bureau de vente à Renens, près de Lausanne.',
        '/about',
      ),
      de: variant(
        '/de/ueber-uns',
        'Über COLOS SA',
        'COLOS SA ist Versicherungsbroker in der Schweiz – mit Sitz in Evionnaz und Verkaufsbüro in Renens.',
      ),
      en: variant(
        '/en/about',
        'About COLOS SA',
        'COLOS SA is an insurance broker in Switzerland, with its registered office in Evionnaz and a sales office in Renens.',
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
        'Nos assurances : maladie, voiture, ménage, prévoyance',
        'Assurance maladie avec calculateur de primes 2027 ; voiture, ménage, RC privée, 3e pilier, protection juridique, voyage et animaux sur demande.',
        '/services',
      ),
      de: variant(
        '/de/versicherungen',
        'Unsere Versicherungen: Krankenkasse, Auto, Hausrat, Vorsorge',
        'Krankenkasse mit Prämienrechner 2027; Auto, Hausrat, Privathaftpflicht, Säule 3, Rechtsschutz, Reise und Tiere auf Anfrage.',
      ),
      it: draft(
        '/it/assicurazioni',
        'Le nostre assicurazioni in Svizzera',
        'Assicurazione malattia, auto, economia domestica, previdenza, protezione giuridica, viaggio e animali.',
      ),
      en: variant(
        '/en/insurance',
        'Our insurance: health, car, household, pension',
        'Health insurance with a 2027 premium calculator; car, household, liability, pillar 3, legal protection, travel and pet insurance on request.',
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
        'Posez votre question sur vos assurances (maladie, voiture, ménage, prévoyance…) ou appelez notre équipe au +41 21 552 60 22.',
      ),
      de: variant(
        '/de/kontakt',
        'Kontakt zur Versicherungsberatung',
        'Beschreiben Sie Ihr Anliegen zu Krankenkasse, Auto, Hausrat oder Vorsorge im Kontaktformular oder erreichen Sie COLOS SA unter +41 21 552 60 22.',
      ),
      it: draft(
        '/it/contatti',
        'Contatti e consulenza assicurativa',
        'Descriva le sue esigenze nel modulo o contatti COLOS SA al +41 21 552 60 22.',
      ),
      en: variant(
        '/en/contact',
        'Contact our insurance advisers',
        'Send COLOS SA your enquiry about health, car, household or pension insurance, or call the team on +41 21 552 60 22.',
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
        'Guides sur les assurances en Suisse',
        'Guides COLOS sur les assurances en Suisse : assurance maladie, primes et franchises, mais aussi voiture, ménage et prévoyance.',
      ),
      de: variant(
        '/de/blog',
        'Ratgeber zu Versicherungen in der Schweiz',
        'Ratgeber von COLOS zu Versicherungen in der Schweiz: Krankenkasse, Prämien und Franchise, aber auch Auto, Hausrat und Vorsorge.',
      ),
      en: variant(
        '/en/blog',
        'Insurance guides for Switzerland',
        'COLOS guides to insurance in Switzerland: health premiums and deductibles, plus car, household and pension insurance.',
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
