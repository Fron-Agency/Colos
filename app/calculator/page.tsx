import CalculatorClient from "@/components/calculator-section";
import { Footer } from "@/components/footer";
import { localizedMetadata } from '@/lib/request-language'
import { PageStructuredData } from '@/components/structured-data'

export function generateMetadata() { return localizedMetadata('/calculator') }

export default function CalculatorPage() {
  return (
    <>
      <PageStructuredData internal="/calculator" />
      <CalculatorClient />
      <Footer />
    </>
  );
}
