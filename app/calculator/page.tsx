import CalculatorClient from "@/components/calculator-section";
import { Footer } from "@/components/footer";
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/calculator') }

export default function CalculatorPage() {
  return (
    <>
      <CalculatorClient />
      <Footer />
    </>
  );
}
