'use client'

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { languages, type Language } from '@/lib/translations'
import { usePathname, useRouter } from 'next/navigation'
import { guideLanguage, homePaths } from '@/lib/guide-routes'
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

const languageKey = 'colos-language'
const languageChangeEvent = 'colos-language-change'
let currentLanguage: Language = 'fr'

function readLanguage(): Language {
  try {
    const storedLanguage = window.localStorage.getItem(languageKey)
    return languages.find((language) => language === storedLanguage) ?? currentLanguage
  } catch {
    return currentLanguage
  }
}

function setLang(language: Language) {
  currentLanguage = language
  try {
    window.localStorage.setItem(languageKey, language)
  } catch {
    // Keep switching languages when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(languageChangeEvent))
}

function subscribeToLanguage(callback: () => void) {
  window.addEventListener(languageChangeEvent, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(languageChangeEvent, callback)
    window.removeEventListener('storage', callback)
  }
}

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const preference = useSyncExternalStore(subscribeToLanguage, readLanguage, () => defaultLanguageContext.lang)

  const routeLanguage = guideLanguage(pathname)
  const lang = routeLanguage ?? preference

  function selectLanguage(language: Language) {
    setLang(language)
    if (routeLanguage && language !== routeLanguage) {
      const equivalent = pathname === '/changer-caisse-maladie' && language === 'de' ? '/de/krankenkasse-wechseln'
        : pathname === '/de/krankenkasse-wechseln' && language === 'fr' ? '/changer-caisse-maladie' : homePaths[language]
      router.push(equivalent)
    }
  }

  useEffect(() => {
    if (routeLanguage) setLang(routeLanguage)
    document.documentElement.lang = lang
  }, [lang, routeLanguage])

  return (
    <LanguageContext.Provider value={{ lang, setLang: selectLanguage }}>
      <Navbar lang={lang} onLanguageChange={selectLanguage} />
      {children}
    </LanguageContext.Provider>
  )
}
