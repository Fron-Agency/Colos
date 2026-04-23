import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ServicesSection from '@/components/services-section'
import WhyUsSection from '@/components/why-us-section'
import BlogSection from '@/components/blog-section'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyUsSection />
      <BlogSection />
      <Footer />
    </main>
  )
}
