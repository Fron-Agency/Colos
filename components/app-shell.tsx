'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import Navbar from '@/components/navbar'
import { type Language } from '@/lib/translations'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within AppShell')
  }
  return context
}

export default function AppShell({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('fr')

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <Navbar lang={lang} onLanguageChange={setLang} />
      {children}
    </LanguageContext.Provider>
  )
}
