import 'server-only'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import guides from '@/lib/insurance-guides.json'
import { guideLanguage } from '@/lib/guide-routes'
import { LeadForm } from './lead-form'
import { Footer } from './footer'

export function findGuide(path: string) {
  return guides.find(guide => guide.path === path)
}

type Guide = typeof guides[number]

export function guideMetadata(guide: Guide): Metadata {
  const german = guideLanguage(guide.path) === 'de'
  const languages = guide.path === '/' || guide.path === '/de'
    ? { 'fr-CH': '/', 'de-CH': '/de', 'en-CH': '/en' }
    : ['/changer-caisse-maladie', '/de/krankenkasse-wechseln'].includes(guide.path)
      ? { 'fr-CH': '/changer-caisse-maladie', 'de-CH': '/de/krankenkasse-wechseln' } : undefined
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: guide.path, languages },
    openGraph: { title: guide.title, description: guide.description, type: 'website', url: guide.path, locale: german ? 'de_CH' : 'fr_CH' },
  }
}

export function InsuranceGuide({ guide }: { guide: Guide }) {
  const german = guideLanguage(guide.path) === 'de'
  const home = german ? '/de' : '/'
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'
  const url = new URL(guide.path, site).href
  const crumbs = [{ name: german ? 'Startseite' : 'Accueil', item: new URL(home, site).href }]
  if (guide.path !== home) crumbs.push({ name: guide.heading, item: url })
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', url, name: guide.heading, description: guide.description, inLanguage: german ? 'de-CH' : 'fr-CH' },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })) },
    ],
  }
  const related = guides.filter(other => other.path !== guide.path && guideLanguage(other.path) === guideLanguage(guide.path))
  const actionClass = 'inline-flex items-center my-3 px-6 py-3 brand-gradient text-white font-semibold'
  const firstAction = guide.blocks.findIndex(block => block.type === 'cta')
  const intro = guide.blocks.slice(0, firstAction + 1)

  const article = guide.blocks.slice(intro.length)
  const contents = article.flatMap((block, i) => block.type === 'h2' ? [{ id: 'section-' + i, title: block.text }] : [])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <main lang={german ? 'de-CH' : 'fr-CH'}>
        <header className="relative isolate overflow-hidden bg-foreground text-white">
          <Image src="/backgroundOfAlps.png" alt="" fill sizes="100vw" loading="eager" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-slate-950/75" />
          <div className="mx-auto max-w-6xl px-6 pt-36 pb-16 lg:py-36">
            <Link href={home} className="text-sm underline underline-offset-4">COLOS SA</Link>
            <h1 className="my-6 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight wrap-anywhere">{guide.heading}</h1>
            {intro.map((block, i) => block.type === 'cta'
              ? <a className={actionClass} key={i} href={'#' + guide.anchor}>{block.text} →</a>
              : <p className="max-w-3xl my-3 leading-relaxed text-white/90" key={i}>{block.text}</p>)}
          </div>
        </header>
        <div className="guide-layout">
        <aside><nav aria-label={german ? 'Inhalt' : 'Sommaire'}>
          <h2>{german ? 'Inhalt' : 'Sommaire'}</h2>
          {contents.map(section => <a key={section.id} href={'#' + section.id}>{section.title}</a>)}
        </nav></aside>
        <article className="guide-article [&>p]:my-3 [&>p]:leading-relaxed [&>h2]:mt-14 [&>h3]:mt-7">
          {article.map((block, i) => {
            const column = 'mx-auto max-w-3xl px-6'
            const content = block.href ? <a className="underline underline-offset-4 text-primary" href={block.href}>{block.text}</a> : block.text
            switch (block.type) {
              case 'form': return <div key={i} className="co-card guide-lead" id={guide.anchor}><LeadForm compact guide={guide} /></div>
              case 'h2': return <h2 key={i} id={block.text === 'Welche Versicherung beschäftigt Sie gerade?' ? 'versicherungen' : undefined} className={column + ' font-serif text-3xl scroll-mt-24'}>{content}</h2>
              case 'h3': return <h3 key={i} className={column + ' text-xl font-semibold'}>{content}</h3>
              case 'cta': return <div key={i} className={column}><a className={actionClass} href={'#' + guide.anchor}>{block.text} →</a></div>
              case 'list': return <ul className={column + ' list-disc list-inside my-4 space-y-2'} key={i}>{block.items?.map((item, index) => <li key={index}>{item}</li>)}</ul>
              case 'faq': return <details className={column + ' py-4 border-b border-border'} key={i}>
                <summary className="cursor-pointer font-semibold">{block.text}</summary>
                <p className="mt-3 leading-relaxed">{block.answer}</p>
              </details>
              default: return <p className={column} key={i}>{content}</p>
            }
          })}
        </article>
        </div>
        <nav className="bg-muted py-14 px-6" aria-label={german ? 'Weitere Themen' : 'Pour aller plus loin'}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-3xl mb-6">{german ? 'Weitere Themen' : 'Pour aller plus loin'}</h2>
            <ul className="grid md:grid-cols-2 gap-4">{related.map(other => <li key={other.path}><Link className="underline underline-offset-4" href={other.path}>{other.heading}</Link></li>)}</ul>
          </div>
        </nav>
      </main>
      <Footer linksOnly />
    </>
  )
}
