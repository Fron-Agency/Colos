'use client'

import { useState, useEffect } from 'react'
import { homePaths } from '@/lib/guide-routes'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import translations, { Language, languages, Translation } from '@/lib/translations'

interface NavbarProps {
  lang: Language
  onLanguageChange: (lang: Language) => void
}

const navLinks = (locale: Translation['navigation'], lang: Language) => [
  { label: locale.home, href: homePaths[lang] },
  { label: locale.calculator, href: '/calculator' },
  { label: locale.services, href: '/services' },
  { label: locale.about, href: '/about' },
  { label: locale.blog, href: '/blog' },
  { label: locale.contact, href: '/contact' },
]

export function Navbar({ lang, onLanguageChange } : NavbarProps) {
  const locale = translations[lang].navigation
  const navItems = navLinks(locale, lang)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClasses = scrolled
    ? 'bg-[#FDFAF5]/95 text-slate-800 border-b border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.08)] backdrop-blur-md'
    : 'bg-slate-950/35 text-white border-b border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl'

  const linkClasses = scrolled
    ? 'text-slate-700 hover:text-slate-950'
    : 'text-white/85 hover:text-white'

  const selectClasses = scrolled
    ? 'border-slate-200 bg-white/80 text-slate-700 hover:border-slate-300'
    : 'border-white/30 bg-white/10 text-white hover:border-white/50 hover:bg-white/20'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${headerClasses}`}
    >
      <nav
        className="w-full px-6 md:px-12 h-20 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link href={homePaths[lang]} className="flex items-center shrink-0" aria-label={`COLOS · ${locale.home}`} onClick={() => setOpen(false)}>
          <Image
            src="/colosLogo.png"
            alt="COLOS"
            width={140}
            height={60}
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden xl:flex items-center gap-5 2xl:gap-8 flex-1 justify-center" role="list">
          {navItems.map(({ label, href }) => (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                className={`nav-link whitespace-nowrap text-xs tracking-[0.12rem] font-medium uppercase transition-colors ${linkClasses}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="hidden xl:flex items-center gap-4 shrink-0">
          <select
            id="language-select-desktop"
            aria-label={locale.language}
            value={lang}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className={`w-[72px] rounded-full border px-3 py-2 text-[11px] font-semibold tracking-[0.12em] outline-none transition-colors ${selectClasses}`}
          >
            {languages.map((l) => (
              <option key={l} value={l} className="text-slate-700 bg-white">
                {l}
              </option>
            ))}
          </select>

          <a
            href="tel:+41215526022"
            className={`flex items-center gap-1.5 text-[13px] whitespace-nowrap transition-colors ${linkClasses}`}
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            +41 21 552 60 22
          </a>

          <Link
            href="/calculator"
            className={`whitespace-nowrap px-5 py-2.5 text-[13px] font-semibold tracking-[0.12em] rounded-full transition-all ${
              scrolled
                ? 'bg-[#3B0A66] text-white shadow-[0_10px_25px_rgba(59,10,102,0.25)] hover:opacity-90'
                : 'bg-white/90 text-slate-900 shadow-[0_10px_25px_rgba(255,255,255,0.2)] hover:bg-white'
            }`}
          >
            {locale.startComparison}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`xl:hidden p-2 rounded-full transition-colors ${
            scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
          onClick={() => setOpen(!open)}
          aria-label={open ? locale.closeMenu : locale.openMenu}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="xl:hidden absolute inset-x-0 top-full bg-white px-6 pt-4 pb-8 border-t border-slate-200 shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
          <ul className="flex flex-col mb-6" role="list">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex py-3.5 text-sm border-b border-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mb-5">
            <select
              id="language-select-mobile"
              aria-label={locale.language}
              value={lang}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="w-full rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none"
            >
              {languages.map((l) => (
                <option key={l} value={l} className="text-slate-700 bg-white">
                  {l}
                </option>
              ))}
            </select>
          </div>
          <Link
            href="/calculator"
            onClick={() => setOpen(false)}
            className="block w-full text-center py-3.5 rounded-full bg-white text-slate-900 text-sm font-semibold shadow-[0_10px_25px_rgba(255,255,255,0.2)]"
          >
            {locale.startComparison}
          </Link>
        </div>
      )}
    </header>
  )
}


