import type { Translation } from './translations'

const serviceLinks = [
  { label: 'Assicurazione malattia', href: '/services/assurance-sante' },
  { label: 'Assicurazione vita', href: '/services/assurance-vie' },
  { label: 'Economia domestica', href: '/services/assurance-habitation' },
  { label: 'Assicurazione auto', href: '/services/assurance-voiture' },
  { label: 'Assicurazione viaggio', href: '/services/assurance-voyage' },
  {
    label: 'Protezione giuridica',
    href: '/services/assurance-protection-juridique',
  },
  { label: 'Assicurazione animali', href: '/services/assurance-animaux' },
]
const legalLinks = [
  { label: 'Protezione dei dati', href: '/privacy' },
  { label: 'Note legali', href: '/impressum' },
]
const coverage = [
  ['basic-health', 'Assicurazione di base', 'LAMal', 0],
  ['supplementary-health', 'Assicurazione complementare', 'LCA', 0],
  ['life', 'Vita e previdenza', 'Protezione finanziaria', 1],
  ['home', 'Economia domestica', 'Mobilia', 2],
  ['car', 'Assicurazione auto', 'RC e casco', 3],
  ['travel', 'Assicurazione viaggio', 'Annullamento e assistenza', 4],
] as const

export const italian = {
  navigation: {
    home: 'Home',
    about: 'Chi siamo',
    services: 'Assicurazioni',
    blog: 'Articoli',
    contact: 'Contatti',
    signup: 'Iscriversi',
    calculator: 'Calcolatore',
    startComparison: 'Confronta i premi',
    language: 'Lingua del sito',
    openMenu: 'Apri menu',
    closeMenu: 'Chiudi menu',
  },
  hero: {
    broker: 'Broker assicurativo · Svizzera',
    titlePrefix: 'Le sue assicurazioni,',
    titleHighlight: 'spiegate con chiarezza.',
    titleSuffix: '',
    description:
      'Un trasloco, un’auto nuova o un cambiamento in famiglia possono modificare il suo fabbisogno assicurativo. COLOS SA la aiuta a leggere le polizze e a confrontare le coperture disponibili.',
    primaryCta: 'Come funziona',
    secondaryCta: 'Richieda una consulenza',
    startComparision: 'Confronta i premi',
    stats: [{ value: 'COLOS SA', label: 'Società con sede in Svizzera' }],
    scrollIndicator: 'Scorri',
  },
  howItWorks: {
    eyebrow: 'La consulenza',
    title: 'Dalla prima domanda al confronto delle polizze',
    description: 'Indichi il tema che desidera approfondire.',
    detail:
      'Il consulente le spiega quali documenti servono e quali condizioni vale la pena confrontare.',
    cta: 'Contatti COLOS',
    imageAlt: 'Paesaggio alpino svizzero',
    photoTitle: 'Una consulenza personale',
    photoDescription:
      'Le esigenze della sua economia domestica orientano il confronto.',
    steps: [
      {
        number: '01',
        title: 'Ci scriva',
        description: 'Scelga il ramo assicurativo e lasci un recapito.',
      },
      {
        number: '02',
        title: 'Definisca le priorità',
        description:
          'Esamini con il consulente la situazione attuale, il budget e le coperture già presenti.',
      },
      {
        number: '03',
        title: 'Confronti le condizioni',
        description:
          'Verifichi insieme al consulente prestazioni, franchigie, esclusioni e durata.',
      },
      {
        number: '04',
        title: 'Decida con calma',
        description:
          'Prima della firma riceva e legga la documentazione contrattuale.',
      },
    ],
  },
  insurerLogos: {
    tagline: 'Assicuratori sul mercato svizzero',
    eyebrow: 'Ambiti di consulenza',
    title: 'Quale copertura sta cercando?',
    description:
      'Scelga un tema per approfondire le prestazioni da confrontare.',
    linkLabel: 'Esamini la copertura',
    cta: 'Richieda un contatto',
    coverageTypes: coverage.map(([id, label, sub, i]) => ({
      id,
      label,
      sub,
      href: serviceLinks[i].href,
    })),
  },
  whyColos: {
    eyebrow: 'COLOS SA',
    title: 'Un confronto che parte dalle sue esigenze',
    description:
      'Il premio è uno degli elementi da valutare insieme a prestazioni ed esclusioni.',
    cta: 'Parliamone',
    values: [
      {
        number: '01',
        title: 'Le polizze attuali',
        body: 'Partiamo dalle coperture già presenti per individuare eventuali sovrapposizioni.',
      },
      {
        number: '02',
        title: 'Le condizioni scritte',
        body: 'Esaminiamo massimali e partecipazioni ai costi con esempi legati alla sua situazione.',
      },
    ],
    metrics: [],
  },
  trustSection: {
    eyebrow: 'Trasparenza',
    title: 'I riferimenti di COLOS SA',
    description:
      'Può verificare i dati della società e contattarci prima di affidare i suoi documenti.',
    cards: [
      {
        title: 'Dati societari',
        description: 'Consulti la sede e il numero di identificazione.',
        label: 'Note legali',
        href: '/impressum',
      },
      {
        title: 'Dati personali',
        description: 'Legga come trattiamo la sua richiesta.',
        label: 'Protezione dei dati',
        href: '/privacy',
      },
    ],
  },
  faqSection: {
    eyebrow: 'Domande frequenti',
    title: 'Prima di chiedere una consulenza',
    description: 'Le informazioni per preparare il primo colloquio.',
    footerText: 'Ha una domanda sulla sua polizza?',
    footerCta: 'Scriva a COLOS',
    items: [
      {
        question: 'Cosa devo preparare?',
        answer:
          'Indichi quale assicurazione vuole rivedere e come possiamo contattarla. Tenga a disposizione la polizza. Eviti di inserire dati sanitari nel messaggio.',
      },
      {
        question: 'L’invio del modulo mi impegna a stipulare un contratto?',
        answer:
          'Il modulo trasmette una richiesta di contatto. Un’offerta e la sua eventuale accettazione sono passaggi successivi.',
      },
      {
        question: 'Posso confrontare più coperture?',
        answer:
          'Sì. Descriva i contratti che desidera esaminare. Nel colloquio potrà stabilire quali temi affrontare per primi.',
      },
    ],
  },
  services: {
    headerLabel: 'Servizi',
    title: 'Le nostre assicurazioni',
    subtitle: 'Coperture in Svizzera',
    description: 'Esamini i rami assicurativi e i criteri da valutare.',
    readMore: 'Approfondisca',
    contactCardTitle: 'Consulenza',
    contactButton: 'Contatti COLOS',
    items: [
      {
        id: 'juridique',
        title: 'Protezione giuridica',
        description: 'Assistenza in caso di controversie',
        href: serviceLinks[5].href,
      },
      {
        id: 'animaux',
        title: 'Assicurazione animali',
        description: 'Spese veterinarie',
        href: serviceLinks[6].href,
      },
    ],
  },
  servicesPage: {
    heroTitlePrefix: 'Le nostre',
    heroTitleHighlight: 'assicurazioni',
    heroTitleSuffix: '',
    heroSubtitle: 'Confronti la copertura di cui ha bisogno in Svizzera.',
  },
  footerSection: {
    heading: 'Parli con un consulente assicurativo',
    description:
      'Ci descriva la sua situazione. COLOS SA può contattarla per approfondire le sue esigenze.',
    phoneLabel: 'Telefono',
    emailLabel: 'E-mail',
    officeLabel: 'Sedi',
    officeValue: 'Sede · Evionnaz',
    officeSalesValue: 'Ufficio vendite · Rue de Lausanne 75, 1020 Renens',
    formLabel: 'Richiesta di contatto',
    formDescription: 'Scelga il tema e indichi come possiamo raggiungerla.',
    insuranceLabel: 'Ramo assicurativo',
    insurancePlaceholder: 'Scelga una copertura',
    otherInsurance: 'Altro',
    formNote: 'Utilizziamo i suoi recapiti per gestire la richiesta.',
    errorMessage: 'Invio non riuscito. Riprovi o ci chiami.',
    sendingLabel: 'Invio in corso…',
    finmaLinkLabel: 'Registro FINMA',
    finmaLink: 'https://www.finma.ch/it/',
    fullNameLabel: 'Nome e cognome',
    fullNamePlaceholder: 'Nome e cognome',
    phoneFieldLabel: 'Numero di telefono',
    phoneFieldPlaceholder: '+41',
    emailFieldLabel: 'Indirizzo e-mail',
    emailFieldPlaceholder: 'nome@esempio.ch',
    messageLabel: 'Messaggio',
    messagePlaceholder: 'Cosa desidera approfondire?',
    submitButton: 'Invii la richiesta',
    sentTitle: 'Richiesta ricevuta',
    sentDescription: 'Grazie. Il suo messaggio è stato trasmesso a COLOS SA.',
    linkCategories: {
      services: 'Assicurazioni',
      company: 'Società',
      legal: 'Informazioni legali',
    },
    serviceLinks,
    companyLinks: [{ label: 'Contatti', href: '/contact' }],
    legalLinks,
    brandDescription: 'Consulenza e intermediazione assicurativa in Svizzera.',
    copyright: '© COLOS SA',
    finmaLabel: 'Registro degli intermediari',
    finma: 'F01459929',
    referralSource: 'Come ci ha conosciuto?',
    referralOptions: {
      select: 'Selezioni una voce',
      facebook: 'Facebook',
      instagram: 'Instagram',
      website: 'Sito web',
      friend: 'Conoscenti',
      company: 'Azienda',
      other: 'Altro',
    },
  },
  privacyPage: {
    backLabel: '← Home',
    title: 'Protezione dei dati',
    lastUpdated: 'Novembre 2026',
    sections: [
      {
        heading: 'Titolare del trattamento',
        body: [
          'COLOS SA, 1902 Evionnaz, Svizzera. Per domande sui dati personali può scrivere a info@colos.ch.',
        ],
      },
      {
        heading: 'Dati raccolti e utilizzo',
        body: [
          'Trattiamo i recapiti, il ramo assicurativo e il messaggio per gestire la sua richiesta. Per un confronto dei premi utilizziamo anche i dati sul luogo di residenza e sulla copertura indicati nel calcolatore. Registriamo la pagina di provenienza e gli eventuali parametri della campagna per attribuire la richiesta.',
        ],
      },
      {
        heading: 'Destinatari e conservazione',
        body: [
          'I fornitori tecnici di hosting e di posta elettronica possono ricevere i dati necessari a fornire i rispettivi servizi. La politica di COLOS prevede una conservazione fino a tre anni dall’ultimo contatto, fatti salvi gli obblighi legali.',
        ],
      },
      {
        heading: 'I suoi diritti',
        body: [
          'Può chiedere informazioni sui dati trattati, la rettifica o la cancellazione nei limiti della legislazione applicabile. Invii la richiesta a info@colos.ch.',
        ],
      },
    ],
  },
  impressumPage: {
    backLabel: '← Home',
    title: 'Note legali',
    subtitle: 'Informazioni sulla società',
    siteOwnerHeading: 'Responsabile del sito',
    hqLabel: 'Sede sociale · 1902 Evionnaz',
    salesOfficeLabel: 'Ufficio vendite · Rue de Lausanne 75, 1020 Renens',
    countryLabel: 'Svizzera',
    contactHeading: 'Contatti',
    phoneLabel: 'Telefono',
    emailLabel: 'E-mail',
    legalIdHeading: 'Identificazione',
    legalFormLabel: 'Forma giuridica',
    legalForm: 'Società anonima',
    uidLabel: 'Numero IDI',
    finmaRegistryLabel: 'Registro FINMA',
    supervisoryHeading: 'Autorità di vigilanza',
    supervisoryBody:
      'COLOS SA indica il numero F01459929 per l’iscrizione al registro degli intermediari assicurativi.',
    supervisoryAddress: 'FINMA, Laupenstrasse 27, 3003 Berna',
    liabilityHeading: 'Responsabilità',
    liabilityBody:
      'Le informazioni pubblicate hanno carattere informativo. Fanno fede le condizioni contrattuali applicabili.',
    ipHeading: 'Proprietà intellettuale',
    ipBody:
      'La riproduzione dei contenuti richiede l’autorizzazione del titolare dei diritti.',
    lawHeading: 'Diritto applicabile',
    lawBody: 'Il sito è soggetto al diritto svizzero.',
  },
} satisfies Partial<Translation>
