// Centralized JSON-LD generator. One @graph per page, built only from the page registry
// (content/registry), the visible page content and the verified company facts (lib/company.ts).
// Every page, existing or future, gets its structured data from here; templates never write their
// own JSON-LD. Rules and decisions: docs/seo/structured-data.md.
//
// Entity identifiers (stable, unique):
//   https://colos.ch/#organization          the company (one entity for all four languages)
//   https://colos.ch/#website               the website
//   https://colos.ch/#logo                  the logo
//   https://colos.ch/#office-renens         the Renens sales office (Google Business Profile)
//   https://colos.ch/#headquarters          the registered office in Evionnaz
//   <canonical>#webpage | #breadcrumb | #service | #application | #catalogue | #article
import { architectureType, catalogue, catalogueFamily, type ArchitectureType } from '../content/registry/catalogue'
import { entityRatings } from '../content/company/entity-ratings'
import { trailFor } from './breadcrumbs'
import { company } from './company'
import { coverage } from './coverage-content'
import { landingBody } from './landing'
import { absoluteUrl, available, origin, pageById, type Language, type Page } from './localized-routes'
import translations from './translations'

type Node = Record<string, unknown>
type Ref = { '@id': string }

export const ids = {
  organization: `${origin}/#organization`,
  website: `${origin}/#website`,
  logo: `${origin}/#logo`,
  salesOffice: `${origin}/#office-renens`,
  headquarters: `${origin}/#headquarters`,
}
const ref = (id: string): Ref => ({ '@id': id })
const locale = (lang: Language) => `${lang}-CH`
// Canonical URL as an entity base: the bare origin becomes "https://colos.ch/".
const entityBase = (url: string) => new URL(url).href
const stripTitle = (title: string) => title.replace(/\s*\|\s*COLOS.*$/, '').trim()
// Visible text of the inline markup used in content/landing: **bold** and [label](target).
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').trim()

const brokerage: Record<Language, string> = {
  fr: 'Courtage en assurances',
  de: 'Versicherungsvermittlung',
  en: 'Insurance brokerage',
  it: 'Intermediazione assicurativa',
}

// ---------------------------------------------------------------- company and website

function postalAddress(address: (typeof company)['salesOffice']['address']): Node {
  return { '@type': 'PostalAddress', ...address }
}

function geo(office: { geo?: { latitude: number; longitude: number } }): Node | undefined {
  return office.geo ? { '@type': 'GeoCoordinates', latitude: office.geo.latitude, longitude: office.geo.longitude } : undefined
}

function openingHours(): Node[] | undefined {
  if (!company.openingHours.length) return undefined
  return company.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }))
}

const compact = (node: Node): Node => Object.fromEntries(Object.entries(node).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)))

