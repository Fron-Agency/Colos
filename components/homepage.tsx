import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, MapPin, Phone } from 'lucide-react'
import guides from '@/lib/insurance-guides.json'
import translations, { type Language } from '@/lib/translations'
import { guideLanguage, homePaths } from '@/lib/guide-routes'
import { LeadForm } from './lead-form'
import { Footer } from './footer'

const copy = {
  fr: { title: 'Courtier en assurances en Suisse', accent: 'parlons de vos besoins.', intro: 'Depuis Renens, notre équipe vous aide à examiner vos contrats et à choisir une couverture adaptée à votre situation.', country: 'Suisse', cover: 'Vos assurances', guides: 'Conseils et guides', office: 'Notre bureau de vente', faq: 'Vos questions', advice: 'Demander un conseil', learn: 'Comprendre vos assurances' },
  de: { title: 'Versicherungsbroker in der Schweiz', accent: 'Klarheit bei Ihren Versicherungen.', intro: 'Unser Team in Renens hilft Ihnen, bestehende Verträge zu prüfen und den passenden Schutz für Ihre Situation zu finden.', country: 'Schweiz', cover: 'Ihre Versicherungen', guides: 'Beratung und Ratgeber', office: 'Unser Verkaufsbüro', faq: 'Ihre Fragen', advice: 'Beratung anfragen', learn: 'Versicherungen verstehen' },
  en: { title: 'Insurance in Switzerland', accent: 'clearly explained.', intro: 'Our team in Renens helps you review your policies and find cover that fits your situation.', country: 'Switzerland', cover: 'Your insurance', guides: 'Insurance guides', office: 'Our sales office', faq: 'Your questions', advice: 'Ask for advice', learn: 'Understanding your insurance' },
}
const photographs = ['/images/blog-family.webp', '/images/blog-home.webp', '/images/blog-travel.webp']
const germanCoverage: Record<string, string> = { sante: 'krankenversicherung', habitation: 'hausratversicherung', vie: 'lebensversicherung', voiture: 'autoversicherung', juridique: 'rechtsschutzversicherung' }

export default function Homepage({ lang }: { lang: Language }) {
  const t = copy[lang]
  const locale = translations[lang]
  const guide = guides.find(page => page.path === homePaths[lang])
  const anchor = guide?.anchor ?? 'contact'
  const services = locale.services.items
  const featured = ['sante', 'habitation', 'voyage'].map(id => services.find(service => service.id === id)!)
  function serviceHref(id: string) {
    if (lang === 'de' && germanCoverage[id]) return '/de/' + germanCoverage[id]
    if (lang === 'fr' && id === 'voyage') return '/devis-assurance-voyage'
    return '/services/assurance-' + (id === 'juridique' ? 'protection-juridique' : id)
  }
  const related = guides.filter(page => guideLanguage(page.path) === lang && page.path !== homePaths[lang])
  const links = related.length ? related.map(page => ({ href: page.path, label: page.heading })) : locale.footerSection.serviceLinks
  const questions = guide?.blocks.filter(block => block.type === 'faq').map(block => ({ question: block.text, answer: block.answer })) ?? []
  const sections: { title: string; blocks: NonNullable<typeof guide>['blocks'] }[] = []
  for (const block of guide?.blocks ?? []) {
    if (block.type === 'h2') sections.push({ title: block.text, blocks: [] })
    else if (sections.length) sections[sections.length - 1].blocks.push(block)
  }
  const advice = sections.filter(section => section.blocks.some(block => block.type === 'h3') && !section.blocks.some(block => block.type === 'form'))
  return (
    <>
      <main className="co-home">
        <section className="co-opening">
          <Image src="/backgroundOfAlps.png" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="co-opening-inner">
            <div className="co-intro">
              <p className="co-place"><MapPin size={15} /> Renens · {t.country}</p>
              <h1>{t.title}<span className="sr-only">: </span><em>{t.accent}</em></h1>
              <p className="co-summary">{t.intro}</p>
              <div className="co-actions">
                <a href={'#' + anchor}>{t.advice} <ArrowDown size={16} /></a>
                <a href="tel:+41215526022"><Phone size={15} /> +41 21 552 60 22</a>
              </div>
            </div>
            <div id={anchor} className="co-card"><LeadForm compact guide={guide} /></div>
          </div>
        </section>
        <section className="co-section" id="assurances">
          <h2>{t.cover}</h2>
          <div className="co-covers">{featured.map((item, i) => <Link key={item.id} href={serviceHref(item.id)}>
            <Image src={photographs[i]} alt="" width={600} height={380} />
            <span>{item.title}<ArrowUpRight /></span>
          </Link>)}</div>
          <div className="co-other">{services.filter(item => !featured.includes(item)).map(item =>
            <Link key={item.id} href={serviceHref(item.id)}>{item.title} <ArrowUpRight size={15} /></Link>)}</div>
        </section>
        <section className="co-reading"><div className="co-section co-reading-grid">
          <div><h2>{t.guides}</h2><p className="co-section-intro">{locale.howItWorks.description}</p>
            <div className="co-office"><MapPin size={20} /><div><strong>{t.office}</strong><p>Rue de Lausanne 75<br />1020 Renens</p></div></div>
          </div>
          <div className="co-links">{links.map(item => <Link key={item.href} href={item.href}>{item.label}<ArrowUpRight size={19} /></Link>)}</div>
        </div></section>
        {advice.length > 0 && <section className="co-section co-reading-grid"><h2>{t.learn}</h2>
          <div className="co-questions">{advice.map(section => <details key={section.title}>
            <summary>{section.title}</summary>
            {section.blocks.map((block, i) => {
              if (block.type === 'h3') return <h3 className="font-semibold mt-5" key={i}>{block.text}</h3>
              if (block.type === 'list') return <ul key={i}>{block.items?.map(item => <li key={item}>{item}</li>)}</ul>
              if (block.type === 'cta') return <a key={i} className="co-return" href={'#' + anchor}>{block.text} ↑</a>
              return <p key={i}>{block.href ? <Link className="underline" href={block.href}>{block.text}</Link> : block.text}</p>
            })}
          </details>)}</div>
        </section>}
        <section className="co-section co-reading-grid"><div><h2>{t.faq}</h2><a className="co-return" href={'#' + anchor}>{t.advice} ↑</a></div>
          <div className="co-questions">{(questions.length ? questions : locale.faqSection.items).map(item =>
            <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
        </section>
      </main>
      <Footer linksOnly />
    </>
  )
}
