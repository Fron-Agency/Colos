import CalculatorClient from "@/components/calculator-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calculator | COLOS",
  description:
    "Estimate costs and discover tailored solutions with the COLOS calculator.",
  keywords: [
    "COLOS",
    "Calculator",
    "Cost Estimator",
    "Business Solutions",
    "Digital Services",
  ],
  openGraph: {
    title: "Calculator | COLOS",
    description:
      "Estimate costs and discover tailored solutions with the COLOS calculator.",
    type: "website",
  },
  alternates: {
    canonical: '/calculator',
  },
};

export default function CalculatorPage() {
  return <CalculatorClient />;
}