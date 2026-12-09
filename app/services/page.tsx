import { Footer } from '@/components/footer'
import { ServicesHero } from '@/components/services-hero'
import Link from 'next/link'
import { Breadcrumbs, cx, s, trailFor, ui } from '@/components/interior/ui'
import { available, pageById, pageFor, pages, type Language } from '@/lib/localized-routes'
import { catalogue, catalogueFamily } from '@/content/registry/catalogue'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'
import { PageStructuredData } from '@/components/structured-data'

export function generateMetadata() {
  return localizedMetadata('/services')
}

// Insurance catalogue: one card per canonical product or brokerage service family, grouped by the
// approved categories in content/registry/catalogue.ts. Each card links to the family's page and
// lists its supporting pages (guides, quote pages, calculator: registry pages whose parent is the
// family and which are not families themselves). Health insurance has the premium calculator;
// the other lines use their consultation or quote request.
const cardCta = {
  product: { fr: 'Voir l’assurance', de: 'Zur Versicherung', en: 'View insurance', it: 'Vedere l’assicurazione' },
  service: { fr: 'Voir le service', de: 'Zum Service', en: 'View service', it: 'Vedere il servizio' },
  local: { fr: 'Voir la page', de: 'Zur Seite', en: 'View page', it: 'Vedere la pagina' },
} satisfies Record<string, Record<Language, string>>

function card(id: string, lang: Language) {
  const page = pageById(id)
  const v = page && available(page, lang)
  if (!page || !v) return undefined
  const children = pages
    .filter((child) => child.parentId === id && !catalogueFamily(child.id))
    .flatMap((child) => {
      const c = available(child, lang)
      return c ? [c] : []
    })
  return { id, v, children }
}

const premiumSource = {
  fr: {
    heading: 'Primes 2027 de l’assurance de base',
    body: 'Notre calculateur reprend les primes publiées sur Priminfo, le comparateur officiel de l’Office fédéral de la santé publique (OFSP). Les montants restent indicatifs : seule l’offre de l’assureur fait foi.',
    calculator: 'Comparer les primes',
    official: 'Consulter Priminfo (OFSP)',
    href: 'https://www.priminfo.admin.ch/fr/praemien',
  },
  de: {
    heading: 'Prämien 2027 der Grundversicherung',
    body: 'Unser Prämienrechner übernimmt die auf Priminfo veröffentlichten Prämien, dem offiziellen Vergleich des Bundesamts für Gesundheit (BAG). Die Beträge sind unverbindlich; massgebend ist die Offerte des Versicherers.',
    calculator: 'Prämien prüfen',
    official: 'Priminfo (BAG) öffnen',
    href: 'https://www.priminfo.admin.ch/de/praemien',
  },
  en: {
    heading: '2027 basic health insurance premiums',
    body: 'Our calculator uses the premiums published on Priminfo, the official comparison of the Federal Office of Public Health (FOPH). Amounts are indicative; only the insurer’s offer is binding.',
    calculator: 'Explore premium options',
    official: 'Open Priminfo (FOPH)',
    href: 'https://www.priminfo.admin.ch/en/praemien',
  },
  it: {
    heading: 'Premi 2027 dell’assicurazione di base',
    body: 'Il nostro calcolatore riprende i premi pubblicati su Priminfo, il confronto ufficiale dell’Ufficio federale della sanità pubblica (UFSP). Gli importi sono indicativi: fa fede solo l’offerta dell’assicuratore.',
    calculator: 'Confrontare i premi',
    official: 'Consultare Priminfo (UFSP)',
    href: 'https://www.priminfo.admin.ch/it/praemien',
  },
}

export default async function Services() {
  const lang = await requestLanguage()
  const calculator = available(pageFor('/calculator')!, lang)
  const sections = catalogue.map((category) => ({
    ...category,
    items: [
      ...category.families.flatMap((family) => {
        const item = card(family.id, lang)
        return item ? [{ ...item, family, cta: cardCta[category.kind][lang] }] : []
      }),
      ...(category.extras ?? []).flatMap((id) => {
        const item = card(id, lang)
        return item ? [{ ...item, family: undefined, cta: cardCta.local[lang] }] : []
      }),
    ],
  }))
  const source = premiumSource[lang]

  const visible = sections.filter(({ items }) => items.length > 0)
  const hub = pageFor('/services')!

  return (
    <main className={cx(s.scope, s.root)}>
      <PageStructuredData internal="/services" />
      <div className={s.wrap}>
        <Breadcrumbs trail={trailFor(hub, lang)} lang={lang} />
        <ServicesHero />
        <nav className={s.chips} aria-label={ui.categories[lang]}>
          <ul>
            {visible.map(({ id, anchor, heading }) => (
              <li key={id}>
                <a href={'#' + anchor}>{heading[lang]}</a>
              </li>
            ))}
          </ul>
        </nav>
        {visible.map(({ id, anchor, heading, description, items }, index) => (
          <section id={anchor} key={id} aria-labelledby={anchor + '-heading'} className={s.group}>
            <span className={s.eyebrow} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h2 id={anchor + '-heading'} className={s.h2}>{heading[lang]}</h2>
            <p className={cx(s.lead, s.leadSmall)}>{description[lang]}</p>
            <ul className={s.related}>
              {items.map(({ id, v, children, family, cta }, i) => (
                <li key={id} className={s.card}>
                  <span className={s.iconBox} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={s.cardTitle}>
                    <Link href={v.path}>{family?.name?.[lang] ?? v.label ?? v.title}</Link>
                  </h3>
                  {family?.name && v.label && <p>{v.label}</p>}
                  <p>{v.description}</p>
                  {family?.includes && <p className={s.includes}>{family.includes.text[lang]}</p>}
                  {children.length > 0 && (
                    <ul className={s.children}>
                      {children.map((child) => (
                        <li key={child.path}>
                          <Link href={child.path}>{child.label ?? child.title}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <span aria-hidden="true" className={s.cardLink}>
                    {cta} →
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {source && calculator && (
          <section className={s.blockTight}>
            <div className={s.panel}>
              <h2 className={s.h2}>{source.heading}</h2>
              <p>{source.body}</p>
              <div className={s.actions}>
                <Link href={calculator.path} data-lead-cta="calculator" className={s.btn}>
                  {source.calculator} <span className={s.arrow} aria-hidden="true">↗</span>
                </Link>
                <a href={source.href} className={cx(s.btn, s.btnOutline)}>
                  {source.official}
                </a>
              </div>
            </div>
          </section>
        )}
      </div>
      <Footer />
    </main>
  )
}
