import { Footer } from '@/components/footer'
import { ServicesHero } from '@/components/services-hero'
import Link from 'next/link'
import { available, pageFor, pages, type Language, type Page } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/services')
}

// Insurance hub, generated from the registry: one card per insurance line (pages whose parent is
// the hub, ordered by `order`), listing that line's guides and quote pages (pages whose parent is
// the line). Health insurance has the premium calculator; the other lines use the request form.
const byOrder = (a: Page, b: Page) => (a.order ?? 99) - (b.order ?? 99)
function hubGroups(lang: Language) {
  return pages
    .filter((page) => page.parentId === 'services')
    .sort(byOrder)
    .flatMap((group) => {
      const v = available(group, lang)
      if (!v) return []
      const children = pages
        .filter((child) => child.parentId === group.id)
        .flatMap((child) => {
          const c = available(child, lang)
          return c ? [c] : []
        })
      return [{ id: group.id, v, children }]
    })
}
const catalogueSections = [
  {
    ids: ["health"],
    copy: {
      fr: { heading: "Santé et famille", description: "Comparez l’assurance de base et préparez vos démarches pour chaque membre du foyer." },
      de: { heading: "Gesundheit und Familie", description: "Vergleichen Sie die Grundversicherung und bereiten Sie die nächsten Schritte für jedes Familienmitglied vor." },
      it: { heading: "Salute e famiglia", description: "Confronti l’assicurazione di base e prepari le pratiche per ogni membro della famiglia." },
      en: { heading: "Health and family", description: "Compare compulsory health cover and prepare the next steps for each member of your household." },
    },
  },
  {
    ids: ["car","motorcycle","building","household","rental-guarantee","liability","legal-protection"],
    copy: {
      fr: { heading: "Mobilité et habitation", description: "Examinez les protections pour votre véhicule et vos biens, votre responsabilité civile et vos besoins de protection juridique." },
      de: { heading: "Mobilität und Wohnen", description: "Prüfen Sie den Schutz für Ihr Fahrzeug und Ihre Sachen, Ihre Privathaftpflicht und Ihren Bedarf an Rechtsschutz." },
      it: { heading: "Mobilità e abitazione", description: "Esamini le coperture per il veicolo e i beni, la responsabilità civile privata e le esigenze di protezione giuridica." },
      en: { heading: "Motoring and home", description: "Review cover for your vehicle and belongings, personal liability and legal expenses." },
    },
  },
  {
    ids: ["life","pillar-3a","pillar-3b","vested-benefits","retirement-planning","income-protection"],
    copy: {
      fr: { heading: "Prévoyance et vie", description: "Identifiez les conséquences financières d’un décès pour vos proches et le niveau de protection à examiner." },
      de: { heading: "Vorsorge und Leben", description: "Klären Sie die finanziellen Folgen eines Todesfalls für Ihre Angehörigen und den benötigten Schutz." },
      it: { heading: "Previdenza e vita", description: "Valuti le conseguenze economiche di un decesso per i Suoi familiari e la protezione da esaminare." },
      en: { heading: "Pension planning and life cover", description: "Consider the financial impact of a death on your dependants and the protection they may need." },
    },
  },
  {
    ids: ["travel","pets"],
    copy: {
      fr: { heading: "Loisirs et voyages", description: "Préparez vos déplacements et examinez la couverture des frais vétérinaires de votre animal." },
      de: { heading: "Freizeit und Reisen", description: "Bereiten Sie Ihre Reisen vor und prüfen Sie den Versicherungsschutz für Tierarztkosten." },
      it: { heading: "Tempo libero e viaggi", description: "Prepari i Suoi viaggi e verifichi la copertura delle spese veterinarie per il Suo animale." },
      en: { heading: "Leisure and travel", description: "Plan for travel disruptions and review cover for your pet’s veterinary costs." },
    },
  },
  {
    ids: ["occupational-accident","motor-fleet","employer-pension","sickness-allowance","business-liability","business-property","business-legal","cyber-insurance"],
    copy: {
      fr: { heading: "Entreprises et indépendants", description: "Préparez les assurances du personnel, la prévoyance professionnelle et la couverture de votre flotte." },
      de: { heading: "Unternehmen und Selbstständige", description: "Planen Sie Unfallschutz und berufliche Vorsorge für Mitarbeitende sowie die Versicherung Ihrer Flotte." },
      it: { heading: "Aziende e indipendenti", description: "Prepari la copertura infortuni, la previdenza del personale e la copertura della flotta aziendale." },
      en: { heading: "Businesses and self-employed professionals", description: "Prepare accident cover, occupational pensions and insurance for your company vehicles." },
    },
  },
  {
    ids: ["lausanne","insurance-review","cancellation-claims","welcome-switzerland","pension-assets-finder"],
    copy: {
      fr: { heading: "Conseil en assurances", description: "Passez en revue vos assurances et préparez vos démarches avec les guides et consultations COLOS." },
      de: { heading: "Versicherungsberatung", description: "Prüfen Sie Ihre Versicherungen und bereiten Sie die nächsten Schritte mit den Ratgebern und der Beratung von COLOS vor." },
      it: { heading: "Consulenza assicurativa", description: "Trovi i recapiti dell’ufficio vendite di Renens e prepari la Sua richiesta di consulenza." },
      en: { heading: "Insurance advice", description: "Review your insurance and prepare your next steps with COLOS guides and consultations." },
    },
  },
]
const otherInsurance = {
  fr: { heading: 'Autres assurances', description: '' },
  de: { heading: 'Weitere Versicherungen', description: '' },
  it: { heading: 'Altre assicurazioni', description: '' },
  en: { heading: 'Other insurance', description: '' },
}
const premiumSource = {
  fr: {
    heading: 'Primes 2027 de l’assurance de base',
    body: 'Notre calculateur reprend les primes publiées sur Priminfo, le comparateur officiel de l’Office fédéral de la santé publique (OFSP). Les montants restent indicatifs : seule l’offre de l’assureur fait foi.',
    calculator: 'Comparer les primes',
    official: 'Consulter Priminfo (OFSP)',
    href: 'https://www.priminfo.admin.ch/fr/praemien',
  },
  de: {
    heading: 'Prämien 2027 der Grundversicherung',
    body: 'Unser Prämienrechner übernimmt die auf Priminfo veröffentlichten Prämien, dem offiziellen Vergleich des Bundesamts für Gesundheit (BAG). Die Beträge sind unverbindlich; massgebend ist die Offerte des Versicherers.',
    calculator: 'Prämien prüfen',
    official: 'Priminfo (BAG) öffnen',
    href: 'https://www.priminfo.admin.ch/de/praemien',
  },
  en: {
    heading: '2027 basic health insurance premiums',
    body: 'Our calculator uses the premiums published on Priminfo, the official comparison of the Federal Office of Public Health (FOPH). Amounts are indicative; only the insurer’s offer is binding.',
    calculator: 'Explore premium options',
    official: 'Open Priminfo (FOPH)',
    href: 'https://www.priminfo.admin.ch/en/praemien',
  },
  it: {
    heading: 'Premi 2027 dell’assicurazione di base',
    body: 'Il nostro calcolatore riprende i premi pubblicati su Priminfo, il confronto ufficiale dell’Ufficio federale della sanità pubblica (UFSP). Gli importi sono indicativi: fa fede solo l’offerta dell’assicuratore.',
    calculator: 'Confrontare i premi',
    official: 'Consultare Priminfo (UFSP)',
    href: 'https://www.priminfo.admin.ch/it/praemien',
  },
}

