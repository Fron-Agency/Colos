import type { Language } from './localized-routes'
import type { LeadIntent } from './health-intents'
import { homeAnchors } from './home-anchors'

// Homepage copy (V9 design) in the three published languages, plus the product list of the
// homepage request form. Every product maps onto an existing lead intent so analytics, the API
// whitelist and the stored insurance_category stay unchanged; the precise product chosen is
// written into the enquiry message.

export const productGroups = [
  { id: 'health', products: ['lamal', 'lca', 'hospital', 'dental', 'alternative', 'accident', 'hospitalCapital', 'baby', 'junior', 'friends'] },
  { id: 'mobility', products: ['car', 'moto', 'household', 'liability', 'building', 'rentDeposit', 'legal'] },
  { id: 'pension', products: ['p3a', 'p3b', 'life', 'incapacity', 'vestedBenefits', 'retirement'] },
  { id: 'leisure', products: ['travel', 'assistance', 'pets'] },
  { id: 'business', products: ['laa', 'lpp', 'dailyAllowance', 'businessLiability', 'property', 'businessLegal', 'cyber', 'fleet'] },
  { id: 'financing', products: ['mortgage', 'credit'] },
  { id: 'services', products: ['review', 'mandate', 'claims'] },
] as const

export type ProductGroup = (typeof productGroups)[number]['id']
export type Product = (typeof productGroups)[number]['products'][number]

const other: LeadIntent = 'general_health_question'
export const productIntent: Record<Product, LeadIntent> = {
  lamal: 'basic_health',
  lca: 'supplementary_health',
  hospital: 'supplementary_health',
  dental: 'supplementary_health',
  alternative: 'supplementary_health',
  accident: other,
  hospitalCapital: 'supplementary_health',
  baby: 'family_children',
  junior: 'family_children',
  friends: other,
  car: 'car',
  moto: 'car',
  household: 'household',
  liability: 'liability',
  building: other,
  rentDeposit: other,
  legal: 'legal_protection',
  p3a: 'life_pension',
  p3b: 'life_pension',
  life: 'life_pension',
  incapacity: 'life_pension',
  vestedBenefits: other,
  retirement: 'life_pension',
  travel: 'travel',
  assistance: 'travel',
  pets: 'pets',
  laa: other,
  lpp: other,
  dailyAllowance: other,
  businessLiability: other,
  property: other,
  businessLegal: other,
  cyber: other,
  fleet: other,
  mortgage: other,
  credit: other,
  review: other,
  mandate: other,
  claims: other,
}

export function isProduct(value: string): value is Product {
  return value in productIntent
}

