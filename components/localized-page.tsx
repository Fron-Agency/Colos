"use client"

import { Hero } from '@/components/hero'
import HowItWorks from '@/components/how-it-works'
import { InsuranceCoverage, InsurerLogos } from '@/components/insurer-logos'
import { WhyCOLOS } from '@/components/why-colos'
import { Trust } from '@/components/trust'
import { FAQ } from '@/components/faq'
import { Footer } from '@/components/footer'
import { useLanguage } from './app-shell'

export default function Home() {
  const { lang } = useLanguage()

  return (
    <>
      <main>
        <Hero lang={lang} />
        <HowItWorks lang={lang} />
        <InsurerLogos lang={lang} />
        <InsuranceCoverage lang={lang} />
        <WhyCOLOS lang={lang} />
        <Trust lang={lang} />
        <FAQ lang={lang} />
      </main>
      <Footer />
    </>
  )
}
