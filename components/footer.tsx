'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, PaperclipIcon, ChevronDown, CheckCircle } from 'lucide-react'
import translations, { Language, languages } from '@/lib/translations'
import { useLanguage } from './app-shell'
import { useToast } from '@/hooks/use-toast'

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
  const [sent, setSent] = useState(false)
  const { toast } = useToast()
  const [form, setForm] = useState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      referralSource: '',
      message: ''
  })
  const [subscribed, setSubscribed] = useState(false)
  const handleSubscribe = async (e: React.FormEvent) => {
      e.preventDefault()

      if (!form.email || !form.firstName) return

      try {
      const res = await fetch("/api/contact", {
          method: "POST",
          headers: {
          "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
      })

      if (!res.ok) {
          throw new Error("Failed to submit form")
      }

      setSubscribed(true)
      toast({
          title: "Success!",
          description: "Your message has been sent successfully. We'll get back to you soon.",
      })
      setForm({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          referralSource: '',
          message: ''
      })
      } catch (error) {
      console.error(error)
      }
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
                    <p className="text-sm">
                      {locale.officeSalesValue}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white/60">
                  <div className="w-9 h-9 border border-white/10 flex items-center justify-center">
                    <PaperclipIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-white/30 uppercase mb-0.5">{locale.finmaLabel}</p>
                    <p className="text-sm">{locale.finma}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: contact form */}
            <div>
              {subscribed && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-900">{locale.sentTitle}</p>
                    <p className="text-sm text-green-700">{locale.sentDescription}</p>
                  </div>
                </div>
              )}
              <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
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
                      value={form.firstName}
                      onChange={(e) => setForm({...form, firstName: e.target.value})}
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
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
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
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    placeholder={locale.emailFieldPlaceholder}
                      className="bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm px-4 py-3 focus:outline-none focus:border-[#C4356A] transition-colors"
                    />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                      {locale.referralSource}
                  </label>

                  <select
                      name="referralSource"
                      value={form.referralSource || ""}
                      onChange={(e) =>
                      setForm({
                          ...form,
                          referralSource: e.target.value,
                      })
                      }
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                  >
                      <option value="" className='bg-slate-500 text-white'>{locale.referralOptions.select}</option>
                      <option value="Facebook" className='bg-slate-500 text-white'>{locale.referralOptions.facebook}</option>
                      <option value="Instagram" className='bg-slate-500 text-white'>{locale.referralOptions.instagram}</option>
                      <option value="Website" className='bg-slate-500 text-white'>{locale.referralOptions.website}</option>
                      <option value="Friend" className='bg-slate-500 text-white'>{locale.referralOptions.friend}</option>
                      <option value="Company" className='bg-slate-500 text-white'>{locale.referralOptions.company}</option>
                      <option value="Other" className='bg-slate-500 text-white'>{locale.referralOptions.other}</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-[11px] text-white/40 uppercase tracking-wider">
                    {locale.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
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
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-white/45 hover:text-white transition-colors">
                      {l.label}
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