const productLabels: Record<Language, Record<Product, string>> = {
  fr: {
    lamal: 'Assurance maladie de base (LAMal)',
    lca: 'Complémentaires ambulatoires (LCA)',
    hospital: 'Hospitalisation complémentaire',
    dental: 'Assurance dentaire',
    alternative: 'Médecines complémentaires',
    accident: 'Assurance accident',
    hospitalCapital: 'Capital hospitalisation',
    baby: 'COLOS Baby – assurance prénatale',
    junior: 'COLOS Junior',
    friends: 'COLOS Friends – recommander un proche',
    car: 'Assurance automobile',
    moto: 'Assurance moto',
    household: 'Assurance ménage',
    liability: 'Responsabilité civile privée',
    building: 'Assurance bâtiment',
    rentDeposit: 'Garantie de loyer',
    legal: 'Protection juridique',
    p3a: 'Troisième pilier 3a',
    p3b: 'Troisième pilier 3b',
    life: 'Assurance vie / décès',
    incapacity: 'Incapacité de gain',
    vestedBenefits: 'Libre passage LPP',
    retirement: 'Prévoyance retraite',
    travel: 'Assurance voyage et annulation',
    assistance: 'Assistance à l’étranger',
    pets: 'Assurance animaux',
    laa: 'Accidents professionnels (LAA)',
    lpp: 'Prévoyance professionnelle (LPP)',
    dailyAllowance: 'Perte de gain maladie',
    businessLiability: 'RC entreprise et professionnelle',
    property: 'Assurance choses et interruption',
    businessLegal: 'Protection juridique professionnelle',
    cyber: 'Cyberassurance',
    fleet: 'Flotte automobile',
    mortgage: 'Hypothèques',
    credit: 'Crédit privé',
    review: 'Bilan d’assurances',
    mandate: 'Mandat de gestion',
    claims: 'Résiliation et sinistres',
  },
  de: {
    lamal: 'Grundversicherung (KVG)',
    lca: 'Ambulante Zusatzversicherungen (VVG)',
    hospital: 'Spitalzusatzversicherung',
    dental: 'Zahnversicherung',
    alternative: 'Komplementärmedizin',
    accident: 'Unfallversicherung',
    hospitalCapital: 'Spitalkapital',
    baby: 'COLOS Baby – pränatale Versicherung',
    junior: 'COLOS Junior',
    friends: 'COLOS Friends – jemanden empfehlen',
    car: 'Autoversicherung',
    moto: 'Motorradversicherung',
    household: 'Hausratversicherung',
    liability: 'Privathaftpflicht',
    building: 'Gebäudeversicherung',
    rentDeposit: 'Mietkautionsversicherung',
    legal: 'Rechtsschutz',
    p3a: 'Säule 3a',
    p3b: 'Säule 3b',
    life: 'Lebens- / Todesfallversicherung',
    incapacity: 'Erwerbsunfähigkeit',
    vestedBenefits: 'Freizügigkeit (BVG)',
    retirement: 'Altersvorsorge',
    travel: 'Reise- und Annullierungsversicherung',
    assistance: 'Assistance im Ausland',
    pets: 'Tierversicherung',
    laa: 'Berufsunfall (UVG)',
    lpp: 'Berufliche Vorsorge (BVG)',
    dailyAllowance: 'Krankentaggeld',
    businessLiability: 'Betriebs- und Berufshaftpflicht',
    property: 'Sach- und Betriebsunterbrechungsversicherung',
    businessLegal: 'Betriebsrechtsschutz',
    cyber: 'Cyberversicherung',
    fleet: 'Fahrzeugflotte',
    mortgage: 'Hypotheken',
    credit: 'Privatkredit',
    review: 'Versicherungscheck',
    mandate: 'Verwaltungsmandat',
    claims: 'Kündigungen und Schadenfälle',
  },
  en: {
    lamal: 'Basic health insurance (KVG/LAMal)',
    lca: 'Supplementary outpatient cover (VVG/LCA)',
    hospital: 'Supplementary hospital cover',
    dental: 'Dental insurance',
    alternative: 'Complementary medicine',
    accident: 'Accident insurance',
    hospitalCapital: 'Hospital lump-sum cover',
    baby: 'COLOS Baby – prenatal insurance',
    junior: 'COLOS Junior',
    friends: 'COLOS Friends – recommend someone',
    car: 'Car insurance',
    moto: 'Motorbike insurance',
    household: 'Household contents insurance',
    liability: 'Personal liability insurance',
    building: 'Building insurance',
    rentDeposit: 'Rent deposit guarantee',
    legal: 'Legal protection insurance',
    p3a: 'Pillar 3a',
    p3b: 'Pillar 3b',
    life: 'Life / death cover',
    incapacity: 'Loss of earnings cover',
    vestedBenefits: 'Vested benefits (BVG/LPP)',
    retirement: 'Retirement planning',
    travel: 'Travel and cancellation insurance',
    assistance: 'Assistance abroad',
    pets: 'Pet insurance',
    laa: 'Occupational accident insurance (UVG/LAA)',
    lpp: 'Occupational pension (BVG/LPP)',
    dailyAllowance: 'Sickness daily allowance',
    businessLiability: 'Business and professional liability',
    property: 'Property and business interruption insurance',
    businessLegal: 'Business legal protection',
    cyber: 'Cyber insurance',
    fleet: 'Vehicle fleet',
    mortgage: 'Mortgages',
    credit: 'Personal loan',
    review: 'Insurance review',
    mandate: 'Management mandate',
    claims: 'Cancellations and claims',
  },
  it: {
    lamal: 'Assicurazione malattia di base (LAMal)',
    lca: 'Complementari ambulatoriali (LCA)',
    hospital: 'Complementare ospedaliera',
    dental: 'Assicurazione dentaria',
    alternative: 'Medicina complementare',
    accident: 'Assicurazione infortuni',
    hospitalCapital: 'Capitale ospedaliero',
    baby: 'COLOS Baby – assicurazione prenatale',
    junior: 'COLOS Junior',
    friends: 'COLOS Friends – raccomandare una persona cara',
    car: 'Assicurazione auto',
    moto: 'Assicurazione moto',
    household: 'Assicurazione economia domestica',
    liability: 'Responsabilità civile privata',
    building: 'Assicurazione stabili',
    rentDeposit: 'Garanzia d’affitto',
    legal: 'Protezione giuridica',
    p3a: 'Pilastro 3a',
    p3b: 'Pilastro 3b',
    life: 'Assicurazione vita / decesso',
    incapacity: 'Incapacità di guadagno',
    vestedBenefits: 'Libero passaggio LPP',
    retirement: 'Previdenza per la vecchiaia',
    travel: 'Assicurazione viaggio e annullamento',
    assistance: 'Assistenza all’estero',
    pets: 'Assicurazione animali',
    laa: 'Infortuni professionali (LAINF)',
    lpp: 'Previdenza professionale (LPP)',
    dailyAllowance: 'Indennità giornaliera di malattia',
    businessLiability: 'RC aziendale e professionale',
    property: 'Assicurazione cose e interruzione d’esercizio',
    businessLegal: 'Protezione giuridica aziendale',
    cyber: 'Assicurazione cyber',
    fleet: 'Flotta di veicoli',
    mortgage: 'Ipoteche',
    credit: 'Credito privato',
    review: 'Check-up assicurativo',
    mandate: 'Mandato di gestione',
    claims: 'Disdette e sinistri',
  },
}

export function productLabel(product: Product, lang: Language) {
  return productLabels[lang][product]
}

const groupLabels: Record<Language, Record<ProductGroup, string>> = {
  fr: {
    health: 'Santé et famille',
    mobility: 'Mobilité et habitation',
    pension: 'Prévoyance et vie',
    leisure: 'Loisirs et voyages',
    business: 'Entreprises et indépendants',
    financing: 'Financement et projets personnels',
    services: 'Conseil et services',
  },
  de: {
    health: 'Gesundheit und Familie',
    mobility: 'Mobilität und Wohnen',
    pension: 'Vorsorge und Leben',
    leisure: 'Freizeit und Reisen',
    business: 'Unternehmen und Selbständige',
    financing: 'Finanzierung und private Projekte',
    services: 'Beratung und Dienstleistungen',
  },
  en: {
    health: 'Health and family',
    mobility: 'Mobility and home',
    pension: 'Pension and life',
    leisure: 'Leisure and travel',
    business: 'Businesses and self-employed',
    financing: 'Financing and personal projects',
    services: 'Advice and services',
  },
  it: {
    health: 'Salute e famiglia',
    mobility: 'Mobilità e abitazione',
    pension: 'Previdenza e vita',
    leisure: 'Tempo libero e viaggi',
    business: 'Aziende e indipendenti',
    financing: 'Finanziamento e progetti personali',
    services: 'Consulenza e servizi',
  },
}

export function productOptions(lang: Language) {
  return productGroups.map((group) => ({
    label: groupLabels[lang][group.id],
    options: group.products.map((id) => ({ id, label: productLabels[lang][id] })),
  }))
}

