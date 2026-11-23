import CalculatorClient from "@/components/calculator-section";
import type { Metadata } from "next";
import { Footer } from "@/components/footer";

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/calculator', metadata)
}

const metadata: Metadata = {
  title: "Calculateur de Primes d'Assurance Maladie Suisse — Gratuit | COLOS SA",
  description:
    "Comparez les primes d'assurance maladie par code postal, âge et franchise. Outil officiel basé sur les données priminfo.admin.ch. Résultats instantanés, devis gratuit, sans engagement.",
  keywords: [
    "calculateur assurance maladie Suisse",
    "comparateur primes assurance",
    "calcul prime LAMal",
    "assurance santé calcul",
    "priminfo Suisse",
    "franchise assurance Suisse",
    "COLOS calculateur",
  ],
  openGraph: {
    title: "Calculateur de Primes Assurance Maladie Suisse — COLOS SA",
    description:
      "Comparez les primes d'assurance maladie en Suisse par âge, code postal et franchise. Gratuit et sans engagement.",
    type: "website",
    url: '/calculator',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Calculateur Assurance Maladie Suisse Gratuit — COLOS SA",
    description: "Comparez les primes d'assurance maladie en Suisse. Gratuit et sans engagement.",
  },
};

export default function CalculatorPage() {
  return (
    <>
      <CalculatorClient />
      <Footer />
    </>
  );
}
