import type { Metadata } from 'next'
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: 'COLOS SA Contact',
  description: "In colos you can contact us, and we come back to you as soon as possible",
  alternates: {
    canonical: '/contact',
  },
}

export default function Contact() {
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <ContactSection />
        <Footer />
    </main>
  )
}