'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import translations, { type Language } from '@/lib/translations'
import { useLanguage } from './app-shell'

const initialForm = { firstName: '', email: '', phone: '', insurance: '', referralSource: '', message: '' }
const fieldClass = 'w-full bg-white/5 border border-white/20 text-white placeholder:text-white/50 text-sm px-4 py-3 focus:outline-none focus:border-[#C4356A] transition-colors'

function insuranceOptions(lang: Language) {
  const { insurerLogos, services, footerSection } = translations[lang]
  return [
    ...insurerLogos.coverageTypes.map(({ id, label }) => ({ id, label })),
    ...services.items
      .filter(({ id }) => id === 'juridique' || id === 'animaux')
      .map(({ id, title }) => ({ id, label: title })),
    { id: 'other', label: footerSection.otherInsurance },
  ]
}

export type GuideForm = {
  path: string
  anchor: string
  insurance: string
  options: string[]
  formTitle: string
  formDescription: string
  submitLabel: string
  postcode: boolean
}

export function LeadForm({ guide, compact = false, contactPage = false }: {
  guide?: GuideForm
  compact?: boolean
  contactPage?: boolean
}) {
  const { lang } = useLanguage()
  const locale = translations[lang].footerSection
  const FormHeading = contactPage || compact ? 'h2' : 'h3'
  const [form, setForm] = useState({ ...initialForm, insurance: guide?.insurance ?? '' })
  const [status, setStatus] = useState<'idle' | 'pending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { insurance, message, ...contact } = form
    const selectedInsurance = insuranceOptions('fr').find(({ id }) => id === insurance)
    if (status === 'pending' || !selectedInsurance) return

    // Include the selection in the existing contact email's message field.
    const insuranceSummary = `${translations.fr.footerSection.insuranceLabel} : ${selectedInsurance.label}`
    const formElement = event.currentTarget
    const fields = new FormData(formElement)
    const details = guide ? [
      'Page COLOS : ' + guide.path,
      fields.get('situation'),
      fields.get('postcode'),
      fields.get('vehicle'),
    ] : []
    setStatus('pending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contact,
          message: [insuranceSummary, ...details, message.trim()].filter(Boolean).join('\n\n'),
        }),
      })

      if (!res.ok) {
        setStatus('error')
        return
      }

      formElement.reset()
      setForm({ ...initialForm, insurance: guide?.insurance ?? '' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={compact ? "home-lead" : undefined}>
      <FormHeading className="font-serif text-2xl text-white mb-2">{guide?.formTitle || locale.formLabel}</FormHeading>
      <p className="mb-5 text-sm text-white/75">{guide?.formDescription || locale.formDescription}</p>
      {status === 'sent' && (
        <div role="status" className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-green-900">{locale.sentTitle}</p>
            <p className="text-sm text-green-700">{locale.sentDescription}</p>
          </div>
        </div>
      )}
      {status === 'error' && (
        <p role="alert" className="mb-6 border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          {locale.errorMessage}
        </p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-insurance" className="text-xs text-white/75">
            {locale.insuranceLabel}
          </label>
          <select
            id="contact-insurance"
            name="insurance"
            value={form.insurance}
            required
            onChange={(event) => setForm({ ...form, insurance: event.target.value })}
            className={fieldClass}
          >
            <option value="" className="bg-foreground">{locale.insurancePlaceholder}</option>
            {insuranceOptions(lang).map(({ id, label }) => (
              <option key={id} value={id} className="bg-foreground">{label}</option>
            ))}
          </select>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="text-xs text-white/75">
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
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-phone" className="text-xs text-white/75">
              {locale.phoneFieldLabel}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={32}
              required
              value={form.phone}
              onChange={(e) => setForm({...form, phone: e.target.value})}
              placeholder={locale.phoneFieldPlaceholder}
              className={fieldClass}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-xs text-white/75">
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
            className={fieldClass}
            />
        </div>
        {!compact && (<div className="flex flex-col gap-1.5">
          <label htmlFor="contact-referral" className="text-xs text-white/75">
            {locale.referralSource}
          </label>

          <select
            id="contact-referral"
            name="referralSource"
            value={form.referralSource}
            onChange={(event) => setForm({ ...form, referralSource: event.target.value })}
            className={fieldClass}
          >
            <option value="" className="bg-foreground">{locale.referralOptions.select}</option>
            <option value="Facebook" className="bg-foreground">{locale.referralOptions.facebook}</option>
            <option value="Instagram" className="bg-foreground">{locale.referralOptions.instagram}</option>
            <option value="Website" className="bg-foreground">{locale.referralOptions.website}</option>
            <option value="Friend" className="bg-foreground">{locale.referralOptions.friend}</option>
            <option value="Company" className="bg-foreground">{locale.referralOptions.company}</option>
            <option value="Other" className="bg-foreground">{locale.referralOptions.other}</option>
          </select>
        </div>)}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-xs text-white/75">
            {locale.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={compact ? 2 : 4}
            maxLength={2500}
            value={form.message}
            onChange={(e) => setForm({...form, message: e.target.value})}
            placeholder={locale.messagePlaceholder}
            className={fieldClass}
          />
        </div>
        {guide?.path === '/de/autoversicherung' && <label className="grid gap-2 text-sm">
          Fahrzeugmarke und Modell (optional)
          <input name="vehicle" maxLength={120} className={fieldClass} />
        </label>}
        {guide?.postcode && <label className="grid gap-2 text-sm">
          {lang === 'de' ? 'Postleitzahl' : 'Code postal'}
          <input name="postcode" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{4}" required className={fieldClass} />
        </label>}
        {!!guide?.options.length && <label className="grid gap-2 text-sm">
          {lang === 'de' ? 'Ihr Anliegen' : 'Votre situation'}
          <select name="situation" className={fieldClass} defaultValue="" required>
            <option value="" className="bg-foreground">—</option>
            {guide.options.map(option => <option className="bg-foreground" key={option}>{option}</option>)}
          </select>
        </label>}
        {(guide || compact) && <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" required className="mt-1" />
          {lang === 'de' ? 'COLOS darf mich zu dieser Anfrage kontaktieren.' : lang === 'en' ? 'COLOS may contact me about this enquiry.' : 'J’accepte que COLOS me contacte au sujet de cette demande.'}
        </label>}
        <p className="text-xs text-white/75">
          {compact ? '' : locale.formNote}{' '}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
            {locale.legalLinks.find(({ href }) => href === '/privacy')?.label}
          </Link>
        </p>
        <button
          type="submit"
          disabled={status === 'pending'}
          className="mt-2 w-full py-4 brand-gradient text-white text-sm font-bold tracking-wide hover:opacity-90 disabled:opacity-60 transition-opacity"
        >
          {status === 'pending' ? locale.sendingLabel : guide?.submitLabel || locale.submitButton}
        </button>
      </form>
    </div>
  )
}
