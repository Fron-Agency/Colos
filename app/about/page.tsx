import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer";
import Link from "next/link"
import { Breadcrumbs, cx, s, trailFor } from "@/components/interior/ui"
import { available, localizedHref, pageFor } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'
import { PageStructuredData } from '@/components/structured-data'

export function generateMetadata() { return localizedMetadata('/about') }

// Existing legal disclosures and related links.
const intro = {
  fr: {
    paragraphs: [
      'COLOS SA est une société anonyme inscrite au registre du commerce du canton du Valais (UID CHE-298.621.528). Elle a son siège à la Route du Simplon 51, 1902 Evionnaz (VS) et un bureau de vente à Renens (VD), près de Lausanne. Elle publie son numéro d’enregistrement FINMA F01459929, que vous pouvez vérifier dans le registre officiel des intermédiaires d’assurance.',
      'Une demande de conseil ne résilie ni ne conclut aucun contrat. Les assureurs et produits examinés ainsi que toute rémunération sont à clarifier avec l’équipe avant engagement.',
    ],
    links: [['Assurance maladie en Suisse', '/services/assurance-sante'], ['Comparer les primes', '/calculator'], ['Toutes nos assurances', '/services'], ['Contacter COLOS', '/contact']],
    register: ['Vérifier dans le registre FINMA', 'https://www.finma.ch/fr/autorisation/intermediation-dassurance/registersuche/'],
  },
  de: {
    paragraphs: [
      'COLOS SA ist eine im Handelsregister des Kantons Wallis eingetragene Aktiengesellschaft (UID CHE-298.621.528). Sie hat ihren Sitz an der Route du Simplon 51, 1902 Evionnaz (VS) und ein Verkaufsbüro in Renens (VD), in der Nähe von Lausanne. Es publiziert die FINMA-Registrierungsnummer F01459929, die Sie im offiziellen Register der Versicherungsvermittler prüfen können.',
      'Eine Beratungsanfrage kündigt keinen Vertrag und schliesst keinen ab. Welche Versicherer und Produkte geprüft werden und welche Vergütung gilt, ist vor einer Beauftragung mit dem Team zu klären.',
    ],
    links: [['Krankenversicherung in der Schweiz', '/services/assurance-sante'], ['Prämien prüfen', '/calculator'], ['Alle Versicherungen', '/services'], ['COLOS kontaktieren', '/contact']],
    register: ['Im FINMA-Register prüfen', 'https://www.finma.ch/de/bewilligung/versicherungsvermittlung/registersuche/'],
  },
  en: {
    paragraphs: [
      'COLOS SA is a public limited company registered in the commercial register of the canton of Valais (UID CHE-298.621.528). It has its registered office at Route du Simplon 51, 1902 Evionnaz (VS) and a sales office in Renens (VD), near Lausanne. It publishes its FINMA registration number F01459929, which you can check in the official register of insurance intermediaries.',
      'A request for advice does not cancel or create any contract. The insurers and products considered and any compensation should be clarified with the team before you commit.',
    ],
    links: [['Swiss health insurance', '/services/assurance-sante'], ['Explore premium options', '/calculator'], ['All our insurance', '/services'], ['Contact COLOS', '/contact']],
    register: ['Check the FINMA register', 'https://www.finma.ch/en/authorisation/insurance-intermediaries/registersuche/'],
  },
  it: {
    paragraphs: [
      'COLOS SA è una società anonima iscritta nel registro di commercio del Cantone Vallese (IDI CHE-298.621.528). Ha sede in Route du Simplon 51, 1902 Evionnaz (VS) e un ufficio vendite a Renens (VD), vicino a Losanna. Pubblica il proprio numero di registrazione FINMA F01459929, che può verificare nel registro ufficiale degli intermediari assicurativi.',
      'Una richiesta di consulenza non disdice né conclude alcun contratto. Gli assicuratori e i prodotti esaminati, nonché qualsiasi remunerazione, vanno chiariti con il team prima di un impegno.',
    ],
    links: [['Assicurazione malattia in Svizzera', '/services/assurance-sante'], ['Confrontare i premi', '/calculator'], ['Tutte le nostre assicurazioni', '/services'], ['Contattare COLOS', '/contact']],
    register: ['Verificare nel registro FINMA', 'https://www.finma.ch/it/autorizzazione/intermediazione-assicurativa/registersuche/'],
  },
}

