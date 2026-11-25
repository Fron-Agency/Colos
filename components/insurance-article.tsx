import Link from 'next/link'
import { Footer } from './footer'
import {
  available,
  origin,
  pages,
  pageFor,
  type Language,
  type Page,
} from '@/lib/localized-routes'

const labels = {
  fr: [
    'Accueil',
    'Assurances',
    'Points à comparer',
    'Préparer votre consultation',
    'Questions fréquentes',
    'Demander un conseil',
    'À consulter aussi',
    'Fil d’Ariane',
    'Comparer les primes maladie',
    'Demander un devis',
    'Consulter les indications de l’OFSP',
  ],
  de: [
    'Startseite',
    'Versicherungen',
    'Worauf Sie beim Vergleich achten sollten',
    'So bereiten Sie das Beratungsgespräch vor',
    'Häufige Fragen',
    'Beratung anfragen',
    'Passende Themen',
    'Brotkrumennavigation',
    'Krankenkassenprämien vergleichen',
    'Offerte anfragen',
    'Hinweise des BAG lesen',
  ],
  it: [
    'Home',
    'Assicurazioni',
    'Aspetti da confrontare',
    'Come prepararsi alla consulenza',
    'Domande frequenti',
    'Richieda una consulenza',
    'Temi correlati',
    'Percorso di navigazione',
    'Confrontare i premi',
    'Richieda un preventivo',
    'Indicazioni dell’UFSP',
  ],
  en: [
    'Home',
    'Insurance',
    'What to compare',
    'Preparing for your consultation',
    'Frequently asked questions',
    'Request advice',
    'Related topics',
    'Breadcrumbs',
    'Compare health insurance premiums',
    'Request a quote',
    'Read the FOPH guidance',
  ],
}
const related: Record<string, string[]> = {
  health: [
    'switch-health',
    'calculator',
    'health-newcomers',
    'health-franchise',
    'health-models',
    'lausanne',
  ],
  'switch-health': ['health', 'calculator'],
  car: ['switch-car', 'car-quote', 'legal-protection'],
  'switch-car': ['car', 'car-quote'],
  life: ['health', 'household'],
  household: ['liability', 'legal-protection'],
  liability: ['household', 'legal-protection'],
  'legal-protection': ['car', 'household'],
  travel: ['travel-quote', 'health'],
  pets: ['household', 'liability'],
  lausanne: ['health', 'switch-health', 'calculator'],
}

export function InsuranceArticle({
  page,
  lang,
  content,
}: {
  page: Page
  lang: Language
  content: { compare: string; prepare: string; faq: [string, string][] }
}) {
  const v = available(page, lang)!
  const t = labels[lang]
  const trail = [
    { name: t[0], path: available(pageFor('/')!, lang)!.path },
    { name: t[1], path: available(pageFor('/services')!, lang)!.path },
    { name: v.title, path: v.path },
  ]
  const links = (related[page.id] ?? []).flatMap((id) => {
    const other = pages.find((item) => item.id === id)
    const target = other && available(other, lang)
    return target ? [target] : []
  })
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: origin + v.path,
        name: v.title,
        description: v.description,
        inLanguage: lang + '-CH',
        publisher: { '@id': origin + '/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: origin + item.path,
        })),
      },
    ],
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
        }}
      />
      <main className="min-h-screen bg-gradient-to-br from-[#3D006E] via-[#662984] to-[#503361] text-white">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-28 lg:pt-36">
          <nav aria-label={t[7]}>
            <ol className="flex flex-wrap gap-2 text-sm text-white/85">
              {trail.map((item, i) => (
                <li key={item.path}>
                  {i > 0 && <span aria-hidden="true">/ </span>}
                  {i < 2 ? (
                    <Link href={item.path} className="underline">
                      {item.name}
                    </Link>
                  ) : (
                    <span aria-current="page">{item.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <header className="max-w-3xl py-12">
            <h1 className="font-serif text-4xl leading-tight md:text-6xl">
              {v.title}
            </h1>
            <p className="my-6 text-lg leading-relaxed">{v.description}</p>
            <a
              href="#contact"
              className="inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#3D006E]"
            >
              {['car', 'travel'].includes(page.id) ? t[9] : t[5]}
            </a>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              [t[2], content.compare],
              [t[3], content.prepare],
            ].map(([heading, body]) => (
              <section
                key={heading}
                className="rounded-2xl bg-white/10 p-6 md:p-8"
              >
                <h2 className="mb-4 font-serif text-2xl">{heading}</h2>
                <p className="leading-relaxed">{body}</p>
              </section>
            ))}
          </div>
          <section className="py-10">
            <h2 className="mb-4 font-serif text-3xl">{t[4]}</h2>
            {content.faq.map(([q, a]) => (
              <details key={q} className="border-b border-white/30 py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-3 max-w-3xl">{a}</p>
              </details>
            ))}
            {page.id === 'switch-health' && (
              <a
                className="mt-5 inline-block underline"
                href={
                  lang === 'de'
                    ? 'https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen'
                    : 'https://www.bag.admin.ch/fr/primes-et-couts-reponses-aux-questions-frequentes'
                }
              >
                {t[10]}
              </a>
            )}
          </section>
          <section>
            <h2 className="mb-4 font-serif text-2xl">{t[6]}</h2>
            <ul className="flex flex-wrap gap-5">
              {links.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="underline">
                    {link.label ?? link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer key={page.id} category={page.category} />
    </>
  )
}
