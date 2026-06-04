import type { Metadata } from "next";
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "About Us | COLOS",
  description:
    "Learn more about COLOS, our expertise, values, and commitment to delivering innovative solutions for businesses.",
  keywords: [
    "COLOS",
    "About COLOS",
    "Company",
    "Technology",
    "Software Development",
    "Digital Solutions",
  ],
  openGraph: {
    title: "About Us | COLOS",
    description:
      "Learn more about COLOS, our expertise, values, and commitment to delivering innovative solutions.",
    type: "website",
  },
  alternates: {
    canonical: '/about'
  }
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