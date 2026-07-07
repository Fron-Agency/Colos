'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { type Language } from '@/lib/translations'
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

export default function AppShell({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('fr')

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <Navbar lang={lang} onLanguageChange={setLang}/>
      {children}
    </LanguageContext.Provider>
  )
}