// In-page anchors. Insurance grid and form keep the historical localized anchors (inbound links).
export function homeSections(lang: Language) {
  const own = {
    fr: { compare: 'comparateurs', business: 'entreprises', services: 'services', mandate: 'mandat' },
    de: { compare: 'vergleich', business: 'unternehmen', services: 'dienstleistungen', mandate: 'mandat' },
    en: { compare: 'compare', business: 'business', services: 'services', mandate: 'mandate' },
    it: { compare: 'confronti', business: 'aziende', services: 'servizi', mandate: 'mandato' },
  }[lang]
  return { insurance: homeAnchors[lang].coverage, form: homeAnchors[lang].form, ...own }
}

// Destinations: `page` = registry page id (localized link), `product` = scroll to the form with
// that product preselected, `anchor` = section on this page.
export type Target = { page: string } | { product: Product } | { anchor: 'compare' | 'business' | 'services' | 'mandate' | 'insurance' | 'form' }

type Copy = {
  hero: { eyebrow: string; title: string; highlight: string; text: string; compare: string; offer: string; signature: string; signatureNote: string }
  quickLabel: string
  quick: { title: string; note: string }[]
  products: {
    eyebrow: string
    title: string
    text: string
    all: string
    discover: string
    quote: string
    items: { title: string; text: string; page: string; product: Product }[]
  }
  compare: { eyebrow: string; title: string; text: string; calculator: string; request: string; note: string }
  family: {
    eyebrow: string
    title: string
    text: string
    baby: { eyebrow: string; title: string; amount: string; text: string; quote: string; more: string }
    junior: { eyebrow: string; title: string; text: string; link: string }
    friends: { eyebrow: string; title: string; text: string; link: string }
  }
  business: { eyebrow: string; title: string; text: string; quote: string; call: string; items: string[] }
  services: { eyebrow: string; title: string; text: string; all: string; items: { title: string; text: string; target: Target }[] }
  mandate: { eyebrow: string; title: string; text: string; cta: string; steps: string[] }
  trust: { eyebrow: string; title: string; text: string; points: string[] }
  contact: {
    eyebrow: string
    title: string
    text: string
    places: string
    name: string
    email: string
    phone: string
    postcode: string
    product: string
    choose: string
    consent: string
    submit: string
    optional: string
    validation: [required: string, email: string, postcode: string]
  }
}

