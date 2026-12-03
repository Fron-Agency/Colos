import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer";
import Link from "next/link"
import { available, pageFor } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/about') }

// Company introduction (all insurance lines). Only facts already published by COLOS or the
// commercial register (offices, UID, FINMA registration number) are stated.
const intro = {
  fr: {
    paragraphs: [
      'COLOS SA conseille les particuliers et les familles sur leurs assurances en Suisse. Pour l’assurance maladie (base et complémentaires), un calculateur permet de comparer les primes ; pour l’assurance voiture, ménage et responsabilité civile, vie et prévoyance, protection juridique, voyage ou animaux, une demande courte permet de préparer le conseil.',
      'COLOS SA est une société anonyme inscrite au registre du commerce du canton du Valais (UID CHE-298.621.528). Elle a son siège à la Route du Simplon 51, 1902 Evionnaz (VS) et un bureau de vente à Renens (VD), près de Lausanne. Elle publie son numéro d’enregistrement FINMA F01459929, que vous pouvez vérifier dans le registre officiel des intermédiaires d’assurance.',
      'Une demande de conseil ne résilie ni ne conclut aucun contrat. Les assureurs et produits examinés ainsi que toute rémunération sont à clarifier avec l’équipe avant engagement.',
    ],
    links: [['Assurance maladie en Suisse', '/services/assurance-sante'], ['Comparer les primes', '/calculator'], ['Toutes nos assurances', '/services'], ['Contacter COLOS', '/contact']],
    register: ['Vérifier dans le registre FINMA', 'https://www.finma.ch/fr/autorisation/intermediation-dassurance/registersuche/'],
  },
  de: {
    paragraphs: [
      'COLOS SA berät Privatpersonen und Familien zu ihren Versicherungen in der Schweiz. Für die Krankenversicherung (Grund- und Zusatzversicherung) steht ein Prämienrechner zur Verfügung; für Auto, Hausrat und Haftpflicht, Leben und Vorsorge, Rechtsschutz, Reise oder Tiere bereitet eine kurze Anfrage die Beratung vor.',
      'COLOS SA ist eine im Handelsregister des Kantons Wallis eingetragene Aktiengesellschaft (UID CHE-298.621.528). Sie hat ihren Sitz an der Route du Simplon 51, 1902 Evionnaz (VS) und ein Verkaufsbüro in Renens (VD), in der Nähe von Lausanne. Es publiziert die FINMA-Registrierungsnummer F01459929, die Sie im offiziellen Register der Versicherungsvermittler prüfen können.',
      'Eine Beratungsanfrage kündigt keinen Vertrag und schliesst keinen ab. Welche Versicherer und Produkte geprüft werden und welche Vergütung gilt, ist vor einer Beauftragung mit dem Team zu klären.',
    ],
    links: [['Krankenversicherung in der Schweiz', '/services/assurance-sante'], ['Prämien prüfen', '/calculator'], ['Alle Versicherungen', '/services'], ['COLOS kontaktieren', '/contact']],
    register: ['Im FINMA-Register prüfen', 'https://www.finma.ch/de/bewilligung/versicherungsvermittlung/registersuche/'],
  },
  en: {
    paragraphs: [
      'COLOS SA advises individuals and families on their insurance in Switzerland. For health insurance (basic and supplementary), a calculator lets you compare premiums; for car, household and liability, life and pension, legal protection, travel or pet insurance, a short request prepares the advice.',
      'COLOS SA is a public limited company registered in the commercial register of the canton of Valais (UID CHE-298.621.528). It has its registered office at Route du Simplon 51, 1902 Evionnaz (VS) and a sales office in Renens (VD), near Lausanne. It publishes its FINMA registration number F01459929, which you can check in the official register of insurance intermediaries.',
      'A request for advice does not cancel or create any contract. The insurers and products considered and any compensation should be clarified with the team before you commit.',
    ],
    links: [['Swiss health insurance', '/services/assurance-sante'], ['Explore premium options', '/calculator'], ['All our insurance', '/services'], ['Contact COLOS', '/contact']],
    register: ['Check the FINMA register', 'https://www.finma.ch/en/authorisation/insurance-intermediaries/registersuche/'],
  },
  it: {
    paragraphs: [
      'COLOS SA consiglia privati e famiglie sulle loro assicurazioni in Svizzera. Per l’assicurazione malattia (di base e complementari) un calcolatore permette di confrontare i premi; per l’assicurazione auto, economia domestica e responsabilità civile, vita e previdenza, protezione giuridica, viaggio o animali, una breve richiesta permette di preparare la consulenza.',
      'COLOS SA è una società anonima iscritta nel registro di commercio del Cantone Vallese (IDI CHE-298.621.528). Ha sede in Route du Simplon 51, 1902 Evionnaz (VS) e un ufficio vendite a Renens (VD), vicino a Losanna. Pubblica il proprio numero di registrazione FINMA F01459929, che può verificare nel registro ufficiale degli intermediari assicurativi.',
      'Una richiesta di consulenza non disdice né conclude alcun contratto. Gli assicuratori e i prodotti esaminati, nonché qualsiasi remunerazione, vanno chiariti con il team prima di un impegno.',
    ],
    links: [['Assicurazione malattia in Svizzera', '/services/assurance-sante'], ['Confrontare i premi', '/calculator'], ['Tutte le nostre assicurazioni', '/services'], ['Contattare COLOS', '/contact']],
    register: ['Verificare nel registro FINMA', 'https://www.finma.ch/it/autorizzazione/intermediazione-assicurativa/registersuche/'],
  },
}

export default async function About() {
  const lang = await requestLanguage()
  const copy = pageFor('/about')!.variants[lang]!
  const text = intro[lang]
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
