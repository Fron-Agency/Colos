import Link from 'next/link'
import { Footer } from './footer'
import { trailFor } from './landing-article'
import {
  absoluteUrl,
  origin,
  available,
  relatedLinks,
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
  it: [
    'Home',
    'Assicurazioni',
    'Che cosa confrontare',
    'Preparare la consulenza',
    'Domande frequenti',
    'Richiedere una consulenza',
    'Da consultare anche',
    'Percorso di navigazione',
    'Confrontare i premi malattia',
    'Richiedere un preventivo',
    'Consultare le indicazioni dell’UFSP',
  ],
}
// Related pages come from the registry (relatedIds in content/registry/pages).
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
  const trail = trailFor(page, lang)
  const links = relatedLinks(page, lang)
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: absoluteUrl(v.path),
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
          item: absoluteUrl(item.path),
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
      <main className={['legal-protection', 'life', 'pets', 'travel'].includes(page.id) ? 'min-h-screen insurance-article-surface text-foreground [overflow-wrap:anywhere]' : 'min-h-screen insurance-article-surface text-foreground'}>
        <div className="mx-auto max-w-5xl rounded-3xl border border-border bg-background px-6 py-10 sm:px-10">
          <nav aria-label={t[7]}>
            <ol className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              {trail.map((item, i) => (
                <li key={item.path}>
                  {i > 0 && <span aria-hidden="true">/ </span>}
                  {i < trail.length - 1 ? (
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
              {v.title.replace(/\s*\|\s*COLOS.*$/, '')}
            </h1>
            <p className="my-6 text-lg leading-relaxed">{v.description}</p>
            <p className="mb-5 text-muted-foreground">
              {{ fr: 'Un conseiller de COLOS SA peut examiner votre contrat et discuter des garanties à demander dans une offre.', de: 'COLOS SA bespricht mit Ihnen den bestehenden Vertrag und die Leistungen, die Sie in einer Offerte anfragen möchten.', en: 'A COLOS SA broker can review your existing policy with you and discuss the cover to request in a quote.', it: 'Un consulente di COLOS SA può esaminare con Lei il contratto attuale e discutere le garanzie da richiedere in un’offerta.' }[lang]}
            </p>
            <a
              href="#enquiry-form"
              data-lead-cta="consultation"
              className="inline-block rounded-full brand-gradient px-6 py-3 font-semibold text-white hover:opacity-90"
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
                className="rounded-2xl bg-secondary p-6 md:p-8"
              >
                <h2 className="mb-4 font-serif text-2xl">{heading}</h2>
                <p className="leading-relaxed">{body}</p>
              </section>
            ))}
          </div>
          <section className="py-10">
            <h2 className="mb-4 font-serif text-3xl">{t[4]}</h2>
            {content.faq.map(([q, a]) => (
              <details key={q} className="border-b border-border py-4">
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
                    : lang === 'it'
                      ? 'https://www.bag.admin.ch/it/premi-e-costi-risposte-a-domande-frequenti'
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
                    {link.label}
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
