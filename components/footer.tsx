'use client'

import { useLeadSubmission } from '@/hooks/use-lead-submission'
import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { MapPin, Phone, Mail, PaperclipIcon, CheckCircle } from 'lucide-react'
import translations, { Language } from '@/lib/translations'
import { homeAnchors } from '@/lib/home-anchors'
import { useLanguage } from './app-shell'
import type { LeadForm } from '@/content/landing/types'
import { defaultIntent, healthIntentOptions, intentGroups, intentQuestions } from '@/lib/health-intents'
import { trackAcquisition } from '@/lib/gtm'
import { productIntent, productLabel } from '@/lib/home-content'
import { regionBlockedMessage } from '@/lib/lead-geo'
import { available, pageById, pageFor } from '@/lib/localized-routes'
import { Breadcrumbs, cx, s, trailFor } from './interior/ui'
import { catalogueCategory } from '@/content/registry/catalogue'

const footerNavigation = {
  fr: {
    headings: ['Assurances', 'Services'],
    insurance: ['Toutes nos assurances', 'Assurance maladie', 'Assurances complémentaires', 'Mobilité et habitation', 'Prévoyance et vie', 'Assurances entreprises'],
    services: ['Calculateur de primes', 'Bilan d’assurances', 'Résiliation et sinistres', 'Bienvenue en Suisse', 'LPP Finder'],
    company: ['À propos', 'Guides et conseils', 'Contact', 'Mentions légales', 'Confidentialité'],
  },
  de: {
    headings: ['Versicherungen', 'Dienstleistungen'],
    insurance: ['Alle Versicherungen', 'Krankenversicherung', 'Zusatzversicherungen', 'Mobilität und Wohnen', 'Vorsorge und Leben', 'Unternehmensversicherungen'],
    services: ['Prämienrechner', 'Versicherungscheck', 'Kündigung und Schadenfälle', 'Willkommen in der Schweiz', 'LPP Finder'],
    company: ['Über uns', 'Ratgeber', 'Kontakt', 'Impressum', 'Datenschutz'],
  },
  it: {
    headings: ['Assicurazioni', 'Servizi'],
    insurance: ['Tutte le assicurazioni', 'Assicurazione malattia', 'Assicurazioni complementari', 'Mobilità e abitazione', 'Previdenza e vita', 'Assicurazioni aziendali'],
    services: ['Calcolatore dei premi', 'Analisi assicurativa', 'Disdette e sinistri', 'Benvenuti in Svizzera', 'LPP Finder'],
    company: ['Chi siamo', 'Guide e consigli', 'Contatti', 'Note legali', 'Privacy'],
  },
  en: {
    headings: ['Insurance', 'Services'],
    insurance: ['All insurance', 'Health insurance', 'Supplementary insurance', 'Motoring and home', 'Pension planning and life cover', 'Business insurance'],
    services: ['Premium calculator', 'Insurance review', 'Cancellations and claims', 'Welcome to Switzerland', 'LPP Finder'],
    company: ['About us', 'Guides and advice', 'Contact', 'Legal notice', 'Privacy'],
  },
} satisfies Record<Language, { headings: string[]; insurance: string[]; services: string[]; company: string[] }>

const insuranceDestinations = ['/services', pageById('health')!.internal, pageById('supplementary-outpatient')!.internal, ...(['mobility', 'pension', 'business'] as const).map((id) => '/services#' + catalogueCategory(id).anchor)]
const serviceDestinations = ['/calculator', '/advice/insurance-review', '/advice/cancellation-claims', '/advice/welcome-switzerland', '/advice/pension-assets-finder']
const companyDestinations = ['/about', '/blog', '/contact', '/impressum', '/privacy']


const langLabels: Record<Language, string> = {
  fr: 'Français',
  en: 'English',
  de: 'Deutsch',
  it: 'Italiano',
}

