import { Footer } from '@/components/footer'
import { ServicesHero } from '@/components/services-hero'
import Link from 'next/link'
import { available, pageById, pageFor, pages, type Language } from '@/lib/localized-routes'
import { catalogue, catalogueFamily } from '@/content/registry/catalogue'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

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

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
      }}
    >
      <ServicesHero />
      <div className="py-24">
        {sections.filter(({ items }) => items.length > 0).map(({ id, anchor, heading, description, items }) => (
          <section id={anchor} key={id} aria-labelledby={anchor + '-heading'} className="mx-auto mb-10 max-w-6xl scroll-mt-24 px-6">
            <div className="rounded-xl bg-background p-6 text-foreground [overflow-wrap:anywhere]">
              <h2 id={anchor + '-heading'} className="font-serif text-3xl">{heading[lang]}</h2>
              <p className="mt-2 max-w-3xl leading-relaxed">{description[lang]}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(({ id, v, children, family, cta }) => (
                  <li
                    key={id}
                    className="relative flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/40 [overflow-wrap:anywhere]"
                  >
                    <h3 className="font-serif text-2xl">
                      <Link
                        href={v.path}
                        className="underline-offset-4 after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        {family?.name?.[lang] ?? v.label ?? v.title}
                      </Link>
                    </h3>
                    {family?.name && v.label && <p className="mt-1 text-sm text-muted-foreground">{v.label}</p>}
                    <p className="mt-3">{v.description}</p>
                    {family?.includes && (
                      <p className="mt-3 text-sm font-semibold">{family.includes.text[lang]}</p>
                    )}
                    {children.length > 0 && (
                      <ul className="relative z-10 mt-4 space-y-2 border-t border-foreground/10 pt-4 text-sm">
                        {children.map((child) => (
                          <li key={child.path}>
                            <Link href={child.path} className="underline underline-offset-4">
                              {child.label ?? child.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    <span aria-hidden="true" className="mt-auto pt-4 text-sm font-semibold text-primary">
                      {cta} →
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
        {source && calculator && (
          <section className="mx-auto max-w-6xl px-6">
            <div className="rounded-xl bg-white p-8 text-foreground">
              <h2 className="font-serif text-2xl">{source.heading}</h2>
              <p className="mt-3 max-w-3xl">{source.body}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href={calculator.path}
                  data-lead-cta="calculator"
                  className="brand-gradient px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
                >
                  {source.calculator}
                </Link>
                <a
                  href={source.href}
                  className="border border-foreground/20 px-6 py-3 text-sm font-medium hover:border-foreground/50"
                >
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
