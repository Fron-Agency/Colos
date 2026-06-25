import type { Metadata } from "next";
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"

export const metadata: Metadata = {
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
  alternates: {
    canonical: '/about',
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
        <div className="py-24">
          <AboutSection asH1={true} />
        </div>
        <Footer />
    </main>
  )
}