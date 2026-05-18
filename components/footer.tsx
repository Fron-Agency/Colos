'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import translations, { type Language } from '@/lib/translations'
import Image from 'next/image'
import Link from 'next/link'
import ColosLogo from '../public/images/colosLogo.png'

interface FooterProps {
  lang: Language
}

const logoRays = Array.from({ length: 12 }).map((_, i) => {
  const angle = (i * 30 * Math.PI) / 180
  const innerR = 10
  const outerR = i % 3 === 0 ? 18 : 15
  const x1 = Number((20 + innerR * Math.cos(angle)).toFixed(4))
  const y1 = Number((20 + innerR * Math.sin(angle)).toFixed(4))
  const x2 = Number((20 + outerR * Math.cos(angle)).toFixed(4))
  const y2 = Number((20 + outerR * Math.sin(angle)).toFixed(4))

  return {
    x1,
    y1,
    x2,
    y2,
    strokeWidth: i % 3 === 0 ? 2.5 : 1.5,
  }
})

const serviceLinks = [
  { label: 'Assurance santé', href: '#services' },
  { label: 'Assurance-vie', href: '#services' },
  { label: 'Assurance protection juridique', href: '#services' },
  { label: 'Assurance habitation', href: '#services' },
  { label: 'Assurance voyage', href: '#services' },
  { label: 'Assurance pour animaux de compagnie', href: '#services' },
  { label: 'Assurance voiture', href: '#services' },
]

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang].footer
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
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
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
      })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden"
      aria-label="Pied de page COLOS"
      style={{
        background: 'linear-gradient(135deg, #3D006E 0%, #6B1A8A 40%, #C41578 75%, #E91E8C 100%)',
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, white, transparent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, white, transparent)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid lg:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            {/* Logo */}
            <div className='mb-5'>
              <Image
                src={ColosLogo}
                alt="COLOS Logo"
                width={421}
                height={196}
                style={{ width: '144px', height: 'auto' }}
              />
            </div>
            <div className="text-white/70 text-sm font-sans space-y-1 mb-5">
              <p className="font-semibold text-white">COLOS SA</p>
              <p>1902 Evionnaz</p>
            </div>

            <div className="text-white/70 text-sm font-sans space-y-1 mb-5">
              <a href="tel:+41215526022" className="block hover:text-white transition-colors">
                +41 21 552 60 22
              </a>
              <a href="mailto:info@colos.ch" className="block hover:text-white transition-colors">
                info@colos.ch
              </a>
            </div>

            <div className="text-white/60 text-xs font-sans space-y-1">
              <div className="flex gap-3">
                <span className="font-semibold text-white/70">UID:</span>
                <span>CHE-298.621.528</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold text-white/70">Finma:</span>
                <span>F01459929</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-white font-sans font-bold text-sm tracking-wider uppercase mb-5">
            {t.serviceLinks.length ? t.serviceLinks[0].label : ""}
            </h3>
            <ul className="space-y-2.5" role="list">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/65 hover:text-white text-sm font-sans transition-colors duration-200 hover:pl-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-sans font-bold text-sm tracking-wider uppercase mb-2">
              {t.newsletterHeading}
            </h3>
            <p className="text-white/65 text-sm font-sans mb-5 leading-relaxed">
              {t.newsletterDescription}
            </p>

            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-white font-sans text-sm text-center">
                {t.newsletterSuccess}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3" noValidate>
                {/* First Name */}
                <input
                  type="text"
                  placeholder={t.firstNamePlaceholder}
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full bg-white text-[#1a1a1a] rounded-lg px-4 py-3 text-sm"
                  required
                />

                {/* Last Name */}
                <input
                  type="text"
                  placeholder={t.lastNamePlaceholder}
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full bg-white text-[#1a1a1a] rounded-lg px-4 py-3 text-sm"
                />

                {/* Email */}
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-white text-[#1a1a1a] rounded-lg px-4 py-3 text-sm"
                  required
                />

                {/* Phone */}
                <input
                  type="tel"
                  placeholder={t.phonePlaceholder}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-white text-[#1a1a1a] rounded-lg px-4 py-3 text-sm"
                />

                <button
                  type="submit"
                  className="w-full bg-[#3D006E] hover:bg-[#2d0052] text-white font-bold text-sm py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  {t.subscribeButton}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs font-sans text-center sm:text-left">
            &copy; 2024 {t.copyright}
          </p>
          <div className="flex gap-6">
            <Link href={t.legalLinks[0].href} className="text-white/50 text-xs font-sans hover:text-white/80 transition-colors">{t.legalLinks[0].label}</Link>
            <Link href={t.legalLinks[1].href} className="text-white/50 text-xs font-sans hover:text-white/80 transition-colors">{t.legalLinks[1].label}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
