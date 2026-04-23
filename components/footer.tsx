'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import translations, { type Language } from '@/lib/translations'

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
  { label: 'Assurance santé', href: '#' },
  { label: 'Assurance-vie', href: '#' },
  { label: 'Assurance protection juridique', href: '#' },
  { label: 'Assurance habitation', href: '#' },
  { label: 'Assurance voyage', href: '#' },
  { label: 'Assurance pour animaux de compagnie', href: '#' },
  { label: 'Assurance voiture', href: '#' },
]

export default function Footer({ lang }: FooterProps) {
  const locale = translations[lang]
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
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
            <div className="flex items-center gap-2 mb-6">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <circle cx="20" cy="20" r="8" fill="white" />
                {logoRays.map((ray, i) => (
                  <line
                    key={i}
                    x1={ray.x1}
                    y1={ray.y1}
                    x2={ray.x2}
                    y2={ray.y2}
                    stroke="white"
                    strokeWidth={ray.strokeWidth}
                    strokeLinecap="round"
                  />
                ))}
              </svg>
              <span className="text-white font-serif font-bold text-xl tracking-wide">COLOS</span>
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
              Prestations de services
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
              Abonnez-vous
            </h3>
            <p className="text-white/65 text-sm font-sans mb-5 leading-relaxed">
              Abonnez-vous à notre newsletter pour des réductions et plus encore.
            </p>

            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-white font-sans text-sm text-center">
                Merci ! Vous êtes abonné(e) avec succès.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Votre adresse e-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Abonnez-vous avec nous"
                  className="w-full bg-white text-[#1a1a1a] placeholder:text-gray-400 rounded-lg px-4 py-3 text-sm font-sans mb-3 outline-none focus:ring-2 focus:ring-white/50"
                  required
                  aria-label="Adresse e-mail pour la newsletter"
                />
                <button
                  type="submit"
                  className="w-full bg-[#3D006E] hover:bg-[#2d0052] text-white font-bold text-sm py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  S&apos;abonner
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs font-sans text-center sm:text-left">
            &copy; 2024 Tous droits réservés par Trokit
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/50 hover:text-white text-xs font-sans transition-colors">
              Impressum
            </a>
            <a href="#" className="text-white/50 hover:text-white text-xs font-sans transition-colors">
              Data Protection
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