const initialForm = { firstName: '', email: '', phone: '', insurance: '', referralSource: '', message: '', postcode: '', topic: '' }
const extraFields: Record<Language, { postcode: string; choose: string; optional: string; year: string }> = {
  fr: { postcode: 'Code postal (facultatif)', choose: 'Sélectionnez (facultatif)', optional: 'facultatif', year: 'AAAA' },
  de: { postcode: 'Postleitzahl (optional)', choose: 'Bitte wählen (optional)', optional: 'optional', year: 'JJJJ' },
  en: { postcode: 'Postcode (optional)', choose: 'Please select (optional)', optional: 'optional', year: 'YYYY' },
  it: { postcode: 'NPA (facoltativo)', choose: 'Selezioni (facoltativo)', optional: 'facoltativo', year: 'AAAA' },
}

const insuranceOptions = healthIntentOptions

// `part="contact"` renders only the inquiry band (placed mid-page on SEO landing pages, with the
// page's own form copy and anchor), `part="links"` only the site footer below it.
export function Footer({
  contactPage = false,
  category = '',
  form: leadForm,
  part = 'all',
}: {
  contactPage?: boolean
  category?: string
  form?: LeadForm
  part?: 'all' | 'contact' | 'links'
}) {
  const { lang, setLang, choices } = useLanguage()
  const locale = translations[lang].footerSection
  const extra = extraFields[lang]
  const submitLead = useLeadSubmission()
  const validation = {
    fr: ['Veuillez compléter ce champ.', 'Veuillez saisir une adresse e-mail valide.'],
    de: ['Bitte füllen Sie dieses Feld aus.', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.'],
    en: ['Please complete this field.', 'Please enter a valid email address.'],
    it: ['Compili questo campo.', 'Inserisca un indirizzo e-mail valido.'],
  }[lang]
  const ContactHeading = contactPage ? 'h1' : 'h2'
  const FormHeading = contactPage ? 'h2' : 'h3'
  const nav = footerNavigation[lang]
  const footerLinks = [
    { heading: nav.headings[0], labels: nav.insurance, destinations: insuranceDestinations },
    { heading: nav.headings[1], labels: nav.services, destinations: serviceDestinations },
    { heading: 'COLOS', labels: nav.company, destinations: companyDestinations },
  ]
  const product = leadForm?.product
  const enquiryIntent = product ? productIntent[product] : defaultIntent(category)
  const [form, setForm] = useState({ ...initialForm, insurance: enquiryIntent as string })
  const [status, setStatus] = useState<'idle' | 'pending' | 'sent' | 'error' | 'region'>('idle')
  // Answers to the line-specific questions: option index (as string) or a year.
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const started = useRef(false)
  const questions = intentQuestions(form.insurance, lang)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { insurance, message, postcode, topic, ...contact } = form
    const selectedInsurance = insuranceOptions(lang).find(({ id }) => id === insurance)
    if (status === 'pending' || !selectedInsurance) return

    // Include the selection in the existing contact email's message field.
    const categoryLabel = insuranceOptions('fr').find(option => option.id === insurance)?.label ?? selectedInsurance.label
    const insuranceSummary = `${translations.fr.footerSection.insuranceLabel} : ${categoryLabel}`
    // Line-specific answers, written with the French labels used by the team.
    const details = intentQuestions(insurance, 'fr').flatMap((q) => {
      const value = answers[q.id]
      if (!value) return []
      return [`${q.label} : ${q.options ? q.options[Number(value)] : value}`]
    })
    setStatus('pending')
    try {
      await submitLead('/api/contact', {
        ...contact,
        message: [
          insuranceSummary,
          product && `Produit : ${productLabel(product, 'fr')}`,
          ...details,
          topic && `Demande : ${topic}`,
          postcode.trim() && `Code postal : ${postcode.trim()}`,
          leadForm && `Formulaire : ${leadForm.id}`,
          message.trim(),
        ].filter(Boolean).join('\n\n'),
      }, insurance)
      setForm({ ...initialForm, insurance: enquiryIntent as string })
      setAnswers({})
      started.current = false
      setStatus('sent')
    } catch (err) {
      setStatus(err instanceof Error && err.message === 'region_not_supported' ? 'region' : 'error')
    }
  }

  // Contact details shown next to the form (dark on the conversion band, light on the contact page).
  const contactDetails = (light: boolean) => (
    <ul className={cx(s.contactList, light && s.contactListLight)}>
      <li>
        <span className={s.contactIcon}><Phone aria-hidden="true" /></span>
        <a href="tel:+41215526022">
          <span className={s.contactLabel}>{locale.phoneLabel}</span>
          <span className={s.contactValue}>+41 21 552 60 22</span>
        </a>
      </li>
      <li>
        <span className={s.contactIcon}><Mail aria-hidden="true" /></span>
        <a href="mailto:info@colos.ch">
          <span className={s.contactLabel}>{locale.emailLabel}</span>
          <span className={s.contactValue}>info@colos.ch</span>
        </a>
      </li>
      <li>
        <span className={s.contactIcon}><MapPin aria-hidden="true" /></span>
        <div>
          <p className={s.contactLabel}>{locale.officeLabel}</p>
          <p className={s.contactValue}>{locale.officeValue}</p>
          <p className={s.contactValue}>{locale.officeSalesValue}</p>
        </div>
      </li>
      <li>
        <span className={s.contactIcon}><PaperclipIcon aria-hidden="true" /></span>
        <div>
          <p className={s.contactLabel}>{locale.finmaLabel}</p>
          <p className={s.contactValue}>{locale.finma}</p>
          <a href={locale.finmaLink} className={cx(s.contactValue, s.underlined)}>
            {locale.finmaLinkLabel}
          </a>
        </div>
      </li>
    </ul>
  )

  const heading = leadForm?.heading ?? locale.heading
  const intro = leadForm?.intro ?? [locale.description]

  // Production enquiry form: fields, validation, consent text, product preselection and lead
  // submission are unchanged; only the presentation follows the interior design system.
  const formPanel = (
    <div id={leadForm?.id} className={cx(s.formPanel, contactPage && s.formPanelBordered)}>
      <FormHeading id="enquiry-form" className={s.formTitle}>{leadForm?.title ?? locale.formLabel}</FormHeading>
      <p className={s.formDescription}>{leadForm?.description ?? locale.formDescription}</p>
      {status === 'sent' && (
        <div role="status" className={s.success}>
          <CheckCircle aria-hidden="true" />
          <div>
            <strong>{locale.sentTitle}</strong>
            <span>{locale.sentDescription}</span>
          </div>
        </div>
      )}
      {(status === 'error' || status === 'region') && (
        <p role="alert" className={s.error}>
          {status === 'region' ? regionBlockedMessage[lang] : locale.errorMessage}
        </p>
      )}
      <form onChange={(event) => {
        if (started.current) return
        started.current = true
        const field = event.target
        const intent = field instanceof HTMLSelectElement && field.name === 'insurance' ? field.value : form.insurance
        trackAcquisition('enquiry_start', 'consultation', intent)
      }} onInvalid={event => {
        const field = event.target as HTMLInputElement
        field.setCustomValidity(field.validity.typeMismatch ? validation[1] : validation[0])
      }} onInput={event => {
        const field = event.target
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.setCustomValidity('')
      }} onSubmit={handleSubmit} className={s.form}>
        {product ? (
          <div className={s.field}>
            <p className={s.fieldLabel}>{locale.insuranceLabel}</p>
            <p className={s.static} data-enquiry-intent={enquiryIntent}>
              {productLabel(product, lang)}
            </p>
          </div>
        ) : (
          <div className={s.field}>
            <label htmlFor="contact-insurance" className={s.fieldLabel}>
              {locale.insuranceLabel}
            </label>
            <select
              id="contact-insurance"
              name="insurance"
              value={form.insurance}
              required
              onChange={(event) => {
                setForm({ ...form, insurance: event.target.value })
                setAnswers({})
              }}
              className={s.input}
            >
              <option value="">{locale.insurancePlaceholder}</option>
              {intentGroups(lang).map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map(({ id, label }) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        )}
        {questions.length > 0 && (
          <details className={s.formDetails}>
            <summary>{{ fr: "Préciser ma demande (facultatif)", de: "Anfrage ergänzen (optional)", en: "Add enquiry details (optional)", it: "Precisare la mia richiesta (facoltativo)" }[lang]}</summary>
            <div className={s.fields2}>
            {questions.map((q) => (
              <div key={q.id} className={s.field}>
                <label htmlFor={`contact-q-${q.id}`} className={s.fieldLabel}>
                  {q.label} <span className={s.optional}>({extra.optional})</span>
                </label>
                {q.options ? (
                  <select
                    id={`contact-q-${q.id}`}
                    value={answers[q.id] ?? ''}
                    onChange={(event) => setAnswers({ ...answers, [q.id]: event.target.value })}
                    className={s.input}
                  >
                    <option value="">{extra.choose}</option>
                    {q.options.map((option, index) => (
                      <option key={option} value={String(index)}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`contact-q-${q.id}`}
                    inputMode="numeric"
                    pattern="(19|20)[0-9]{2}"
                    maxLength={4}
                    placeholder={extra.year}
                    value={answers[q.id] ?? ''}
                    onChange={(event) => setAnswers({ ...answers, [q.id]: event.target.value.replace(/[^0-9]/g, '') })}
                    className={s.input}
                  />
                )}
              </div>
            ))}
            </div>
          </details>
        )}
        {leadForm && leadForm.topics.length > 0 && (
          <div className={s.field}>
            <label htmlFor="contact-topic" className={s.fieldLabel}>
              {leadForm.topicLabel}
            </label>
            <select
              id="contact-topic"
              name="topic"
              value={form.topic}
              onChange={(event) => setForm({ ...form, topic: event.target.value })}
              className={s.input}
            >
              <option value="">{extra.choose}</option>
              {leadForm.topics.map((topic) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </div>
        )}
        <div className={s.fields2}>
          <div className={s.field}>
            <label htmlFor="contact-name" className={s.fieldLabel}>
              {locale.fullNameLabel}
            </label>
            <input
              id="contact-name"
              name="firstName"
              type="text"
              autoComplete="name"
              maxLength={150}
              required
              value={form.firstName}
              onChange={(e) => setForm({...form, firstName: e.target.value})}
              placeholder={locale.fullNamePlaceholder}
              className={s.input}
            />
          </div>
          <div className={s.field}>
            <label htmlFor="contact-phone" className={s.fieldLabel}>
              {locale.phoneFieldLabel.replace(/\s*\*$/, '')} <span className={s.optional}>({extra.optional})</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={32}
              value={form.phone}
              onChange={(e) => setForm({...form, phone: e.target.value})}
              placeholder={locale.phoneFieldPlaceholder}
              className={s.input}
            />
          </div>
        </div>
        <div className={s.field}>
          <label htmlFor="contact-email" className={s.fieldLabel}>
            {locale.emailFieldLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            required
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            placeholder={locale.emailFieldPlaceholder}
            className={s.input}
            />
        </div>
        {leadForm?.postcode && (
          <div className={s.field}>
            <label htmlFor="contact-postcode" className={s.fieldLabel}>
              {extra.postcode}
            </label>
            <input
              id="contact-postcode"
              name="postcode"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              pattern="[0-9]{4}"
              maxLength={4}
              value={form.postcode}
              onChange={(e) => setForm({ ...form, postcode: e.target.value })}
              className={s.input}
            />
          </div>
        )}
        <div className={s.field}>
          <label htmlFor="contact-referral" className={s.fieldLabel}>
            {locale.referralSource}
          </label>

          <select
            id="contact-referral"
            name="referralSource"
            value={form.referralSource}
            onChange={(event) => setForm({ ...form, referralSource: event.target.value })}
            className={s.input}
          >
            <option value="">{locale.referralOptions.select}</option>
            <option value="Facebook">{locale.referralOptions.facebook}</option>
            <option value="Instagram">{locale.referralOptions.instagram}</option>
            <option value="Website">{locale.referralOptions.website}</option>
            <option value="Friend">{locale.referralOptions.friend}</option>
            <option value="Company">{locale.referralOptions.company}</option>
            <option value="Other">{locale.referralOptions.other}</option>
          </select>
        </div>
        <div className={s.field}>
          <label htmlFor="contact-message" className={s.fieldLabel}>
            {locale.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            maxLength={2500}
            value={form.message}
            onChange={(e) => setForm({...form, message: e.target.value})}
            placeholder={locale.messagePlaceholder}
            className={s.input}
          />
        </div>
        {leadForm?.disclaimer.map((text) => (
          <p key={text} className={s.disclaimer}>{text}</p>
        ))}
        <p className={s.fine}>
          {locale.formNote}{' '}
          <Link href="/privacy">
            {locale.legalLinks.find(({ href }) => href === '/privacy')?.label}
          </Link>
        </p>
        <button
          type="submit"
          disabled={status === 'pending'}
          className={cx(s.btn, s.btnBlock)}
        >
          {status === 'pending' ? locale.sendingLabel : leadForm?.submit ?? locale.submitButton}
        </button>
      </form>
    </div>
  )

  const contactRoute = contactPage ? pageFor('/contact') : undefined
  const contactBand = contactPage ? (
    // Contact page: page header, contact details and the enquiry form side by side.
    <div className={cx(s.scope, s.root)}>
      <div className={s.wrap}>
        {contactRoute && available(contactRoute, lang) && <Breadcrumbs trail={trailFor(contactRoute, lang)} lang={lang} />}
        <header className={cx(s.hero, s.heroSimple)}>
          <div>
            <ContactHeading className={s.h1}>{heading}</ContactHeading>
            {intro.map((text) => (
              <p key={text} className={s.lead}>{text}</p>
            ))}
          </div>
        </header>
        <div className={s.contactLayout}>
          <div className={s.infoCard}>{contactDetails(true)}</div>
          {formPanel}
        </div>
      </div>
    </div>
  ) : (
    <div
      id={part === 'all' && homeAnchors[lang].form !== 'contact' ? homeAnchors[lang].form : undefined}
      className={cx(s.scope, s.conversionOuter)}
    >
      <div className={s.wrap}>
        <div className={s.conversion}>
          <div>
            <ContactHeading className={s.conversionTitle}>{heading}</ContactHeading>
            {intro.map((text) => (
              <p key={text} className={s.conversionIntro}>{text}</p>
            ))}
            {contactDetails(false)}
          </div>
          {formPanel}
        </div>
      </div>
    </div>
  )

  if (part === 'contact') return <section>{contactBand}</section>

  return (
    <>
      {part === 'all' && <section id="contact">{contactBand}</section>}
      <footer className="bg-foreground text-white" data-footer-navigation>
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="mb-7 grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-8">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-1">
              <div className="mb-3">
                <Image
                  src="/colosLogo.png"
                  alt="COLOS"
                  width={110}
                  height={40}
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
              </div>
              <p className="text-white/65 text-sm leading-relaxed max-w-xs">
                {locale.brandDescription}
              </p>
              <address className="mt-3 space-y-1 text-sm not-italic text-white/65">
                <a href="tel:+41215526022" className="block hover:text-white">+41 21 552 60 22</a>
                <a href="mailto:info@colos.ch" className="block break-words hover:text-white">info@colos.ch</a>
                <p>{locale.officeValue}</p>
                <a href={locale.finmaLink} className="block underline underline-offset-4 hover:text-white">{locale.finma}</a>
              </address>
            </div>

            {/* Link columns */}
            {footerLinks.map(({ heading, labels, destinations }) => (
              <div key={heading}>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/65 mb-3">
                  {heading}
                </p>
                <ul className="flex flex-col gap-2">
                  {destinations.map((href, index) => (
                    <li key={href}>
                      <Link href={href} className="text-sm text-white/65 hover:text-white transition-colors">
                        {labels[index]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-[11px] text-white/65">
              {locale.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-1">
              {choices.map((l) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 text-[11px] font-medium transition-colors ${
                    lang === l
                      ? 'text-white border-b border-[#C4356A]'
                      : 'text-white/65 hover:text-white/85'
                  }`}
                >
                  {langLabels[l]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