export const homeCopy: Record<Language, Copy> = {
  fr: {
    hero: {
      eyebrow: 'Votre courtier indépendant suisse',
      title: 'Nous négocions.',
      highlight: 'Vous y gagnez.',
      text: 'Comprenez vos couvertures, comparez les offres et choisissez la protection adaptée à votre vie et à votre budget.',
      compare: 'Comparer mes assurances',
      offer: 'Obtenir une offre gratuite',
      signature: 'Vos assurances. Notre expertise. Votre tranquillité.',
      signatureNote: 'Offres et comparaisons gratuites, sans engagement.',
    },
    quickLabel: 'Les engagements COLOS',
    quick: [
      { title: 'Plusieurs assureurs', note: 'Un seul interlocuteur' },
      { title: 'Offres et comparaisons gratuites', note: 'Sans engagement' },
      { title: 'Vous restez libre de choisir', note: 'Un accompagnement personnalisé' },
    ],
    products: {
      eyebrow: 'Nos assurances',
      title: 'Protégez ce qui compte pour vous.',
      text: 'De votre santé à votre patrimoine, COLOS vous accompagne dans le choix de vos assurances, à chaque étape de votre vie.',
      all: 'Tous nos services',
      discover: 'Découvrir',
      quote: 'Demander une offre',
      items: [
        { title: 'Assurance maladie (LAMal)', text: 'Votre santé n’a pas de prix. Comparez les primes : les prestations légales sont identiques, mais les primes, franchises et modèles diffèrent.', page: 'health', product: 'lamal' },
        { title: 'Assurances complémentaires', text: 'Élargissez votre protection : lunettes, prévention, médicaments non pris en charge, transports, soins à l’étranger et autres prestations selon le contrat.', page: 'supplementary-outpatient', product: 'lca' },
        { title: 'Assurance automobile', text: 'La RC protège contre les dommages causés aux tiers. La casco partielle couvre notamment le vol et certains dommages naturels ; la casco complète ajoute généralement les collisions causées à votre véhicule.', page: 'car', product: 'car' },
        { title: 'Assurance ménage', text: 'Protégez votre mobilier, vos vêtements et vos appareils contre le vol, les dégâts d’eau et les autres risques assurés.', page: 'household', product: 'household' },
        { title: 'Responsabilité civile privée', text: 'Couvre les dommages dont vous êtes légalement responsable envers autrui.', page: 'liability', product: 'liability' },
        { title: 'Troisième pilier 3a', text: 'Épargne liée pour la retraite avec avantages fiscaux sous conditions.', page: 'pillar-3a', product: 'p3a' },
      ],
    },
    compare: {
      eyebrow: 'Comparateurs COLOS',
      title: 'Comparez mieux. Choisissez mieux.',
      text: 'Comparez les primes LAMal 2027 selon votre domicile, âge, franchise, modèle et couverture accident. Pour les complémentaires et toutes les autres assurances, demandez une comparaison gratuite et sans engagement des offres accessibles à COLOS.',
      calculator: 'Comparer mes primes LAMal',
      request: 'Demander une comparaison gratuite',
      note: 'Les prestations, tarifs et conditions dépendent des offres disponibles.',
    },
    family: {
      eyebrow: 'Santé et famille',
      title: 'À vos côtés, dès les premiers jours.',
      text: 'Préparez l’arrivée de votre enfant et accompagnez ses projets au fil des années.',
      baby: {
        eyebrow: 'COLOS Baby · Assurance prénatale',
        title: 'Préparez les couvertures de votre bébé avant sa naissance.',
        amount: 'CHF 200',
        text: 'CHF 200 en bon cadeau lorsque les complémentaires ambulatoire et hospitalisation sont en vigueur (LAMal seule exclue). Remis deux semaines après la naissance, selon les conditions du programme.',
        quote: 'Demander une offre',
        more: 'En savoir plus',
      },
      junior: {
        eyebrow: 'COLOS Junior',
        title: 'Grandir bien protégé.',
        text: 'Une protection et une épargne adaptées aux besoins de votre enfant.',
        link: 'Demander une offre COLOS Junior',
      },
      friends: {
        eyebrow: 'COLOS Friends · Assurance maladie',
        title: 'Recommandez un proche.',
        text: 'Recommandez COLOS à un proche et recevez CHF 100 si votre recommandation aboutit à la signature d’un contrat d’assurance complémentaire LCA éligible, selon les conditions du programme. Une LAMal seule ne donne droit à aucune récompense.',
        link: 'Recommander un proche',
      },
    },
    business: {
      eyebrow: 'Entreprises et indépendants',
      title: 'Votre activité mérite une protection adaptée.',
      text: 'Protégez votre entreprise, vos collaborateurs et votre activité. COLOS vous accompagne dans l’analyse de vos besoins et la comparaison des couvertures professionnelles accessibles.',
      quote: 'Demander une offre',
      call: 'Appeler COLOS',
      items: ['Accidents professionnels (LAA)', 'Prévoyance professionnelle (LPP)', 'Perte de gain maladie', 'Responsabilité civile professionnelle', 'Assurance choses et interruption', 'Cyberassurance'],
    },
    services: {
      eyebrow: 'Nos services de courtage',
      title: 'Un conseil qui va au-delà de la souscription.',
      text: 'Plusieurs assureurs, un interlocuteur. Vous restez libre de choisir.',
      all: 'Tous nos services',
      items: [
        { title: 'Bilan d’assurances', text: 'Analyse des primes, garanties, franchises, doublons et lacunes.', target: { page: 'insurance-review' } },
        { title: 'Gestion et mandat', text: 'Suivi de vos contrats selon le mandat convenu.', target: { anchor: 'mandate' } },
        { title: 'Résiliation et sinistres', text: 'Accompagnement dans vos démarches et échanges avec les assureurs.', target: { page: 'cancellation-claims' } },
        { title: 'Bienvenue en Suisse', text: 'Comprendre les assurances obligatoires lors de votre arrivée.', target: { page: 'welcome-switzerland' } },
        { title: 'LPP Finder', text: 'Accompagnement dans la recherche de vos avoirs de libre passage.', target: { page: 'pension-assets-finder' } },
      ],
    },
    mandate: {
      eyebrow: 'COLOS · Mandat de gestion',
      title: 'Confiez-nous vos assurances.',
      text: 'Un seul interlocuteur pour analyser vos contrats, négocier vos couvertures et vous conseiller lors de sinistres. COLOS ne vous facture pas de frais pour l’exécution du mandat et perçoit les commissions usuelles des assureurs.',
      cta: 'Demander le mandat de gestion',
      steps: ['Demandez le mandat et les informations réglementaires.', 'Complétez et signez le mandat.', 'Transmettez votre dossier pour validation par COLOS.'],
    },
    trust: {
      eyebrow: 'Pourquoi COLOS ?',
      title: 'Vos assurances. Notre expertise. Votre tranquillité.',
      text: 'Un accompagnement pour les particuliers, les familles et les entreprises, en fonction de leurs besoins et de leurs projets.',
      points: ['Plusieurs assureurs, un interlocuteur.', 'Vous restez libre de choisir.', 'Offres et comparaisons gratuites, sans engagement.'],
    },
    contact: {
      eyebrow: 'Parlons de vos assurances',
      title: 'Demandez votre offre et votre comparaison gratuites.',
      text: 'Gratuit et sans engagement. Les primes, intérêts et frais éventuels des contrats restent à votre charge.',
      places: 'Renens · Evionnaz',
      name: 'Nom et prénom',
      email: 'E-mail',
      phone: 'Téléphone',
      postcode: 'NPA',
      product: 'Produit ou financement',
      choose: 'Choisissez votre produit',
      consent: 'J’accepte d’être contacté au sujet de ma demande.',
      submit: 'Recevoir mon offre gratuite',
      optional: 'facultatif',
      validation: ['Veuillez compléter ce champ.', 'Veuillez saisir une adresse e-mail valide.', 'Veuillez saisir un NPA suisse à 4 chiffres.'],
    },
  },
  de: {
    hero: {
      eyebrow: 'Ihr unabhängiger Versicherungsbroker in der Schweiz',
      title: 'Wir verhandeln.',
      highlight: 'Sie profitieren.',
      text: 'Verstehen Sie Ihre Deckungen, vergleichen Sie Angebote und wählen Sie den Schutz, der zu Ihrem Leben und Ihrem Budget passt.',
      compare: 'Versicherungen vergleichen',
      offer: 'Kostenlose Offerte erhalten',
      signature: 'Ihre Versicherungen. Unsere Expertise. Ihre Ruhe.',
      signatureNote: 'Kostenlose und unverbindliche Offerten und Vergleiche.',
    },
    quickLabel: 'Die Zusagen von COLOS',
    quick: [
      { title: 'Mehrere Versicherer', note: 'Eine Ansprechperson' },
      { title: 'Kostenlose Offerten und Vergleiche', note: 'Unverbindlich' },
      { title: 'Sie entscheiden frei', note: 'Persönliche Begleitung' },
    ],
    products: {
      eyebrow: 'Unsere Versicherungen',
      title: 'Schützen Sie, was Ihnen wichtig ist.',
      text: 'Von Ihrer Gesundheit bis zu Ihrem Vermögen: COLOS begleitet Sie in jeder Lebensphase bei der Wahl Ihrer Versicherungen.',
      all: 'Alle Leistungen',
      discover: 'Mehr erfahren',
      quote: 'Offerte anfragen',
      items: [
        { title: 'Krankenversicherung (KVG)', text: 'Ihre Gesundheit ist unbezahlbar. Vergleichen Sie die Prämien: Die gesetzlichen Leistungen sind identisch, Prämien, Franchisen und Modelle unterscheiden sich jedoch.', page: 'health', product: 'lamal' },
        { title: 'Zusatzversicherungen', text: 'Erweitern Sie Ihren Schutz: Brillen, Prävention, nicht übernommene Medikamente, Transporte, Behandlungen im Ausland und weitere Leistungen je nach Vertrag.', page: 'supplementary-outpatient', product: 'lca' },
        { title: 'Autoversicherung', text: 'Die Haftpflicht deckt Schäden, die Sie Dritten zufügen. Die Teilkasko deckt namentlich Diebstahl und gewisse Naturereignisse; die Vollkasko ergänzt in der Regel Kollisionsschäden an Ihrem eigenen Fahrzeug.', page: 'car', product: 'car' },
        { title: 'Hausratversicherung', text: 'Schützen Sie Ihre Möbel, Kleider und Geräte gegen Diebstahl, Wasserschäden und weitere versicherte Risiken.', page: 'household', product: 'household' },
        { title: 'Privathaftpflicht', text: 'Deckt Schäden, für die Sie gegenüber Dritten gesetzlich haften.', page: 'liability', product: 'liability' },
        { title: 'Säule 3a', text: 'Gebundene Vorsorge für das Alter mit Steuervorteilen unter bestimmten Voraussetzungen.', page: 'pillar-3a', product: 'p3a' },
      ],
    },
    compare: {
      eyebrow: 'COLOS-Vergleiche',
      title: 'Besser vergleichen. Besser wählen.',
      text: 'Vergleichen Sie die KVG-Prämien 2027 nach Wohnort, Alter, Franchise, Modell und Unfalldeckung. Für Zusatzversicherungen und alle anderen Versicherungen fordern Sie einen kostenlosen und unverbindlichen Vergleich der Angebote an, die COLOS zugänglich sind.',
      calculator: 'KVG-Prämien vergleichen',
      request: 'Kostenlosen Vergleich anfragen',
      note: 'Leistungen, Tarife und Bedingungen hängen von den verfügbaren Angeboten ab.',
    },
    family: {
      eyebrow: 'Gesundheit und Familie',
      title: 'An Ihrer Seite, von den ersten Tagen an.',
      text: 'Bereiten Sie die Ankunft Ihres Kindes vor und begleiten Sie seine Pläne über die Jahre.',
      baby: {
        eyebrow: 'COLOS Baby · Pränatale Versicherung',
        title: 'Organisieren Sie die Versicherungen Ihres Babys schon vor der Geburt.',
        amount: 'CHF 200',
        text: 'Geschenkgutschein über CHF 200, wenn die ambulante Zusatzversicherung und die Spitalzusatzversicherung in Kraft sind (reine Grundversicherung ausgeschlossen). Übergabe zwei Wochen nach der Geburt, gemäss den Programmbedingungen.',
        quote: 'Offerte anfragen',
        more: 'Mehr erfahren',
      },
      junior: {
        eyebrow: 'COLOS Junior',
        title: 'Gut geschützt aufwachsen.',
        text: 'Schutz und Sparen, abgestimmt auf die Bedürfnisse Ihres Kindes.',
        link: 'Offerte für COLOS Junior anfragen',
      },
      friends: {
        eyebrow: 'COLOS Friends · Krankenversicherung',
        title: 'Empfehlen Sie eine nahestehende Person.',
        text: 'Empfehlen Sie COLOS weiter und erhalten Sie CHF 100, wenn Ihre Empfehlung zum Abschluss einer berechtigten Zusatzversicherung nach VVG führt, gemäss den Programmbedingungen. Eine reine Grundversicherung (KVG) berechtigt zu keiner Belohnung.',
        link: 'Jemanden empfehlen',
      },
    },
    business: {
      eyebrow: 'Unternehmen und Selbständige',
      title: 'Ihr Unternehmen verdient einen passenden Schutz.',
      text: 'Schützen Sie Ihr Unternehmen, Ihre Mitarbeitenden und Ihre Tätigkeit. COLOS begleitet Sie bei der Bedarfsanalyse und beim Vergleich der zugänglichen Unternehmensversicherungen.',
      quote: 'Offerte anfragen',
      call: 'COLOS anrufen',
      items: ['Berufsunfall (UVG)', 'Berufliche Vorsorge (BVG)', 'Krankentaggeld', 'Berufshaftpflicht', 'Sach- und Betriebsunterbrechung', 'Cyberversicherung'],
    },
    services: {
      eyebrow: 'Unsere Maklerdienstleistungen',
      title: 'Beratung, die über den Abschluss hinausgeht.',
      text: 'Mehrere Versicherer, eine Ansprechperson. Sie entscheiden frei.',
      all: 'Alle Leistungen',
      items: [
        { title: 'Versicherungscheck', text: 'Analyse von Prämien, Deckungen, Franchisen, Doppelversicherungen und Lücken.', target: { page: 'insurance-review' } },
        { title: 'Verwaltung und Mandat', text: 'Betreuung Ihrer Verträge gemäss vereinbartem Mandat.', target: { anchor: 'mandate' } },
        { title: 'Kündigungen und Schadenfälle', text: 'Begleitung bei Ihren Schritten und im Austausch mit den Versicherern.', target: { page: 'cancellation-claims' } },
        { title: 'Willkommen in der Schweiz', text: 'Die obligatorischen Versicherungen bei Ihrer Ankunft verstehen.', target: { page: 'welcome-switzerland' } },
        { title: 'LPP Finder', text: 'Unterstützung bei der Suche nach Ihren Freizügigkeitsguthaben.', target: { page: 'pension-assets-finder' } },
      ],
    },
    mandate: {
      eyebrow: 'COLOS · Verwaltungsmandat',
      title: 'Vertrauen Sie uns Ihre Versicherungen an.',
      text: 'Eine Ansprechperson, die Ihre Verträge analysiert, Ihre Deckungen verhandelt und Sie im Schadenfall berät. COLOS stellt Ihnen für die Ausführung des Mandats keine Kosten in Rechnung und erhält die üblichen Kommissionen der Versicherer.',
      cta: 'Verwaltungsmandat anfragen',
      steps: ['Fordern Sie das Mandat und die regulatorischen Informationen an.', 'Füllen Sie das Mandat aus und unterzeichnen Sie es.', 'Senden Sie Ihr Dossier zur Prüfung an COLOS.'],
    },
    trust: {
      eyebrow: 'Warum COLOS?',
      title: 'Ihre Versicherungen. Unsere Expertise. Ihre Ruhe.',
      text: 'Begleitung für Privatpersonen, Familien und Unternehmen – nach ihren Bedürfnissen und Projekten.',
      points: ['Mehrere Versicherer, eine Ansprechperson.', 'Sie entscheiden frei.', 'Kostenlose und unverbindliche Offerten und Vergleiche.'],
    },
    contact: {
      eyebrow: 'Sprechen wir über Ihre Versicherungen',
      title: 'Fordern Sie Ihre kostenlose Offerte und Ihren Vergleich an.',
      text: 'Kostenlos und unverbindlich. Prämien, Zinsen und allfällige Vertragskosten gehen zu Ihren Lasten.',
      places: 'Renens · Evionnaz',
      name: 'Vor- und Nachname',
      email: 'E-Mail',
      phone: 'Telefon',
      postcode: 'PLZ',
      product: 'Produkt oder Finanzierung',
      choose: 'Wählen Sie Ihr Produkt',
      consent: 'Ich bin einverstanden, zu meiner Anfrage kontaktiert zu werden.',
      submit: 'Kostenlose Offerte erhalten',
      optional: 'optional',
      validation: ['Bitte füllen Sie dieses Feld aus.', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', 'Bitte geben Sie eine vierstellige Schweizer PLZ ein.'],
    },
  },
  en: {
    hero: {
      eyebrow: 'Your independent Swiss insurance broker',
      title: 'We negotiate.',
      highlight: 'You benefit.',
      text: 'Understand your cover, compare offers and choose the protection that fits your life and your budget.',
      compare: 'Compare my insurance',
      offer: 'Get a free quote',
      signature: 'Your insurance. Our expertise. Your peace of mind.',
      signatureNote: 'Free, no-obligation quotes and comparisons.',
    },
    quickLabel: 'COLOS commitments',
    quick: [
      { title: 'Several insurers', note: 'One point of contact' },
      { title: 'Free quotes and comparisons', note: 'No obligation' },
      { title: 'You stay free to choose', note: 'Personal support' },
    ],
    products: {
      eyebrow: 'Our insurance',
      title: 'Protect what matters to you.',
      text: 'From your health to your assets, COLOS helps you choose your insurance at every stage of life.',
      all: 'All our services',
      discover: 'Learn more',
      quote: 'Request a quote',
      items: [
        { title: 'Health insurance (KVG/LAMal)', text: 'Your health is priceless. Compare premiums: the statutory benefits are identical, but premiums, deductibles and models differ.', page: 'health', product: 'lamal' },
        { title: 'Supplementary insurance', text: 'Extend your cover: glasses, prevention, medicines not covered, transport, treatment abroad and other benefits depending on the policy.', page: 'supplementary-outpatient', product: 'lca' },
        { title: 'Car insurance', text: 'Liability cover pays for damage you cause to third parties. Partial comprehensive cover notably includes theft and certain natural hazards; fully comprehensive cover usually adds collision damage to your own vehicle.', page: 'car', product: 'car' },
        { title: 'Household contents insurance', text: 'Protect your furniture, clothes and devices against theft, water damage and other insured risks.', page: 'household', product: 'household' },
        { title: 'Personal liability insurance', text: 'Covers damage for which you are legally liable to others.', page: 'liability', product: 'liability' },
        { title: 'Pillar 3a', text: 'Tied retirement savings with tax advantages, subject to conditions.', page: 'pillar-3a', product: 'p3a' },
      ],
    },
    compare: {
      eyebrow: 'COLOS comparisons',
      title: 'Compare better. Choose better.',
      text: 'Compare 2027 basic health insurance (KVG/LAMal) premiums by place of residence, age, deductible, model and accident cover. For supplementary cover and all other insurance, request a free, no-obligation comparison of the offers available to COLOS.',
      calculator: 'Compare my health premiums',
      request: 'Request a free comparison',
      note: 'Benefits, rates and conditions depend on the offers available.',
    },
    family: {
      eyebrow: 'Health and family',
      title: 'By your side from the very first days.',
      text: 'Prepare for your child’s arrival and support their plans over the years.',
      baby: {
        eyebrow: 'COLOS Baby · Prenatal insurance',
        title: 'Arrange your baby’s cover before birth.',
        amount: 'CHF 200',
        text: 'A CHF 200 gift voucher once the supplementary outpatient and hospital covers are in force (basic insurance alone excluded). Handed over two weeks after birth, subject to the programme conditions.',
        quote: 'Request a quote',
        more: 'Learn more',
      },
      junior: {
        eyebrow: 'COLOS Junior',
        title: 'Growing up well protected.',
        text: 'Protection and savings tailored to your child’s needs.',
        link: 'Request a COLOS Junior quote',
      },
      friends: {
        eyebrow: 'COLOS Friends · Health insurance',
        title: 'Recommend someone close to you.',
        text: 'Recommend COLOS to someone close to you and receive CHF 100 if your recommendation leads to an eligible supplementary (VVG/LCA) insurance contract being signed, subject to the programme conditions. Basic insurance (KVG/LAMal) alone does not qualify for a reward.',
        link: 'Recommend someone',
      },
    },
    business: {
      eyebrow: 'Businesses and self-employed',
      title: 'Your business deserves the right protection.',
      text: 'Protect your company, your employees and your activity. COLOS helps you analyse your needs and compare the business cover available.',
      quote: 'Request a quote',
      call: 'Call COLOS',
      items: ['Occupational accident (UVG/LAA)', 'Occupational pension (BVG/LPP)', 'Sickness daily allowance', 'Professional liability', 'Property and business interruption', 'Cyber insurance'],
    },
    services: {
      eyebrow: 'Our brokerage services',
      title: 'Advice that goes beyond signing a policy.',
      text: 'Several insurers, one point of contact. You stay free to choose.',
      all: 'All our services',
      items: [
        { title: 'Insurance review', text: 'Analysis of premiums, cover, deductibles, duplicate cover and gaps.', target: { page: 'insurance-review' } },
        { title: 'Management and mandate', text: 'Follow-up of your policies under the agreed mandate.', target: { anchor: 'mandate' } },
        { title: 'Cancellations and claims', text: 'Support with your formalities and exchanges with insurers.', target: { page: 'cancellation-claims' } },
        { title: 'Welcome to Switzerland', text: 'Understand the compulsory insurance when you arrive.', target: { page: 'welcome-switzerland' } },
        { title: 'LPP Finder', text: 'Help tracing your vested benefits.', target: { page: 'pension-assets-finder' } },
      ],
    },
    mandate: {
      eyebrow: 'COLOS · Management mandate',
      title: 'Entrust us with your insurance.',
      text: 'One point of contact to analyse your policies, negotiate your cover and advise you when a claim arises. COLOS does not charge you for carrying out the mandate and receives the usual commissions from insurers.',
      cta: 'Request the management mandate',
      steps: ['Request the mandate and the regulatory information.', 'Complete and sign the mandate.', 'Send us your file for validation by COLOS.'],
    },
    trust: {
      eyebrow: 'Why COLOS?',
      title: 'Your insurance. Our expertise. Your peace of mind.',
      text: 'Support for individuals, families and businesses, based on their needs and plans.',
      points: ['Several insurers, one point of contact.', 'You stay free to choose.', 'Free, no-obligation quotes and comparisons.'],
    },
    contact: {
      eyebrow: 'Let’s talk about your insurance',
      title: 'Request your free quote and comparison.',
      text: 'Free and without obligation. Premiums, interest and any contract costs remain payable by you.',
      places: 'Renens · Evionnaz',
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      postcode: 'Postcode',
      product: 'Product or financing',
      choose: 'Choose your product',
      consent: 'I agree to be contacted about my request.',
      submit: 'Get my free quote',
      optional: 'optional',
      validation: ['Please complete this field.', 'Please enter a valid email address.', 'Please enter a 4-digit Swiss postcode.'],
    },
  },
  it: {
    hero: {
      eyebrow: 'Il Suo broker assicurativo indipendente in Svizzera',
      title: 'Noi negoziamo.',
      highlight: 'Lei ci guadagna.',
      text: 'Capisca le Sue coperture, confronti le offerte e scelga la protezione adatta alla Sua vita e al Suo budget.',
      compare: 'Confrontare le mie assicurazioni',
      offer: 'Ottenere un’offerta gratuita',
      signature: 'Le Sue assicurazioni. La nostra competenza. La Sua tranquillità.',
      signatureNote: 'Offerte e confronti gratuiti, senza impegno.',
    },
    quickLabel: 'Gli impegni di COLOS',
    quick: [
      { title: 'Diversi assicuratori', note: 'Un solo interlocutore' },
      { title: 'Offerte e confronti gratuiti', note: 'Senza impegno' },
      { title: 'Lei resta libero di scegliere', note: 'Un accompagnamento personalizzato' },
    ],
    products: {
      eyebrow: 'Le nostre assicurazioni',
      title: 'Protegga ciò che conta per Lei.',
      text: 'Dalla Sua salute al Suo patrimonio, COLOS La accompagna nella scelta delle Sue assicurazioni, in ogni fase della vita.',
      all: 'Tutti i nostri servizi',
      discover: 'Scoprire',
      quote: 'Richiedere un’offerta',
      items: [
        { title: 'Assicurazione malattia (LAMal)', text: 'La Sua salute non ha prezzo. Confronti i premi: le prestazioni legali sono identiche, ma premi, franchigie e modelli differiscono.', page: 'health', product: 'lamal' },
        { title: 'Assicurazioni complementari', text: 'Ampli la Sua protezione: occhiali, prevenzione, medicamenti non rimborsati, trasporti, cure all’estero e altre prestazioni secondo il contratto.', page: 'supplementary-outpatient', product: 'lca' },
        { title: 'Assicurazione auto', text: 'La RC protegge dai danni causati a terzi. La casco parziale copre in particolare il furto e alcuni danni naturali; la casco totale aggiunge generalmente le collisioni che danneggiano il Suo veicolo.', page: 'car', product: 'car' },
        { title: 'Assicurazione economia domestica', text: 'Protegga mobili, vestiti e apparecchi da furto, danni causati dall’acqua e dagli altri rischi assicurati.', page: 'household', product: 'household' },
        { title: 'Responsabilità civile privata', text: 'Copre i danni di cui Lei è legalmente responsabile nei confronti di terzi.', page: 'liability', product: 'liability' },
        { title: 'Pilastro 3a', text: 'Risparmio vincolato per la pensione con vantaggi fiscali a determinate condizioni.', page: 'pillar-3a', product: 'p3a' },
      ],
    },
    compare: {
      eyebrow: 'Confronti COLOS',
      title: 'Confrontare meglio. Scegliere meglio.',
      text: 'Confronti i premi LAMal 2027 in base a domicilio, età, franchigia, modello e copertura infortuni. Per le complementari e tutte le altre assicurazioni, richieda un confronto gratuito e senza impegno delle offerte accessibili a COLOS.',
      calculator: 'Confrontare i miei premi LAMal',
      request: 'Richiedere un confronto gratuito',
      note: 'Prestazioni, tariffe e condizioni dipendono dalle offerte disponibili.',
    },
    family: {
      eyebrow: 'Salute e famiglia',
      title: 'Al Suo fianco, fin dai primi giorni.',
      text: 'Prepari l’arrivo di Suo figlio e lo accompagni nei suoi progetti nel corso degli anni.',
      baby: {
        eyebrow: 'COLOS Baby · Assicurazione prenatale',
        title: 'Prepari le coperture del Suo bebè prima della nascita.',
        amount: 'CHF 200',
        text: 'CHF 200 in buono regalo quando le complementari ambulatoriale e ospedaliera sono in vigore (esclusa la sola LAMal). Consegnato due settimane dopo la nascita, secondo le condizioni del programma.',
        quote: 'Richiedere un’offerta',
        more: 'Per saperne di più',
      },
      junior: {
        eyebrow: 'COLOS Junior',
        title: 'Crescere ben protetti.',
        text: 'Una protezione e un risparmio adatti alle esigenze di Suo figlio.',
        link: 'Richiedere un’offerta COLOS Junior',
      },
      friends: {
        eyebrow: 'COLOS Friends · Assicurazione malattia',
        title: 'Raccomandi una persona cara.',
        text: 'Raccomandi COLOS a una persona cara e riceva CHF 100 se la Sua raccomandazione porta alla firma di un contratto di assicurazione complementare LCA idoneo, secondo le condizioni del programma. La sola LAMal non dà diritto ad alcuna ricompensa.',
        link: 'Raccomandare una persona cara',
      },
    },
    business: {
      eyebrow: 'Aziende e indipendenti',
      title: 'La Sua attività merita una protezione adeguata.',
      text: 'Protegga la Sua azienda, i Suoi collaboratori e la Sua attività. COLOS La accompagna nell’analisi delle Sue esigenze e nel confronto delle coperture professionali accessibili.',
      quote: 'Richiedere un’offerta',
      call: 'Chiamare COLOS',
      items: ['Infortuni professionali (LAINF)', 'Previdenza professionale (LPP)', 'Indennità giornaliera di malattia', 'Responsabilità civile professionale', 'Assicurazione cose e interruzione d’esercizio', 'Assicurazione cyber'],
    },
    services: {
      eyebrow: 'I nostri servizi di intermediazione',
      title: 'Una consulenza che va oltre la stipulazione.',
      text: 'Diversi assicuratori, un interlocutore. Lei resta libero di scegliere.',
      all: 'Tutti i nostri servizi',
      items: [
        { title: 'Check-up assicurativo', text: 'Analisi di premi, garanzie, franchigie, doppioni e lacune.', target: { page: 'insurance-review' } },
        { title: 'Gestione e mandato', text: 'Seguito dei Suoi contratti secondo il mandato convenuto.', target: { anchor: 'mandate' } },
        { title: 'Disdette e sinistri', text: 'Accompagnamento nelle Sue pratiche e nei contatti con gli assicuratori.', target: { page: 'cancellation-claims' } },
        { title: 'Benvenuti in Svizzera', text: 'Capire le assicurazioni obbligatorie al Suo arrivo.', target: { page: 'welcome-switzerland' } },
        { title: 'LPP Finder', text: 'Accompagnamento nella ricerca dei Suoi averi di libero passaggio.', target: { page: 'pension-assets-finder' } },
      ],
    },
    mandate: {
      eyebrow: 'COLOS · Mandato di gestione',
      title: 'Ci affidi le Sue assicurazioni.',
      text: 'Un solo interlocutore per analizzare i Suoi contratti, negoziare le Sue coperture e consigliarLa in caso di sinistro. COLOS non Le fattura spese per l’esecuzione del mandato e percepisce le consuete commissioni degli assicuratori.',
      cta: 'Richiedere il mandato di gestione',
      steps: ['Richieda il mandato e le informazioni regolamentari.', 'Completi e firmi il mandato.', 'Trasmetta il Suo dossier per la convalida da parte di COLOS.'],
    },
    trust: {
      eyebrow: 'Perché COLOS?',
      title: 'Le Sue assicurazioni. La nostra competenza. La Sua tranquillità.',
      text: 'Un accompagnamento per privati, famiglie e aziende, in funzione delle loro esigenze e dei loro progetti.',
      points: ['Diversi assicuratori, un interlocutore.', 'Lei resta libero di scegliere.', 'Offerte e confronti gratuiti, senza impegno.'],
    },
    contact: {
      eyebrow: 'Parliamo delle Sue assicurazioni',
      title: 'Richieda la Sua offerta e il Suo confronto gratuiti.',
      text: 'Gratuito e senza impegno. I premi, gli interessi e le eventuali spese dei contratti restano a Suo carico.',
      places: 'Renens · Evionnaz',
      name: 'Nome e cognome',
      email: 'E-mail',
      phone: 'Telefono',
      postcode: 'NPA',
      product: 'Prodotto o finanziamento',
      choose: 'Scelga il Suo prodotto',
      consent: 'Accetto di essere contattato/a in merito alla mia richiesta.',
      submit: 'Ricevere la mia offerta gratuita',
      optional: 'facoltativo',
      validation: ['Compili questo campo.', 'Inserisca un indirizzo e-mail valido.', 'Inserisca un NPA svizzero di 4 cifre.'],
    },
  },
}
