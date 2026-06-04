"use client"

import { useLanguage } from "@/components/app-shell"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Contact() {
  const { lang } = useLanguage()

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <ContactSection lang={lang} />
        <Footer lang={lang} />
    </main>
  )
}