import Link from 'next/link'
import { Footer } from './footer'
import { Breadcrumbs, anchorIds, cx, s, trailFor, ui } from './interior/ui'
import { Illustration, hasIllustration } from './interior/illustration'
import { catalogue, catalogueFamily } from '@/content/registry/catalogue'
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
  const title = v.title.replace(/\s*\|\s*COLOS.*$/, '')
  const family = catalogueFamily(page.id)
  const eyebrow = family && catalogue.find((category) => category.id === family.category)?.heading[lang]
  const cta = ['car', 'travel'].includes(page.id) ? t[9] : t[5]
  const sections = [t[2], t[3], t[4], t[6]]
  const [compareId, prepareId, faqId, relatedId] = anchorIds(sections)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
        }}
      />
      <main className={cx(s.scope, s.root)}>
        <div className={s.wrap}>
          <Breadcrumbs trail={trail} lang={lang} />
          <header className={cx(s.hero, !hasIllustration(page.id) && s.heroSimple)}>
            <div>
              {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
              <h1 className={cx(s.h1, title.length > 60 && s.h1Long)}>{title}</h1>
              <p className={s.lead}>{v.description}</p>
              <p className={s.lead}>
                {{ fr: 'Un conseiller de COLOS SA peut examiner votre contrat et discuter des garanties à demander dans une offre.', de: 'COLOS SA bespricht mit Ihnen den bestehenden Vertrag und die Leistungen, die Sie in einer Offerte anfragen möchten.', en: 'A COLOS SA broker can review your existing policy with you and discuss the cover to request in a quote.', it: 'Un consulente di COLOS SA può esaminare con Lei il contratto attuale e discutere le garanzie da richiedere in un’offerta.' }[lang]}
              </p>
              <div className={s.actions}>
                <a href="#enquiry-form" data-lead-cta="consultation" className={s.btn}>
                  {cta} <span className={s.arrow} aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            {hasIllustration(page.id) && (
              <div className={s.visual}>
                <Illustration id={page.id} />
                <p className={s.visualNote}>
                  {ui.phone[lang]} : <a href="tel:+41215526022">+41 21 552 60 22</a>
                </p>
              </div>
            )}
          </header>
          <div className={s.bodyLayout}>
            <article className={s.article}>
              <ul className={s.cards} aria-label={title}>
                {[
                  [compareId, t[2], content.compare],
                  [prepareId, t[3], content.prepare],
                ].map(([id, heading, body], i) => (
                  <li key={id} id={id}>
                    <span className={s.iconBox} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className={s.h3}>{heading}</h2>
                    <p className={s.cardText}>{body}</p>
                  </li>
                ))}
              </ul>
              <section id={faqId} className={cx(s.section, s.faq, s.sectionSpaced)} aria-labelledby={faqId + '-h'}>
                <h2 id={faqId + '-h'} className={s.h2}>{t[4]}</h2>
                {content.faq.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
                {page.id === 'switch-health' && (
                  <p>
                    <a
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
                  </p>
                )}
              </section>
            </article>
            <aside className={s.side}>
              <details className={s.toc}>
                <summary>{ui.onThisPage[lang]}</summary>
                <nav aria-label={ui.onThisPage[lang]}>
                  <ol>
                    {[compareId, prepareId, faqId, relatedId].map((id, i) => (
                      <li key={id}>
                        <a href={'#' + id}>{sections[i]}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>
              <div className={s.sideCta}>
                <p>
                  {ui.phone[lang]} : <a href="tel:+41215526022">+41 21 552 60 22</a>
                </p>
                <a href="#enquiry-form" data-lead-cta="consultation" className={cx(s.btn, s.btnBlock)}>
                  {cta} <span className={s.arrow} aria-hidden="true">↗</span>
                </a>
              </div>
            </aside>
          </div>
          <section id={relatedId} className={s.blockTight} aria-labelledby={relatedId + '-h'}>
            <div className={s.blockHead}>
              <h2 id={relatedId + '-h'} className={s.h2}>{t[6]}</h2>
            </div>
            <ul className={cx(s.related, s.relatedLinks)}>
              {links.map((link) => (
                <li key={link.path} className={s.card}>
                  <Link href={link.path}>{link.label}</Link>
                  <span className={s.cardLink} aria-hidden="true">→</span>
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
