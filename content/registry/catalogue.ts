// COLOS insurance catalogue and page classification: the single source for the catalogue page
// (/assurances, /de/versicherungen, /en/insurance, /it/assicurazioni), commercial breadcrumbs,
// the architecture register and the catalogue coverage check (scripts/seo).
// Pure data and helpers (no registry import), so SEO scripts can run it against fixtures.
//
// 37 approved concepts are served by 35 canonical families: P05 (complementary medicine) is
// covered by P02 and P24 (assistance abroad) by P23. They are named on the owning card and never
// get a page of their own. P34, P35, S02 and F01 are on hold and deliberately absent.
import type { Locale, PageType } from './types'

type Text = Record<Locale, string>

export type CatalogueFamily = {
  code: string
  id: string
  // Card name when it differs from the page label (brand name of the offer).
  name?: Text
  // Approved concept consolidated into this family (shown on the card).
  includes?: { code: string; text: Text }
}

export type CatalogueCategory = {
  id: 'health' | 'mobility' | 'pension' | 'leisure' | 'business' | 'brokerage'
  // Stable, language-independent in-page anchor on the catalogue page.
  anchor: string
  kind: 'product' | 'service'
  heading: Text
  description: Text
  families: CatalogueFamily[]
  // Supporting pages shown after the families (not catalogue families).
  extras?: string[]
}