const presentation = {
  fr: {
    heading: "À propos de COLOS SA",
    subtitle: "Votre courtier indépendant en assurances et en prévoyance",
    slogan: "Nous négocions. Vous y gagnez.",
    presentation: "Un courtier indépendant à vos côtés",
    value: "Un interlocuteur pour vos assurances",
    company: "Informations sur COLOS SA",
    closing: "Un seul interlocuteur. De nombreuses compagnies. Des solutions pour tous.",
    promise: "Votre confiance, notre engagement.",
    cta: "Demander un conseil",
    paragraphs: [
      "COLOS SA est une société suisse de courtage en assurances non liée. Grâce à notre collaboration avec 90 % des compagnies d’assurance présentes sur le marché suisse, nous vous proposons un large choix de solutions adaptées à vos besoins, à votre situation et à votre budget.",
      "Du bébé à naître à l’enfant, de l’adulte à la famille, de l’indépendant à l’entreprise, nous avons des solutions d’assurance pour chaque profil et chaque étape de la vie.",
      "Nos conseillers qualifiés, titulaires de la certification AFA, travaillent dans votre intérêt et non dans celui d’une compagnie d’assurance.",
      "Pourquoi perdre du temps à contacter plusieurs assureurs ? Avec COLOS SA, vous bénéficiez d’un interlocuteur unique qui compare les offres, négocie les conditions, optimise vos couvertures et vous accompagne dans la gestion de vos contrats ainsi qu’en cas de sinistre.",
      "COLOS SA est enregistrée auprès de la FINMA sous le numéro F01459929."
    ]
  },
  de: {
    heading: "Über COLOS SA",
    subtitle: "Ihr unabhängiger Broker für Versicherungen und Vorsorge",
    slogan: "Wir verhandeln. Sie profitieren.",
    presentation: "Ein unabhängiger Broker an Ihrer Seite",
    value: "Eine Anlaufstelle für Ihre Versicherungen",
    company: "Angaben zu COLOS SA",
    closing: "Eine Anlaufstelle. Viele Versicherungsgesellschaften. Lösungen für alle.",
    promise: "Ihr Vertrauen, unser Engagement.",
    cta: "Beratung anfragen",
    paragraphs: [
      "COLOS SA ist ein ungebundenes Schweizer Versicherungsbrokerunternehmen. Dank unserer Zusammenarbeit mit 90 % der auf dem Schweizer Markt tätigen Versicherungsgesellschaften bieten wir Ihnen eine breite Auswahl an Lösungen, die zu Ihren Bedürfnissen, Ihrer Situation und Ihrem Budget passen.",
      "Vom ungeborenen Baby bis zum Kind, von Erwachsenen bis zu Familien, von Selbstständigerwerbenden bis zu Unternehmen: Wir bieten Versicherungslösungen für jede Lebenslage und jede Lebensphase.",
      "Unsere qualifizierten Beraterinnen und Berater mit VBV-Zertifizierung arbeiten in Ihrem Interesse und nicht im Interesse einer Versicherungsgesellschaft.",
      "Warum Zeit damit verlieren, mehrere Versicherer zu kontaktieren? Bei COLOS SA haben Sie eine einzige Ansprechperson. Sie vergleicht Angebote, verhandelt Konditionen, optimiert Ihren Versicherungsschutz und unterstützt Sie bei der Verwaltung Ihrer Verträge sowie im Schadenfall.",
      "COLOS SA ist bei der FINMA unter der Nummer F01459929 registriert."
    ]
  },
  en: {
    heading: "About COLOS SA",
    subtitle: "Your independent insurance and pension broker",
    slogan: "We negotiate. You benefit.",
    presentation: "An independent broker by your side",
    value: "One point of contact for your insurance",
    company: "Company information",
    closing: "One point of contact. Many insurers. Solutions for everyone.",
    promise: "Your trust, our commitment.",
    cta: "Request advice",
    paragraphs: [
      "COLOS SA is a non-tied Swiss insurance brokerage. By working with 90% of the insurance companies operating in Switzerland, we offer a wide choice of solutions suited to your needs, circumstances and budget.",
      "From unborn babies and children to adults and families, and from self-employed professionals to companies, we offer insurance solutions for every customer and every stage of life.",
      "Our qualified advisers hold AFA certification and work in your interests, rather than those of any insurance company.",
      "Why spend time contacting multiple insurers? With COLOS SA, you have a single point of contact who compares offers, negotiates terms, optimises your cover and helps you manage your policies and deal with claims.",
      "COLOS SA is registered with FINMA under number F01459929."
    ]
  },
  it: {
    heading: "Chi siamo: COLOS SA",
    subtitle: "Il vostro broker indipendente in assicurazioni e previdenza",
    slogan: "Noi negoziamo. Voi ci guadagnate.",
    presentation: "Un broker indipendente al vostro fianco",
    value: "Un unico interlocutore per le vostre assicurazioni",
    company: "Informazioni su COLOS SA",
    closing: "Un unico interlocutore. Numerose compagnie. Soluzioni per tutti.",
    promise: "La vostra fiducia, il nostro impegno.",
    cta: "Richiedere una consulenza",
    paragraphs: [
      "COLOS SA è una società svizzera di brokeraggio assicurativo non vincolata. Grazie alla collaborazione con il 90% delle compagnie assicurative attive sul mercato svizzero, vi proponiamo un’ampia scelta di soluzioni adatte alle vostre esigenze, alla vostra situazione e al vostro budget.",
      "Dai nascituri ai bambini, dagli adulti alle famiglie, dai lavoratori indipendenti alle aziende: proponiamo soluzioni assicurative per ogni profilo e ogni fase della vita.",
      "I nostri consulenti qualificati, titolari della certificazione AFA, operano nel vostro interesse e non in quello di una compagnia assicurativa.",
      "Perché perdere tempo a contattare più assicuratori? Con COLOS SA avete un unico interlocutore che confronta le offerte, negozia le condizioni, ottimizza le coperture e vi affianca nella gestione dei contratti e in caso di sinistro.",
      "COLOS SA è iscritta nel registro della FINMA con il numero F01459929."
    ]
  }
}

