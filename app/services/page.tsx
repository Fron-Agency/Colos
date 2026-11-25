import { Footer } from '@/components/footer'
import { ServicesHero } from '@/components/services-hero'
import Link from 'next/link'
import { available, pageFor, pages } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'
import { defaultIntent } from '@/lib/health-intents'

export function generateMetadata() {
  return localizedMetadata('/services')
}

// Insurance hub: every insurance line with a service or advice page is listed. Health insurance
// has the premium calculator (Priminfo block below); the other lines use the request form.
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
}

export default async function Services() {
  const lang = await requestLanguage()
  const calculator = available(pageFor('/calculator')!, lang)
  const topics = pages
    .filter(
      (page) =>
        defaultIntent(page.category ?? '') !== '' &&
        (page.internal.startsWith('/services/') ||
          page.internal.startsWith('/advice/')),
    )
    .flatMap((page) => {
      const variant = available(page, lang)
      return variant ? [variant] : []
    })
  const source = lang === 'it' ? undefined : premiumSource[lang]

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
          {[...topics, ...(calculator ? [calculator] : [])].map((v) => (
            <li key={v.path}>
              <Link
                href={v.path}
                className="block h-full rounded-xl bg-white p-6 text-foreground"
              >
                <h2 className="font-serif text-2xl">{v.label ?? v.title}</h2>
                <p className="mt-3">{v.description}</p>
              </Link>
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