export const catalogue: CatalogueCategory[] = [
  {
    id: 'health',
    anchor: 'health',
    kind: 'product',
    heading: { fr: 'Santé et famille', de: 'Gesundheit und Familie', en: 'Health and family', it: 'Salute e famiglia' },
    description: {
      fr: 'Assurance de base, complémentaires, accident et solutions pour les enfants : comparez les primes et préparez vos démarches pour chaque membre du foyer.',
      de: 'Grundversicherung, Zusatzversicherungen, Unfallschutz und Lösungen für Kinder: Vergleichen Sie die Prämien und bereiten Sie die nächsten Schritte für jedes Familienmitglied vor.',
      en: 'Basic cover, supplementary insurance, accident cover and options for children: compare premiums and prepare the next steps for each member of your household.',
      it: 'Assicurazione di base, complementari, infortuni e soluzioni per i figli: confronti i premi e prepari le pratiche per ogni membro della famiglia.',
    },
    families: [
      { code: 'P01', id: 'health' },
      {
        code: 'P02',
        id: 'supplementary-outpatient',
        includes: {
          code: 'P05',
          text: {
            fr: 'Inclut les médecines complémentaires',
            de: 'Inklusive Komplementärmedizin',
            en: 'Includes complementary medicine',
            it: 'Comprende le medicine complementari',
          },
        },
      },
      { code: 'P03', id: 'supplementary-hospital' },
      { code: 'P04', id: 'supplementary-dental' },
      { code: 'P06', id: 'personal-accident' },
      { code: 'P07', id: 'hospital-cash' },
      { code: 'P08', id: 'health-newborn', name: { fr: 'COLOS Baby', de: 'COLOS Baby', en: 'COLOS Baby', it: 'COLOS Baby' } },
      { code: 'P09', id: 'colos-junior' },
    ],
  },
  {
    id: 'mobility',
    anchor: 'mobility',
    kind: 'product',
    heading: { fr: 'Mobilité et habitation', de: 'Mobilität und Wohnen', en: 'Motoring and home', it: 'Mobilità e abitazione' },
    description: {
      fr: 'Examinez les protections pour votre véhicule, votre logement et vos biens, votre responsabilité civile et vos besoins de protection juridique.',
      de: 'Prüfen Sie den Schutz für Ihr Fahrzeug, Ihre Wohnung und Ihre Sachen, Ihre Privathaftpflicht und Ihren Bedarf an Rechtsschutz.',
      en: 'Review cover for your vehicle, your home and belongings, personal liability and legal expenses.',
      it: 'Esamini le coperture per il veicolo, l’abitazione e i beni, la responsabilità civile privata e le esigenze di protezione giuridica.',
    },
    families: [
      { code: 'P10', id: 'car' },
      { code: 'P11', id: 'motorcycle' },
      { code: 'P12', id: 'household' },
      { code: 'P13', id: 'liability' },
      { code: 'P14', id: 'building' },
      { code: 'P15', id: 'rental-guarantee' },
      { code: 'P16', id: 'legal-protection' },
    ],
  },
  {
    id: 'pension',
    anchor: 'pension',
    kind: 'product',
    heading: { fr: 'Prévoyance et vie', de: 'Vorsorge und Leben', en: 'Pension planning and life cover', it: 'Previdenza e vita' },
    description: {
      fr: 'Troisième pilier, libre passage, retraite, incapacité de gain et couverture décès : identifiez les besoins de prévoyance à examiner pour vous et vos proches.',
      de: 'Säule 3a und 3b, Freizügigkeit, Pensionierung, Erwerbsunfähigkeit und Todesfallschutz: Klären Sie den Vorsorgebedarf für sich und Ihre Angehörigen.',
      en: 'Pillar 3a and 3b, vested benefits, retirement, loss of earning capacity and life cover: identify the pension needs to review for you and your dependants.',
      it: 'Pilastro 3a e 3b, libero passaggio, pensionamento, incapacità di guadagno e copertura in caso di decesso: individui le esigenze previdenziali da esaminare per Lei e i Suoi familiari.',
    },
    families: [
      { code: 'P17', id: 'pillar-3a' },
      { code: 'P18', id: 'pillar-3b' },
      { code: 'P19', id: 'life' },
      { code: 'P20', id: 'income-protection' },
      { code: 'P21', id: 'vested-benefits' },
      { code: 'P22', id: 'retirement-planning' },
    ],
  },
  {
    id: 'leisure',
    anchor: 'leisure',
    kind: 'product',
    heading: { fr: 'Loisirs et voyages', de: 'Freizeit und Reisen', en: 'Leisure and travel', it: 'Tempo libero e viaggi' },
    description: {
      fr: 'Préparez vos déplacements et examinez la couverture des frais vétérinaires de votre animal.',
      de: 'Bereiten Sie Ihre Reisen vor und prüfen Sie den Versicherungsschutz für Tierarztkosten.',
      en: 'Plan for travel disruptions and review cover for your pet’s veterinary costs.',
      it: 'Prepari i Suoi viaggi e verifichi la copertura delle spese veterinarie per il Suo animale.',
    },
    families: [
      {
        code: 'P23',
        id: 'travel',
        includes: {
          code: 'P24',
          text: {
            fr: 'Inclut l’assistance à l’étranger',
            de: 'Inklusive Assistance im Ausland',
            en: 'Includes assistance abroad',
            it: 'Comprende l’assistenza all’estero',
          },
        },
      },
      { code: 'P25', id: 'pets' },
    ],
  },
  {
    id: 'business',
    anchor: 'business',
    kind: 'product',
    heading: {
      fr: 'Entreprises et indépendants',
      de: 'Unternehmen und Selbstständige',
      en: 'Businesses and self-employed professionals',
      it: 'Aziende e indipendenti',
    },
    description: {
      fr: 'Accidents professionnels, prévoyance du personnel, perte de gain, responsabilité civile, biens, protection juridique, risques cyber et flotte : préparez les couvertures de votre entreprise.',
      de: 'Berufsunfall, Personalvorsorge, Krankentaggeld, Haftpflicht, Sachwerte, Rechtsschutz, Cyberrisiken und Fahrzeugflotte: Bereiten Sie die Versicherungen Ihres Unternehmens vor.',
      en: 'Occupational accident, staff pensions, sickness allowance, liability, property, legal protection, cyber risks and fleets: prepare your company’s insurance cover.',
      it: 'Infortuni professionali, previdenza del personale, indennità giornaliera, responsabilità civile, beni, protezione giuridica, rischi cyber e flotta: prepari le coperture della Sua azienda.',
    },
    families: [
      { code: 'P26', id: 'occupational-accident' },
      { code: 'P27', id: 'employer-pension' },
      { code: 'P28', id: 'sickness-allowance' },
      { code: 'P29', id: 'business-liability' },
      { code: 'P30', id: 'business-property' },
      { code: 'P31', id: 'business-legal' },
      { code: 'P32', id: 'cyber-insurance' },
      { code: 'P33', id: 'motor-fleet' },
    ],
  },
  {
    id: 'brokerage',
    anchor: 'brokerage',
    kind: 'service',
    heading: { fr: 'Services de courtage', de: 'Maklerdienstleistungen', en: 'Brokerage services', it: 'Servizi di intermediazione' },
    description: {
      fr: 'Bilan de vos contrats, résiliations et sinistres, installation en Suisse et recherche d’avoirs LPP : COLOS vous accompagne dans vos démarches.',
      de: 'Versicherungscheck, Kündigungen und Schadenfälle, Zuzug in die Schweiz und Suche nach BVG-Guthaben: COLOS begleitet Sie bei Ihren Schritten.',
      en: 'Insurance reviews, cancellations and claims, moving to Switzerland and tracing pension assets: COLOS supports you with each step.',
      it: 'Analisi dei contratti, disdette e sinistri, arrivo in Svizzera e ricerca degli averi LPP: COLOS La accompagna nelle Sue pratiche.',
    },
    families: [
      { code: 'S01', id: 'insurance-review' },
      { code: 'S03', id: 'cancellation-claims' },
      { code: 'S04', id: 'welcome-switzerland' },
      { code: 'S05', id: 'pension-assets-finder' },
    ],
    extras: ['lausanne'],
  },
]

