'use client'

import { useLanguage } from '@/components/app-shell'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ServicesSection from '@/components/services-section'
import WhyUsSection from '@/components/why-us-section'
import BlogSection from '@/components/blog-section'
import Footer from '@/components/footer'

export default function LocalizedPage() {
  const { lang } = useLanguage()

  return (
    <main>
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <ServicesSection lang={lang} />
      <WhyUsSection lang={lang} />
      <BlogSection lang={lang} showViewAllBtn={true}/>
      <Footer lang={lang} />
    </main>
  )
}
