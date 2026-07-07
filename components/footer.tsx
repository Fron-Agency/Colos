'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import translations, { Language, languages } from '@/lib/translations'
import { useLanguage } from './app-shell'

const langLabels: Record<Language, string> = {
  fr: 'Français',
  en: 'English',
  de: 'Deutsch',
}

export function Footer() {
  const { lang, setLang } = useLanguage()
  const locale = translations[lang].footerSection
  const footerLinks = {
    [locale.linkCategories.services]: locale.serviceLinks,
    [locale.linkCategories.company]: locale.companyLinks,
    [locale.linkCategories.legal]: locale.legalLinks,
  }

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setName(''); setEmail(''); setPhone(''); setMessage('')
  }

  return (
    <footer id="contact" className="bg-foreground text-white">

      {/* Contact + CTA band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left: appointment pitch */}
            <div>
              <span className="rule-brand mb-6" aria-hidden="true" />
              <h2 className="font-serif text-4xl lg:text-5xl text-white leading-[1.1] text-balance mb-6">
                {locale.heading}
              </h2>
              <p className="text-white/55 leading-relaxed max-w-md mb-10">
                {locale.description}
              </p>

              <div className="flex flex-col gap-5">
                <a href="tel:+41215526022" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
                  <div className="w-9 h-9 border border-white/10 flex items-center justify-center group-hover:border-[#C4356A] transition-colors">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-white/30 uppercase mb-0.5">{locale.phoneLabel}</p>
                    <p className="text-sm">+41 21 552 60 22</p>
                  </div>
                </a>
                <a href="mailto:info@colos.ch" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
                  <div className="w-9 h-9 border border-white/10 flex items-center justify-center group-hover:border-[#C4356A] transition-colors">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-white/30 uppercase mb-0.5">{locale.emailLabel}</p>
                    <p className="text-sm">info@colos.ch</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-white/60">
                  <div className="w-9 h-9 border border-white/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-white/30 uppercase mb-0.5">{locale.officeLabel}</p>
                    <p className="text-sm">{locale.officeValue}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: contact form */}
            <div>
              {sent ? (
                <div className="border border-white/10 p-10 text-center">
                  <p className="font-serif text-2xl text-white mb-3">{locale.sentTitle}</p>
                  <p className="text-white/50 text-sm">{locale.sentDescription}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <p className="text-[10px] font-semibold tracking-widest text-white/30 uppercase mb-2">
                    {locale.formLabel}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-[11px] text-white/40 uppercase tracking-wider">
                        {locale.fullNameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={locale.fullNamePlaceholder}
                        className="bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#C4356A] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-phone" className="text-[11px] text-white/40 uppercase tracking-wider">
                        {locale.phoneFieldLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={locale.phoneFieldPlaceholder}
                        className="bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#C4356A] transition-colors"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-[11px] text-white/40 uppercase tracking-wider">
                      {locale.emailFieldLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={locale.emailFieldPlaceholder}
                        className="bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#C4356A] transition-colors"
                      />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-[11px] text-white/40 uppercase tracking-wider">
                      {locale.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={locale.messagePlaceholder}
                      className="bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#C4356A] transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 w-full py-4 brand-gradient text-white text-sm font-bold tracking-wide hover:opacity-90 transition-opacity"
                  >
                    {locale.submitButton}
                  </button>
                  <p className="text-[11px] text-white/25 text-center">
                    {locale.responseGuarantee}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom links */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img
                src="/colosLogo.png"
                alt="COLOS"
                width={110}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              {locale.brandDescription}
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([cat, links]) => (
            <div key={cat}>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-4">
                {cat}
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/45 hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-[11px] text-white/25">
            {locale.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            {languages.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-[11px] font-medium transition-colors ${
                  lang === l
                    ? 'text-white border-b border-[#C4356A]'
                    : 'text-white/30 hover:text-white/60'
                }`}
              >
                {langLabels[l]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}