export function organizationNode(lang: Language): Node {
  const home = pageById('home')
  const description = home && available(home, lang)?.description
  const sales = company.salesOffice
  const hq = company.headquarters
  return compact({
    // InsuranceAgency › FinancialService › LocalBusiness › Organization.
    '@type': 'InsuranceAgency',
    '@id': ids.organization,
    name: company.name,
    legalName: company.legalName,
    alternateName: [...company.alternateName],
    url: `${origin}/`,
    description,
    logo: {
      '@type': 'ImageObject',
      '@id': ids.logo,
      url: origin + company.logo.path,
      contentUrl: origin + company.logo.path,
      width: company.logo.width,
      height: company.logo.height,
      caption: company.name,
    },
    image: [
      ref(ids.logo),
      { '@type': 'ImageObject', url: `${origin}/opengraph-image`, width: 1200, height: 630 },
    ],
    email: company.email,
    telephone: company.telephone,
    // The customer-facing office is the business address (Google Business Profile location).
    address: postalAddress(sales.address),
    geo: geo(sales),
    openingHoursSpecification: openingHours(),
    location: [
      compact({ '@type': 'Place', '@id': ids.salesOffice, name: sales.name[lang], address: postalAddress(sales.address), geo: geo(sales) }),
      compact({ '@type': 'Place', '@id': ids.headquarters, name: hq.name[lang], address: postalAddress(hq.address), geo: geo(hq) }),
    ],
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'UID', value: company.uid },
      { '@type': 'PropertyValue', propertyID: 'FINMA', name: 'FINMA register of insurance intermediaries', value: company.finma },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: company.telephone,
        email: company.email,
        availableLanguage: [...company.availableLanguage],
        areaServed: 'CH',
      },
    ],
    areaServed: { '@type': 'Country', name: 'Switzerland', sameAs: 'https://www.wikidata.org/wiki/Q39' },
    sameAs: [...company.sameAs],
    // No aggregateRating or review: self-serving company reviews are not eligible for Google review
    // rich results. The Google rating is shown visibly by components/google-rating.tsx only.
  })
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${origin}/`,
    name: company.name,
    alternateName: [...company.alternateName],
    publisher: ref(ids.organization),
    inLanguage: ['fr-CH', 'de-CH', 'en-CH', 'it-CH'],
  }
}

// ---------------------------------------------------------------- page-level entities

const webPageType: Partial<Record<ArchitectureType, string>> = {
  INSURANCE_CATALOGUE: 'CollectionPage',
  BLOG_INDEX: 'CollectionPage',
  COMPANY_PAGE: 'AboutPage',
  CONTACT_PAGE: 'ContactPage',
}
const serviceTypes: ArchitectureType[] = ['INSURANCE_PRODUCT', 'BROKERAGE_SERVICE', 'LOCAL_LANDING_PAGE']

// Questions and answers exactly as rendered on the page (same source as the visible FAQ).
export function visibleFaq(page: Page, lang: Language): [question: string, answer: string][] {
  if (page.id === 'home') return translations[lang].faqSection.items.map((item) => [item.question, item.answer])
  const body = landingBody(page, lang)
  if (body) return body.faq.items.map(([q, a]) => [plain(q), a.map(plain).join('\n\n')])
  // Short service pages (components/insurance-article.tsx) render the coverage FAQ.
  if (page.internal.startsWith('/services/')) return coverage[page.id]?.[lang]?.faq ?? []
  return []
}

function serviceRef(page: Page | undefined, lang: Language): Ref | undefined {
  if (!page || !serviceTypes.includes(architectureType(page)!)) return undefined
  const v = available(page, lang)
  return v ? ref(entityBase(absoluteUrl(v.path)) + '#service') : undefined
}

function serviceNode(page: Page, lang: Language, base: string, name: string, description: string): Node {
  const type = architectureType(page)
  const family = catalogueFamily(page.id)
  const category = family && catalogue.find((c) => c.id === family.category)
  return compact({
    '@type': 'Service',
    '@id': base + '#service',
    name,
    description,
    serviceType: `${brokerage[lang]} – ${name}`,
    category: category?.heading[lang],
    provider: ref(ids.organization),
    areaServed:
      type === 'LOCAL_LANDING_PAGE'
        ? { '@type': 'City', name: 'Lausanne', containedInPlace: { '@type': 'Country', name: 'Switzerland' } }
        : { '@type': 'Country', name: 'Switzerland' },
    audience: category?.id === 'business' ? { '@type': 'BusinessAudience' } : undefined,
    url: absoluteUrl(available(page, lang)!.path),
    mainEntityOfPage: ref(base + '#webpage'),
  })
}

function applicationNode(page: Page, lang: Language, base: string, name: string, description: string): Node {
  const rating = entityRatings.calculator
  return compact({
    '@type': ['SoftwareApplication', 'WebApplication'],
    '@id': base + '#application',
    name,
    description,
    url: absoluteUrl(available(page, lang)!.path),
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern web browser',
    inLanguage: locale(lang),
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CHF' },
    publisher: ref(ids.organization),
    provider: ref(ids.organization),
    mainEntityOfPage: ref(base + '#webpage'),
    // Only genuine, calculator-specific reviews that are visible on the calculator page.
    aggregateRating:
      page.id === 'calculator' && rating?.visibleOnPage
        ? { '@type': 'AggregateRating', ratingValue: rating.ratingValue, reviewCount: rating.reviewCount, bestRating: rating.bestRating, worstRating: rating.worstRating }
        : undefined,
  })
}

function catalogueNode(lang: Language, base: string, name: string): Node {
  return {
    '@type': 'OfferCatalog',
    '@id': base + '#catalogue',
    name,
    itemListElement: catalogue.flatMap((category) => {
      const offers = category.families.flatMap((family) => {
        const page = pageById(family.id)
        const v = page && available(page, lang)
        if (!v) return []
        return [{
          '@type': 'Offer',
          offeredBy: ref(ids.organization),
          itemOffered: { '@type': 'Service', '@id': entityBase(absoluteUrl(v.path)) + '#service', name: family.name?.[lang] ?? v.label ?? stripTitle(v.title) },
        }]
      })
      return offers.length ? [{ '@type': 'OfferCatalog', name: category.heading[lang], description: category.description[lang], itemListElement: offers }] : []
    }),
  }
}

function articleNode(lang: Language, base: string, name: string, description: string, updated?: string): Node {
  return compact({
    '@type': 'BlogPosting',
    '@id': base + '#article',
    headline: name,
    description,
    inLanguage: locale(lang),
    dateModified: updated,
    author: ref(ids.organization),
    publisher: ref(ids.organization),
    image: { '@type': 'ImageObject', url: `${origin}/opengraph-image`, width: 1200, height: 630 },
    mainEntityOfPage: ref(base + '#webpage'),
  })
}

// ---------------------------------------------------------------- the page graph

// The full JSON-LD document of one page variant. Unknown or unpublished variants get the
// company and website only.
export function structuredData(page: Page | undefined, lang: Language): Node {
  const graph: Node[] = [organizationNode(lang), websiteNode()]
  const v = page && available(page, lang)
  if (!page || !v || !page.indexable) return { '@context': 'https://schema.org', '@graph': graph }

  const type = architectureType(page)
  const url = absoluteUrl(v.path)
  const base = entityBase(url)
  const body = landingBody(page, lang)
  const name = body?.h1 ?? stripTitle(v.title)
  const label = v.label ?? stripTitle(v.title)
  const faq = visibleFaq(page, lang)
  const trail = trailFor(page, lang)

  let mainEntity: Ref | undefined
  let about: Ref | undefined
  if (type && serviceTypes.includes(type)) {
    graph.push(serviceNode(page, lang, base, label, v.description))
    mainEntity = ref(base + '#service')
  } else if (type === 'CALCULATOR') {
    graph.push(applicationNode(page, lang, base, label, v.description))
    mainEntity = ref(base + '#application')
  } else if (type === 'INSURANCE_CATALOGUE') {
    graph.push(catalogueNode(lang, base, label))
    mainEntity = ref(base + '#catalogue')
  } else if (type === 'BLOG_ARTICLE') {
    graph.push(articleNode(lang, base, name, v.description, v.updated))
    mainEntity = ref(base + '#article')
  } else if (type === 'COMPANY_PAGE' || type === 'CONTACT_PAGE' || type === 'HOMEPAGE') {
    about = ref(ids.organization)
    if (type !== 'HOMEPAGE') mainEntity = ref(ids.organization)
  } else {
    // Guides and quote pages are about the insurance line (service) they belong to.
    about = serviceRef(page.parentId ? pageById(page.parentId) : undefined, lang) ?? ref(ids.organization)
  }
  if (mainEntity && mainEntity['@id'] !== ids.organization) about ??= mainEntity

  const types = [webPageType[type!] ?? 'WebPage', ...(faq.length ? ['FAQPage'] : [])]
  graph.push(
    compact({
      '@type': types.length === 1 ? types[0] : types,
      '@id': base + '#webpage',
      url,
      name,
      description: v.description,
      inLanguage: locale(lang),
      isPartOf: ref(ids.website),
      publisher: ref(ids.organization),
      about,
      // A FAQ page's main entity is its list of visible questions.
      mainEntity: faq.length
        ? faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } }))
        : mainEntity,
      breadcrumb: trail.length > 1 ? ref(base + '#breadcrumb') : undefined,
      dateModified: v.updated,
    }),
  )
  if (trail.length > 1)
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': base + '#breadcrumb',
      itemListElement: trail.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
    })
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
