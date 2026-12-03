import { Footer } from '@/components/footer'
import { ServicesHero } from '@/components/services-hero'
import Link from 'next/link'
import { available, pageFor, pages, type Language, type Page } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/services')
}

// Insurance hub, generated from the registry: one card per insurance line (pages whose parent is
// the hub, ordered by `order`), listing that line's guides and quote pages (pages whose parent is
// the line). Health insurance has the premium calculator; the other lines use the request form.
const byOrder = (a: Page, b: Page) => (a.order ?? 99) - (b.order ?? 99)
function hubGroups(lang: Language) {
  return pages
    .filter((page) => page.parentId === 'services')
    .sort(byOrder)
    .flatMap((group) => {
      const v = available(group, lang)
      if (!v) return []
      const children = pages
        .filter((child) => child.parentId === group.id)
        .flatMap((child) => {
          const c = available(child, lang)
          return c ? [c] : []
        })
      return [{ id: group.id, v, children }]
    })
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
  const groups = hubGroups(lang)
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
        <ul className="mx-auto grid max-w-6xl gap-4 px-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ id, v, children }) => (
            <li key={id} className="h-full rounded-xl bg-white p-6 text-foreground">
              <h2 className="font-serif text-2xl">
                <Link href={v.path} className="hover:underline">
                  {v.label ?? v.title}
                </Link>
              </h2>
              <p className="mt-3">{v.description}</p>
              {children.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-foreground/10 pt-4 text-sm">
                  {children.map((child) => (
                    <li key={child.path}>
                      <Link href={child.path} className="underline underline-offset-4">
                        {child.label ?? child.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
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