export default async function Services() {
  const lang = await requestLanguage()
  const calculator = available(pageFor('/calculator')!, lang)
  const groups = hubGroups(lang)
  const sections = catalogueSections.map(({ ids, copy }) => ({
    anchor: ids[0],
    ...copy[lang],
    items: groups.filter(({ id }) => ids.includes(id)),
  }))
  const remaining = groups.filter(({ id }) => !catalogueSections.some(({ ids }) => ids.includes(id)))
  if (remaining.length) sections.push({ anchor: "other-insurance", ...otherInsurance[lang], items: remaining })
  const source = premiumSource[lang]

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
      }}
    >
      <ServicesHero />
      <div className="py-24">
        {sections.filter(({ items }) => items.length > 0).map(({ anchor, heading, description, items }) => (
          <section id={anchor} key={heading} className="mx-auto mb-10 max-w-6xl scroll-mt-24 px-6">
            <div className="rounded-xl bg-background p-6 text-foreground [overflow-wrap:anywhere]">
              <h2 className="font-serif text-3xl">{heading}</h2>
              {description && <p className="mt-2 max-w-3xl leading-relaxed">{description}</p>}
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(({ id, v, children }) => (
                  <li key={id} className="h-full rounded-xl border border-border bg-card p-5 [overflow-wrap:anywhere]">
                    <h3 className="font-serif text-2xl">
                      <Link href={v.path} className="underline-offset-4 hover:underline">
                        {v.label ?? v.title}
                      </Link>
                    </h3>
                    <p className="mt-3">{v.description}</p>
                    {children.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-foreground/10 pt-4 text-sm">
                        {children.map((child) => (
                          <li key={child.path}>
                            <Link href={child.path} className="underline underline-offset-4">
                              {child.label ?? child.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
        {source && calculator && (
          <section className="mx-auto max-w-6xl px-6">
            <div className="rounded-xl bg-white p-8 text-foreground">
              <h2 className="font-serif text-2xl">{source.heading}</h2>
              <p className="mt-3 max-w-3xl">{source.body}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href={calculator.path}
                  data-lead-cta="calculator"
                  className="brand-gradient px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
                >
                  {source.calculator}
                </Link>
                <a
                  href={source.href}
                  className="border border-foreground/20 px-6 py-3 text-sm font-medium hover:border-foreground/50"
                >
                  {source.official}
                </a>
              </div>
            </div>
          </section>
        )}
      </div>
      <Footer />
    </main>
  )
}
