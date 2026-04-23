'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import translations, { languages, type Language, type Translation } from '@/lib/translations'

interface NavbarProps {
  lang: Language
  onLanguageChange: (lang: Language) => void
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

const navLinks = (locale: Translation['navigation']) => [
  { label: locale.home, href: '#home' },
  { label: locale.about, href: '#about' },
  { label: locale.services, href: '#services' },
  { label: locale.blog, href: '#blog' },
  { label: locale.contact, href: '#contact' },
]

export default function Navbar({ lang, onLanguageChange }: NavbarProps) {
  const locale = translations[lang].navigation
  const navItems = navLinks(locale)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[#3D006E]/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group" aria-label="COLOS - Accueil">
          <ColosLogo />
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7" role="list">
          {navItems.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={cn(
                  'text-xs font-semibold tracking-widest transition-colors duration-200',
                  link.label === locale.home
                    ? 'text-[#E91E8C]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2">
            {languages.map((code) => (
              <button
                key={code}
                onClick={() => onLanguageChange(code)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-semibold uppercase transition-all duration-200',
                  code === lang
                    ? 'bg-white text-[#3D006E]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                )}
                aria-label={`Switch language to ${code}`}
                type="button"
              >
                {code}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            className="bg-[#E91E8C] hover:bg-[#c41578] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors duration-200"
          >
            {locale.signup}
          </a>
          {/* <button className="flex items-center gap-1 text-white text-sm font-medium border border-white/30 rounded-md px-3 py-2 hover:bg-white/10 transition-colors">
            {lang.toUpperCase()} <ChevronDown className="w-3.5 h-3.5" />
          </button> */}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#3D006E]/98 backdrop-blur-md border-t border-white/10">
          <ul className="flex flex-col py-4 px-6 gap-4" role="list">
            {navItems.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block text-sm font-semibold tracking-widest text-white/80 hover:text-white py-2 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                className="block w-full text-center bg-[#E91E8C] hover:bg-[#c41578] text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Inscrivez-vous maintenant
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

function ColosLogo() {
  return (
    <div className="flex items-center gap-2">
      {/* Sun/rays SVG icon */}
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="8" fill="white" />
        {/* Rays */}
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
  )
}