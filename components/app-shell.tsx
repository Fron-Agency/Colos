'use client'

import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import type { Language } from '@/lib/translations'
import { available, languages, matchLocalizedPath } from '@/lib/localized-routes'
import { captureEntrance } from '@/lib/lead-attribution'
import { trackAcquisition } from '@/lib/gtm'
import { Navbar } from './navbar'

interface LanguageContextValue {
  lang: Language
  choices: Language[]
  setLang: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const defaultLanguageContext: LanguageContextValue = {
  lang: 'fr',
  choices: [],
  setLang: () => undefined,
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  return context ?? defaultLanguageContext
}

export default function AppShell({ children, initialLanguage }: { children: ReactNode; initialLanguage: Language }) {
  const pathname = usePathname()
  const current = matchLocalizedPath(pathname)
  const lang = current?.lang ?? initialLanguage
  const choices = current ? languages.filter(language => available(current.page, language)) : []

  function setLang(language: Language) {
    const { pathname, search, hash } = window.location
    const route = matchLocalizedPath(pathname)
    const destination = route && available(route.page, language)?.path
    if (!destination) return
    // Locale editions share App Router segments. Fetch the new document and its server-rendered metadata.
    window.location.assign(destination + search + hash)
  }

  useEffect(() => {
    captureEntrance()
    const trackClick = (event: MouseEvent) => {
      const target = event.target instanceof Element && event.target.closest('[data-lead-cta]')
      const kind = target && target.getAttribute('data-lead-cta')
      if (kind === 'calculator' || kind === 'consultation') trackAcquisition('enquiry_cta', kind, current?.page.category)
    }
    document.addEventListener('click', trackClick)
    document.documentElement.lang = lang + '-CH'
    return () => document.removeEventListener('click', trackClick)
  }, [lang, pathname, current?.page.category])

  return (
    <LanguageContext.Provider value={{ lang, setLang, choices }}>
      <Navbar solid={current?.page.pageType !== 'home'} current={current?.page} calculatorPage={current?.page.id === 'calculator'} hasEnquiry={!!current && ['home', 'service', 'guide', 'quote', 'local', 'hub', 'contact'].includes(current.page.pageType)} choices={choices} lang={lang} onLanguageChange={setLang} />
      {children}
    </LanguageContext.Provider>
  )
}
