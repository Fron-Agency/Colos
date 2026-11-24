import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer";
import Link from "next/link"
import { available, pageFor } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/about') }

// Health-insurance-only company introduction. Only facts already published by COLOS
// (offices, FINMA registration number) are stated; legal status must be confirmed by
// the owner before further claims are added (spec §7.3).
const intro = {
  fr: {
    paragraphs: [
      'COLOS SA conseille les particuliers et les familles sur l’assurance maladie en Suisse : assurance de base (LAMal), primes, franchises, modèles de soins et changement de caisse.',
      'La société a son siège à Evionnaz (VS) et un bureau de vente à Renens (VD), près de Lausanne. Elle publie son numéro d’enregistrement FINMA F01459929, que vous pouvez vérifier dans le registre officiel des intermédiaires d’assurance.',
      'Une demande de conseil ne résilie ni ne conclut aucun contrat. Les assureurs et produits examinés ainsi que toute rémunération sont à clarifier avec l’équipe avant engagement.',
    ],
    links: [['Assurance maladie en Suisse', '/services/assurance-sante'], ['Comparer les primes', '/calculator'], ['Contacter COLOS', '/contact']],
    register: ['Vérifier dans le registre FINMA', 'https://www.finma.ch/fr/autorisation/intermediation-dassurance/registersuche/'],
  },
  de: {
    paragraphs: [
      'COLOS SA berät Privatpersonen und Familien zur Krankenversicherung in der Schweiz: Grundversicherung (KVG), Prämien, Franchise, Versicherungsmodelle und Kassenwechsel.',
      'Das Unternehmen hat seinen Sitz in Evionnaz (VS) und ein Verkaufsbüro in Renens (VD), in der Nähe von Lausanne. Es publiziert die FINMA-Registrierungsnummer F01459929, die Sie im offiziellen Register der Versicherungsvermittler prüfen können.',
      'Eine Beratungsanfrage kündigt keinen Vertrag und schliesst keinen ab. Welche Versicherer und Produkte geprüft werden und welche Vergütung gilt, ist vor einer Beauftragung mit dem Team zu klären.',
    ],
    links: [['Krankenversicherung in der Schweiz', '/services/assurance-sante'], ['Prämien prüfen', '/calculator'], ['COLOS kontaktieren', '/contact']],
    register: ['Im FINMA-Register prüfen', 'https://www.finma.ch/de/bewilligung/versicherungsvermittlung/registersuche/'],
  },
  en: {
    paragraphs: [
      'COLOS SA advises individuals and families on Swiss health insurance: basic insurance (KVG/LAMal), premiums, deductibles, care models and switching insurer.',
      'The company has its registered office in Evionnaz (VS) and a sales office in Renens (VD), near Lausanne. It publishes its FINMA registration number F01459929, which you can check in the official register of insurance intermediaries.',
      'A request for advice does not cancel or create any contract. The insurers and products considered and any compensation should be clarified with the team before you commit.',
    ],
    links: [['Swiss health insurance', '/services/assurance-sante'], ['Explore premium options', '/calculator'], ['Contact COLOS', '/contact']],
    register: ['Check the FINMA register', 'https://www.finma.ch/en/authorisation/insurance-intermediaries/registersuche/'],
  },
}

export default async function About() {
  const lang = await requestLanguage()
  const copy = pageFor('/about')!.variants[lang]!
  const text = lang === 'it' ? undefined : intro[lang]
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
            {copy.title}
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            {copy.description}
          </p>
        </div>
        {text && (
          <section className="max-w-4xl mx-auto px-6 pb-8">
            <div className="rounded-xl bg-white p-8 text-foreground">
              {text.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-4 leading-relaxed">{paragraph}</p>
              ))}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                {text.links.map(([label, href]) => {
                  const target = available(pageFor(href)!, lang)
                  return target ? (
                    <Link key={href} href={target.path} className="text-primary underline underline-offset-4">
                      {label}
                    </Link>
                  ) : null
                })}
                <a href={text.register[1]} className="text-primary underline underline-offset-4">
                  {text.register[0]}
                </a>
              </div>
            </div>
          </section>
        )}
        <div className="py-24">
          <BlogSection />
        </div>
        <Footer />
    </main>
  )
}
