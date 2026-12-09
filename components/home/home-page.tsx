'use client'

import { useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/app-shell'
import { Footer } from '@/components/footer'
import { pageById } from '@/lib/localized-routes'
import { homeCopy, homeSections, type Product, type Target } from '@/lib/home-content'
import translations, { type Language } from '@/lib/translations'
import { HomeEnquiryForm } from './home-enquiry-form'
import { Icon, type IconName } from './icons'
import s from './home.module.css'

const productIcons: IconName[] = ['health', 'shieldPlus', 'car', 'home', 'shieldCheck', 'growth']
const PHONE = '+41 21 552 60 22'
const PHONE_HREF = 'tel:+41215526022'
const EMAIL = 'info@colos.ch'
// Business list items, in the order of copy.business.items (same order in every language).
const businessPages = ['occupational-accident', 'employer-pension', 'sickness-allowance', 'business-liability', 'business-property', 'cyber-insurance']

type Sections = ReturnType<typeof homeSections>

// One link for every kind of destination: a registry page (localized), a section of this page,
// or the request form with a product preselected.
function Go({
  target,
  sections,
  choose,
  className,
  children,
}: {
  target: Target
  sections: Sections
  choose: (product: Product) => void
  className?: string
  children: ReactNode
}) {
  if ('page' in target) {
    const page = pageById(target.page)
    if (!page) return null
    return (
      <Link href={page.internal} className={className}>
        {children}
      </Link>
    )
  }
  if ('product' in target) {
    const product = target.product
    return (
      <a
        href={'#' + sections.form}
        data-lead-cta="consultation"
        className={className}
        onClick={() => choose(product)}
      >
        {children}
      </a>
    )
  }
  return (
    <a href={'#' + sections[target.anchor]} className={className}>
      {children}
    </a>
  )
}

// `reviews`: the company's Google rating, rendered on the server (components/google-rating.tsx).
export default function HomePage({ reviews }: { reviews?: ReactNode }) {
  const { lang } = useLanguage()
  const copy = homeCopy[lang]
  const sections = homeSections(lang)
  const [product, setProduct] = useState<Product | ''>('')
  const go = (target: Target, className: string | undefined, children: ReactNode) => (
    <Go target={target} sections={sections} choose={setProduct} className={className}>
      {children}
    </Go>
  )
  const arrow = <Icon name="arrow" />
  const button = `${s.button}`
  const dark = `${s.button} ${s.dark}`
  const outline = `${s.button} ${s.outline}`

  return (
    <>
      <div className={s.root}>
        <main>
          <section className={s.hero}>
            <div className={s.heroImage}>
              <Image src="/backgroundOfAlps.png" alt="" fill priority sizes="100vw" />
            </div>
            <div className={s.wrap}>
              <span className={s.eyebrow}>{copy.hero.eyebrow}</span>
              <h1>
                {copy.hero.title} <span>{copy.hero.highlight}</span>
              </h1>
              <p>{copy.hero.text}</p>
              <div className={s.actions}>
                {go(
                  { page: 'calculator' },
                  button,
                  <>
                    {copy.hero.compare} {arrow}
                  </>,
                )}
                <a href={'#' + sections.form} className={outline} data-lead-cta="consultation">
                  {copy.hero.offer}
                </a>
              </div>
              <div className={s.heroSignature}>
                <strong>{copy.hero.signature}</strong>
                <small>{copy.hero.signatureNote}</small>
              </div>
            </div>
          </section>

          <section className={s.quick} aria-label={copy.quickLabel}>
            <div className={s.wrap}>
              {copy.quick.map((item) => (
                <div key={item.title} className={s.quickCell}>
                  <span className={s.symbol}>
                    <Icon name="check" />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.note}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id={sections.insurance}>
            <div className={s.wrap}>
              <div className={s.sectionHead}>
                <div>
                  <span className={s.eyebrow}>{copy.products.eyebrow}</span>
                  <h2>{copy.products.title}</h2>
                  <p>{copy.products.text}</p>
                </div>
                {go({ page: 'services' }, dark, <>{copy.products.all} {arrow}</>)}
              </div>
              <div className={s.productGrid}>
                {copy.products.items.map((item, index) => (
                  <article key={item.title} className={s.product}>
                    <div className={s.prodTop}>
                      <span className={s.symbol}>
                        <Icon name={productIcons[index]} />
                      </span>
                      <span className={s.prodNum}>{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <div className={s.prodActions}>
                      {go({ page: item.page }, s.link, <>{copy.products.discover} {arrow}</>)}
                      {go({ product: item.product }, s.quote, <>{copy.products.quote} {arrow}</>)}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={s.comparison} id={sections.compare}>
            <div className={s.wrap}>
              <div className={s.compareCopy}>
                <span className={s.eyebrow}>{copy.compare.eyebrow}</span>
                <h2>{copy.compare.title}</h2>
                <p>{copy.compare.text}</p>
              </div>
              <div className={s.compareLinks}>
                <Link className={button} href="/calculator" data-lead-cta="calculator">
                  {copy.compare.calculator} {arrow}
                </Link>
                {go({ product: 'lca' }, outline, <>{copy.compare.request} {arrow}</>)}
                <small>{copy.compare.note}</small>
              </div>
            </div>
          </section>

          <section className={s.family}>
            <div className={s.wrap}>
              <div className={s.sectionHead}>
                <div>
                  <span className={s.eyebrow}>{copy.family.eyebrow}</span>
                  <h2>{copy.family.title}</h2>
                  <p>{copy.family.text}</p>
                </div>
              </div>
              <div className={s.featureLayout}>
                <article className={s.baby}>
                  <span className={s.eyebrow}>{copy.family.baby.eyebrow}</span>
                  <h3>{copy.family.baby.title}</h3>
                  <div className={s.amount}>{copy.family.baby.amount}</div>
                  <p>{copy.family.baby.text}</p>
                  <div className={s.actions}>
                    {go({ product: 'baby' }, button, <>{copy.family.baby.quote} {arrow}</>)}
                    {go({ page: 'health-newborn' }, outline, copy.family.baby.more)}
                  </div>
                </article>
                <div className={s.familySide}>
                  <article className={s.miniFeature}>
                    <span className={s.eyebrow}>{copy.family.junior.eyebrow}</span>
                    <h3>{copy.family.junior.title}</h3>
                    <p>{copy.family.junior.text}</p>
                    {go({ product: 'junior' }, s.link, <>{copy.family.junior.link} {arrow}</>)}
                  </article>
                  <article className={s.miniFeature}>
                    <span className={s.eyebrow}>{copy.family.friends.eyebrow}</span>
                    <h3>{copy.family.friends.title}</h3>
                    <p>{copy.family.friends.text}</p>
                    {go({ product: 'friends' }, s.link, <>{copy.family.friends.link} {arrow}</>)}
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section className={s.business} id={sections.business}>
            <div className={s.wrap}>
              <div>
                <span className={s.eyebrow}>{copy.business.eyebrow}</span>
                <h2>{copy.business.title}</h2>
                <p>{copy.business.text}</p>
                <div className={s.actions}>
                  {go({ product: 'businessLiability' }, button, <>{copy.business.quote} {arrow}</>)}
                  <a className={outline} href={PHONE_HREF}>
                    {copy.business.call}
                  </a>
                </div>
              </div>
              <ul className={s.businessList}>
                {copy.business.items.map((item, i) => (
                  <li key={item}>
                    <Icon name="check" />
                    {go({ page: businessPages[i] }, undefined, item)}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id={sections.services}>
            <div className={`${s.wrap} ${s.serviceLayout}`}>
              <div>
                <span className={s.eyebrow}>{copy.services.eyebrow}</span>
                <h2>{copy.services.title}</h2>
                <p>{copy.services.text}</p>
                {go({ page: 'services' }, dark, <>{copy.services.all} {arrow}</>)}
              </div>
              <div>
                {copy.services.items.map((item) => (
                  <Go key={item.title} target={item.target} sections={sections} choose={setProduct} className={s.serviceLine}>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
                    </span>
                    {arrow}
                  </Go>
                ))}
              </div>
            </div>
          </section>

          <section className={s.mandate} id={sections.mandate}>
            <div className={s.wrap}>
              <div>
                <span className={s.eyebrow}>{copy.mandate.eyebrow}</span>
                <h2>{copy.mandate.title}</h2>
                <p>{copy.mandate.text}</p>
                {go({ product: 'mandate' }, dark, <>{copy.mandate.cta} {arrow}</>)}
              </div>
              <ol className={s.mandateSteps}>
                {copy.mandate.steps.map((step, index) => (
                  <li key={step} className={s.step}>
                    <b>{index + 1}</b>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={s.trust}>
            <div className={s.wrap}>
              <div>
                <span className={s.eyebrow}>{copy.trust.eyebrow}</span>
                <h2>{copy.trust.title}</h2>
                <p>{copy.trust.text}</p>
                {reviews}
              </div>
              <ul className={s.trustPoints}>
                {copy.trust.points.map((point) => (
                  <li key={point}>
                    <Icon name="check" /> {point}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <HomeFaq lang={lang} sections={sections} />

          <section className={s.contact} id={sections.form}>
            <div className={s.wrap}>
              <div id={sections.form === 'contact' ? undefined : 'contact'}>
                <span className={s.eyebrow}>{copy.contact.eyebrow}</span>
                <h2>{copy.contact.title}</h2>
                <p>{copy.contact.text}</p>
                <div className={s.contactInfo}>
                  <a href={PHONE_HREF}>{PHONE}</a>
                  <a href={'mailto:' + EMAIL}>{EMAIL}</a>
                  <span>{copy.contact.places}</span>
                </div>
              </div>
              <HomeEnquiryForm lang={lang} product={product} onProductChange={setProduct} />
            </div>
          </section>
        </main>
      </div>
      {/* The site footer (links only: the request form is the section above). Kept outside
          the homepage styles so it looks the same as on every other page. */}
      <Footer part="links" />
    </>
  )
}

function HomeFaq({ lang, sections }: { lang: Language; sections: Sections }) {
  const faq = translations[lang].faqSection
  return (
    <section className={s.faq} id="faq">
      <div className={`${s.wrap} ${s.faqLayout}`}>
        <div>
          <span className={s.eyebrow}>{faq.eyebrow}</span>
          <h2>{faq.title}</h2>
          <p>{faq.description}</p>
        </div>
        <div>
          <div className={s.faqList}>
            {faq.items.map(({ question, answer, link }) => (
              <details key={question} name="homepage-faq">
                <summary>{question}</summary>
                <p>
                  {answer}
                  {link && (
                    <>
                      {' '}
                      <Link href={link.href}>{link.label}</Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
          <div className={s.actions} style={{ marginTop: 24 }}>
            <a className={`${s.button} ${s.dark}`} href={'#' + sections.form} data-lead-cta="consultation">
              {faq.footerCta} <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
