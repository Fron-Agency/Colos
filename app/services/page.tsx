import type { Metadata } from 'next'
import Footer from "@/components/footer"
import ServicesSection from "@/components/services-section"

export const metadata: Metadata = {
  title: 'COLOS Services',
  description: 'You can check out COLOS Services',
  alternates: {
    canonical: '/services',
  },
}

export default function Services() {

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <div className="py-24">
          <ServicesSection asH1={true}/>
        </div>
        <Footer />
    </main>
  )
}