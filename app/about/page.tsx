import type { Metadata } from "next";
import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer";

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/about', metadata)
}

const metadata: Metadata = {
  title: "À Propos de COLOS SA — Courtier FINMA Agréé en Suisse",
  description:
    "COLOS SA est un courtier en assurances indépendant, enregistré auprès de la FINMA. Plus de 15 ans d'expérience, plus de 10 000 clients satisfaits en Suisse. Découvrez notre équipe.",
  keywords: [
    "COLOS SA",
    "courtier assurance Suisse",
    "FINMA agréé",
    "assurance indépendant",
    "équipe COLOS",
    "expert assurance Suisse",
  ],
  openGraph: {
    title: "À Propos de COLOS SA — Courtier FINMA Agréé",
    description:
      "Courtier en assurances indépendant, enregistré FINMA. Plus de 15 ans d'expérience pour trouver la meilleure couverture à vos côtés.",
    type: "website",
    url: '/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: "À Propos de COLOS SA — Courtier FINMA Agréé",
    description: "Courtier en assurances indépendant, enregistré FINMA. Plus de 15 ans d'expérience.",
  },
};

export default function About() {
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <div className="max-w-4xl mx-auto px-6 pt-36 pb-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance">
            À propos de <span className="italic brand-gradient-text">COLOS SA</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Courtier en assurances indépendant, enregistré auprès de la FINMA (F01459929). Plus de 15 ans d&apos;expérience et 10 000 clients satisfaits en Suisse.
          </p>
        </div>
        <div className="py-24">
          <BlogSection />
        </div>
        <Footer />
    </main>
  )
}
