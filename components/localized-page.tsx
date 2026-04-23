'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ServicesSection from '@/components/services-section'
import WhyUsSection from '@/components/why-us-section'
import BlogSection from '@/components/blog-section'
import Footer from '@/components/footer'
import translations, { type Language } from '@/lib/translations'

export default function LocalizedPage() {
  const [lang, setLang] = useState<Language>('fr')
  const locale = translations[lang]

  return (
    <main>
      <Navbar lang={lang} onLanguageChange={setLang} />
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <ServicesSection lang={lang} />
      <WhyUsSection lang={lang} />
      <BlogSection lang={lang} />
      {/* <Footer lang={lang} /> */}
    </main>
  )
}
