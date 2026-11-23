'use client'

import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import type { Language } from '@/lib/translations'
import { localizedHref, matchLocalizedPath } from '@/lib/localized-routes'
import { Navbar } from './navbar'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const defaultLanguageContext: LanguageContextValue = {
  lang: 'fr',
  setLang: () => undefined,
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  return context ?? defaultLanguageContext
}

export default function AppShell({ children, initialLanguage }: { children: ReactNode; initialLanguage: Language }) {
  const pathname = usePathname()
  const router = useRouter()
  const lang = matchLocalizedPath(pathname)?.lang ?? initialLanguage

  function setLang(language: Language) {
    const { pathname, search, hash } = window.location
    const path = matchLocalizedPath(pathname)?.path ?? '/'
    const destination = localizedHref(path, language)
    router.push(destination + search + hash, { scroll: false })
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <Navbar lang={lang} onLanguageChange={setLang} />
      {children}
    </LanguageContext.Provider>
  )
}