// 37 approved concepts, 35 canonical families (P05 and P24 consolidated).
export const approvedFamilyCount = 35

export const catalogueFamilies = catalogue.flatMap((category) =>
  category.families.map((family) => ({ ...family, category: category.id, kind: category.kind })),
)
const familyById = new Map(catalogueFamilies.map((family) => [family.id, family]))

export function catalogueFamily(id: string) {
  return familyById.get(id)
}

export function catalogueCategory(id: CatalogueCategory['id']) {
  return catalogue.find((category) => category.id === id)!
}

// Architecture page types (ARCH-001). Derived from the registry page type and catalogue
// membership, never from the URL. `UTILITY` pages are noindex and outside the sitemap.
export type ArchitectureType =
  | 'HOMEPAGE'
  | 'INSURANCE_CATALOGUE'
  | 'INSURANCE_PRODUCT'
  | 'BROKERAGE_SERVICE'
  | 'INFORMATIONAL_GUIDE'
  | 'BLOG_INDEX'
  | 'BLOG_ARTICLE'
  | 'CALCULATOR'
  | 'QUOTE_REQUEST'
  | 'LOCAL_LANDING_PAGE'
  | 'COMPANY_PAGE'
  | 'CONTACT_PAGE'
  | 'LEGAL_PAGE'
  | 'UTILITY'

const byPageType: Record<PageType, ArchitectureType | undefined> = {
  home: 'HOMEPAGE',
  hub: 'INSURANCE_CATALOGUE',
  tool: 'CALCULATOR',
  service: undefined, // must be a catalogue family
  guide: 'INFORMATIONAL_GUIDE',
  quote: 'QUOTE_REQUEST',
  local: 'LOCAL_LANDING_PAGE',
  company: 'COMPANY_PAGE',
  contact: 'CONTACT_PAGE',
  listing: 'BLOG_INDEX',
  article: 'BLOG_ARTICLE',
  legal: 'LEGAL_PAGE',
  utility: 'UTILITY',
}

export function architectureType(page: { id: string; pageType: PageType }): ArchitectureType | undefined {
  const family = familyById.get(page.id)
  if (family) return family.kind === 'service' ? 'BROKERAGE_SERVICE' : 'INSURANCE_PRODUCT'
  return byPageType[page.pageType]
}

// Registry page types whose breadcrumb starts with the insurance catalogue. Products and services
// sit directly under it; guides, quotes and the calculator under their insurance line. Company,
// contact, legal and listing pages hang from the homepage only.
export const cataloguePageTypes: readonly PageType[] = ['service', 'guide', 'quote', 'local', 'tool']

// Header navigation section of each architecture type (internal routes of the six menu entries).
export type NavigationSection = '/' | '/calculator' | '/services' | '/blog' | '/about' | '/contact'
const sectionByType: Partial<Record<ArchitectureType, NavigationSection>> = {
  HOMEPAGE: '/',
  CALCULATOR: '/calculator',
  INSURANCE_CATALOGUE: '/services',
  INSURANCE_PRODUCT: '/services',
  BROKERAGE_SERVICE: '/services',
  QUOTE_REQUEST: '/services',
  LOCAL_LANDING_PAGE: '/services',
  BLOG_INDEX: '/blog',
  BLOG_ARTICLE: '/blog',
  INFORMATIONAL_GUIDE: '/blog',
  COMPANY_PAGE: '/about',
  CONTACT_PAGE: '/contact',
}

export function navigationSection(page: { id: string; pageType: PageType }): NavigationSection | undefined {
  const type = architectureType(page)
  return type && sectionByType[type]
}
