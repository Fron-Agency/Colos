'use client'

import { useRef, useState, type FormEvent } from 'react'
import Link from '@/components/localized-link'
import { useLeadSubmission } from '@/hooks/use-lead-submission'
import { trackAcquisition } from '@/lib/gtm'
import { intentLabel } from '@/lib/health-intents'
import { regionBlockedMessage } from '@/lib/lead-geo'
import { homeCopy, isProduct, productIntent, productLabel, productOptions, type Product } from '@/lib/home-content'
import translations, { type Language } from '@/lib/translations'
import { Icon } from './icons'
import s from './home.module.css'

const empty = { name: '', email: '', phone: '', postcode: '' }

// Homepage request form. Sends through /api/contact like every other enquiry form; the product
// maps onto an existing lead intent and its exact label is written into the message.
export function HomeEnquiryForm({
  lang,
  product,
  onProductChange,
}: {
  lang: Language
  product: Product | ''
  onProductChange: (product: Product | '') => void
}) {
  const copy = homeCopy[lang].contact
  const locale = translations[lang].footerSection
  const submitLead = useLeadSubmission()
  const [fields, setFields] = useState(empty)
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<'idle' | 'pending' | 'sent' | 'error' | 'region'>('idle')
  const started = useRef(false)
  const privacy = locale.legalLinks.find(({ href }) => href === '/privacy')

  const set = (name: keyof typeof empty) => (event: { target: { value: string } }) =>
    setFields({ ...fields, [name]: event.target.value })

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'pending' || !product) return
    const intent = productIntent[product]
    const postcode = fields.postcode.trim()
    const message = [
      `${translations.fr.footerSection.insuranceLabel} : ${intentLabel(intent, 'fr')}`,
      `Produit : ${productLabel(product, 'fr')}`,
      postcode && `Code postal : ${postcode}`,
      'Formulaire : accueil',
    ]
      .filter(Boolean)
      .join('\n\n')
    setStatus('pending')
    try {
      await submitLead('/api/contact', { firstName: fields.name.trim(), email: fields.email.trim(), phone: fields.phone.trim(), message }, intent)
      setFields(empty)
      setConsent(false)
      onProductChange('')
      started.current = false
      setStatus('sent')
    } catch (err) {
      setStatus(err instanceof Error && err.message === 'region_not_supported' ? 'region' : 'error')
    }
  }

  return (
    <form
      id="enquiry-form"
      className={s.form}
      onSubmit={submit}
      onChange={(event) => {
        if (started.current) return
        started.current = true
        const field = event.target
        const value = field instanceof HTMLSelectElement && field.name === 'product' ? field.value : product
        trackAcquisition('enquiry_start', 'consultation', value && isProduct(value) ? productIntent[value] : undefined)
      }}
      onInvalid={(event) => {
        const field = event.target as HTMLInputElement
        const [required, email, postcode] = copy.validation
        field.setCustomValidity(field.validity.typeMismatch ? email : field.name === 'postcode' && field.validity.patternMismatch ? postcode : required)
      }}
      onInput={(event) => {
        const field = event.target
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.setCustomValidity('')
      }}
    >
      {status === 'sent' && (
        <div role="status" className={s.formSuccess}>
          <strong>{locale.sentTitle}</strong>
          {locale.sentDescription}
        </div>
      )}
      {(status === 'error' || status === 'region') && (
        <p role="alert" className={s.formError}>
          {status === 'region' ? regionBlockedMessage[lang] : locale.errorMessage}
        </p>
      )}
      <div className={s.formGrid}>
        <label>
          {copy.name}
          <input name="name" autoComplete="name" maxLength={150} required value={fields.name} onChange={set('name')} />
        </label>
        <label>
          {copy.email}
          <input name="email" type="email" autoComplete="email" maxLength={200} required value={fields.email} onChange={set('email')} />
        </label>
        <label>
          {copy.phone}
          <input name="phone" type="tel" autoComplete="tel" maxLength={32} pattern=".*[0-9].*" required value={fields.phone} onChange={set('phone')} />
        </label>
        <label>
          {copy.postcode} <small>({copy.optional})</small>
          <input
            name="postcode"
            autoComplete="postal-code"
            inputMode="numeric"
            pattern="[0-9]{4}"
            maxLength={4}
            value={fields.postcode}
            onChange={(event) => setFields({ ...fields, postcode: event.target.value.replace(/[^0-9]/g, '') })}
          />
        </label>
        <label className={s.span2}>
          {copy.product}
          <select
            id="home-product"
            name="product"
            required
            value={product}
            onChange={(event) => onProductChange(isProduct(event.target.value) ? event.target.value : '')}
          >
            <option value="" disabled>
              {copy.choose}
            </option>
            {productOptions(lang).map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>
      <label className={s.consent}>
        <input type="checkbox" name="consent" required checked={consent} onChange={(event) => setConsent(event.target.checked)} />
        {copy.consent}
      </label>
      <button className={`${s.button} ${s.dark}`} type="submit" disabled={status === 'pending'}>
        {status === 'pending' ? locale.sendingLabel : copy.submit}
        <Icon name="arrow" />
      </button>
      <small className={s.formNote}>
        {locale.formNote}{' '}
        {privacy && <Link href={privacy.href}>{privacy.label}</Link>}
      </small>
    </form>
  )
}