export default async function About() {
  const lang = await requestLanguage()
  const text = presentation[lang]
  const details = intro[lang]

  return (
    <main className={cx(s.scope, s.root)}>
      <PageStructuredData internal="/about" />
      <div className={s.wrap}>
        <Breadcrumbs trail={trailFor(pageFor('/about')!, lang)} lang={lang} />
        <header className={cx(s.hero, s.heroSimple)}>
          <div>
            <h1 className={s.h1}>{text.heading}</h1>
            <p className={s.lead}>{text.subtitle}</p>
            <p className={s.slogan}>{text.slogan}</p>
          </div>
        </header>
        <div className={s.single}>
          <div className={s.article}>
            <section className={s.section} aria-labelledby="about-presentation">
              <h2 id="about-presentation" className={s.h2}>{text.presentation}</h2>
              <div className={s.prose}>
                {text.paragraphs.slice(0, 3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
            <section className={s.section} aria-labelledby="about-value">
              <h2 id="about-value" className={s.h2}>{text.value}</h2>
              <div className={s.prose}>
                <p>{text.paragraphs[3]}</p>
              </div>
            </section>
            <section className={s.panel} aria-labelledby="about-company">
              <h2 id="about-company" className={s.h2}>{text.company}</h2>
              <div className={s.prose}>
                <p>{details.paragraphs[0]}</p>
                <p>{text.paragraphs[4]}</p>
                <p>
                  <a href={details.register[1]}>{details.register[0]}</a>
                </p>
                <p>{details.paragraphs[1]}</p>
              </div>
              <div className={s.chips}><ul>
                {details.links.map(([label, href]) => {
                  const target = available(pageFor(href)!, lang)
                  return target ? (
                    <li key={href}>
                      <Link href={target.path}>{label}</Link>
                    </li>
                  ) : null
                })}
              </ul></div>
            </section>
          </div>
        </div>
        <section className={s.statement} aria-labelledby="about-closing">
          <h2 id="about-closing" className={s.h2}>{text.closing}</h2>
          <p>{text.promise}</p>
          <Link href={localizedHref('/contact', lang)} className={cx(s.btn, s.btnLight)}>
            {text.cta} <span className={s.arrow} aria-hidden="true">↗</span>
          </Link>
        </section>
        <BlogSection />
      </div>
      <Footer />
    </main>
  )
}
