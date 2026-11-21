'use client'

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { languages, type Language } from '@/lib/translations'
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
  const lang = useSyncExternalStore(subscribeToLanguage, readLanguage, () => defaultLanguageContext.lang)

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
