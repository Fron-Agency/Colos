export const languages = ['fr', 'en', 'de'] as const
export type Language = typeof languages[number]

export type Translation = {
  navigation: {
    home: string
    about: string
    services: string
    blog: string
    contact: string
    signup: string
    calculator: string
    startComparison: string
  }
  hero: {
    broker: string
    badge: string
    titlePrefix: string
    titleHighlight: string
    titleSuffix: string
    subtitle: string
    description: string
    primaryCta: string
    secondaryCta: string
    stats: Array<{ value: string; label: string }>
    startComparision: string
    scrollIndicator: string
  }
  about: {
    eyebrow: string
    titlePrefix: string
    titleHighlight: string
    paragraphs: string[]
    highlights: string[]
    cta: string
    imageAlt: string
  }
  services: {
    headerLabel: string
    title: string
    subtitle: string
    description: string
    readMore: string
    contactCardTitle: string
    contactButton: string
    items: Array<{ id: string; title: string; description: string; href: string }>
  }
  whyUs: {
    headingPrefix: string
    headingHighlight: string
    description: string
    reasons: Array<{ number: string; title: string; description: string }>
    testimonialsHeading: string
    testimonialsDescription: string
    metrics: Array<{ label: string; value: string }>
    testimonials: Array<{ name: string; role: string; quote: string; rating: number; initials: string }>
  }
  blog: {
    headerLabel: string
    headingPrefix: string
    headingHighlight: string
    headingSuffix: string
    subtitle: string
    heroTitlePrefix: string
    heroTitleHighlight: string
    heroTitleSuffix: string
    heroSubtitle: string
    posts: Array<{ id: number; title: string; excerpt: string; image: string; date: string; category: string; readTime: string; href: string }>
    viewAll: string
    readArticle: string
    readTimeSuffix: string
  }
  contact: {
    subtitle: string
  }
  footer: {
    serviceLinks: Array<{ label: string; href: string }>
    newsletterHeading: string
    newsletterDescription: string
    newsletterSuccess: string
    firstNamePlaceholder: string
    lastNamePlaceholder: string
    emailPlaceholder: string
    phonePlaceholder: string
    subscribeButton: string
    copyright: string
    legalLinks: Array<{ label: string; href: string }>
    address: string
    phone: string
    email: string
    fullName: string
    referralSource: string
    referralOptions: {
      select: string
      facebook: string
      instagram: string
      website: string
      friend: string
      company: string
      other: string
    }
    subject: string
    message: string
    emailInputLabel: string
    phoneInputLabel: string
    send: string
    addressInfo: string
  },
  calculator: {
    heading: string
    subtitle: string
    details: string
    location: string
    enterPostcode: string
    yob: string
    enterYob: string
    franchise: string
    currentInsurer: string
    selectInsurer: string
    telephone: string
    enterTelephone: string
    email: string
    enterEmail: string
    insuranceComparison: string
    detail1: string
    detail2: string
    calculate: string
    monthlyRebate: string
    yearly: string
    yearlyRebate: string
    perMonth: string
  }
  applicationModal: {
    selectPlanHint: string
    completeDetails: string
    detailsSubtitle: string
    firstName: string
    firstNamePlaceholder: string
    surname: string
    surnamePlaceholder: string
    dob: string
    persons: string
    personsSelect: string
    personsOption1: string
    personsOption2: string
    personsOption3: string
    personsOption4: string
    personsOption5: string
    phone: string
    cancel: string
    confirmApply: string
    applicationSentTitle: string
    applicationSentDescription: string
    done: string
    perMonth: string
  }
  howItWorks: {
    eyebrow: string
    title: string
    description: string
    cta: string
    imageAlt: string
    satisfactionLabel: string
    steps: Array<{ number: string; title: string; description: string }>
  }
  insurerLogos: {
    tagline: string
    coverageTypes: Array<{ label: string; sub: string }>
  }
  whyColos: {
    eyebrow: string
    title: string
    description: string
    values: Array<{ number: string; title: string; body: string }>
    metrics: Array<{ value: string; label: string }>
  }
  testimonialsSection: {
    eyebrow: string
    title: string
    ratingSuffix: string
    starsLabel: string
    items: Array<{ name: string; location: string; since: string; initials: string; rating: number; text: string }>
  }
  faqSection: {
    eyebrow: string
    title: string
    footerText: string
    footerCta: string
    items: Array<{ question: string; answer: string }>
  }
  footerSection: {
    heading: string
    description: string
    phoneLabel: string
    emailLabel: string
    officeLabel: string
    officeValue: string
    officeSalesValue: string
    formLabel: string
    fullNameLabel: string
    fullNamePlaceholder: string
    phoneFieldLabel: string
    phoneFieldPlaceholder: string
    emailFieldLabel: string
    emailFieldPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submitButton: string
    responseGuarantee: string
    sentTitle: string
    sentDescription: string
    linkCategories: { services: string; company: string; legal: string }
    serviceLinks: Array<{ label: string; href: string }>
    companyLinks: Array<{ label: string; href: string }>
    legalLinks: Array<{ label: string; href: string }>
    brandDescription: string
    copyright: string
    finmaLabel: string
    finma: string
    referralSource: string
    referralOptions: {
      select: string
      facebook: string
      instagram: string
      website: string
      friend: string
      company: string
      other: string
    }
  }
  privacyPage: {
    backLabel: string
    title: string
    lastUpdated: string
    sections: Array<{ heading: string; body: string[] }>
  }
  impressumPage: {
    backLabel: string
    title: string
    subtitle: string
    siteOwnerHeading: string
    hqLabel: string
    salesOfficeLabel: string
    countryLabel: string
    contactHeading: string
    phoneLabel: string
    emailLabel: string
    legalIdHeading: string
    legalFormLabel: string
    legalForm: string
    uidLabel: string
    finmaRegistryLabel: string
    supervisoryHeading: string
    supervisoryBody: string
    supervisoryAddress: string
    liabilityHeading: string
    liabilityBody: string
    ipHeading: string
    ipBody: string
    lawHeading: string
    lawBody: string
  }
  servicesPage: {
    heroTitlePrefix: string
    heroTitleHighlight: string
    heroTitleSuffix: string
    heroSubtitle: string
  }
  savingsCalculator: {
    eyebrow: string
    headingPrefix: string
    headingHighlight: string
    subtitle: string
    ageLabel: string
    deductibleLabel: string
    comparisonLabel: string
    bestOffer: string
    marketAvg: string
    mostExpensive: string
    yearlySavings: string
    vsMarketAverage: string
    bestMonthly: string
    bestYearly: string
    claimSavings: string
    disclaimer: string
  }
}

const translations: Record<Language, Translation> = {
  fr: {
    navigation: {
      home: 'HOME',
      about: 'À PROPOS DE NOUS',
      services: 'PRESTATIONS DE SERVICE',
      blog: 'BLOG',
      contact: 'CONTACT',
      signup: 'Inscrivez-vous maintenant',
      calculator: 'CALCULATEUR',
      startComparison: 'Commencer la comparaison'
    },
    hero: {
      broker: 'Courtier en assurances — Suisse',
      badge: 'Assurance en Suisse',
      titlePrefix: "L'assurance,",
      titleHighlight: 'expliquée',
      titleSuffix: 'humainement.',
      subtitle: "Des solutions d'assurance suisses personnalisées pour vous protéger au quotidien.",
      description:
        "Nous nous engageons à l'excellence, vous offrant un bouclier solide contre les incertitudes de la vie. En tant que partenaire de confiance, nous vous fournissons l'assurance et le soutien nécessaires pour naviguer en toute confiance tout au long du parcours de la vie.",
      primaryCta: 'En savoir plus',
      secondaryCta: 'Nous contacter',
      stats: [
        { value: '10k+', label: 'Clients satisfaits' },
        { value: '7', label: 'Types de couverture' },
        { value: '15+', label: "Années d'expérience" },
      ],
      startComparision: "Commencer la comparaison",
      scrollIndicator: "Défiler"
    },
    calculator: {
      heading: "Calculateur d’assurance simplifié",
      subtitle: 'Comparez facilement les offres et trouvez une couverture adaptée à votre situation.',
      details: "Détails",
      location: "Localisation",
      enterPostcode: "Entrez le code postal",
      yob: "Année de naissance",
      enterYob: "Entrez l'année de naissance",
      franchise: "Franchise",
      currentInsurer: "Assureur actuel",
      selectInsurer: "Sélectionnez un assureur",
      telephone: "Téléphone",
      enterTelephone: "Entrez le numéro de téléphone",
      email: "E-mail",
      enterEmail: "Entrez l'adresse e-mail",
      insuranceComparison: "Comparaison des assurances",
      detail1: "Veuillez saisir votre numéro de téléphone et cliquer sur",
      detail2: "\"Calculer les primes\" pour afficher les résultats.",
      calculate: "CALCULER",
      monthlyRebate: "Rabais mensuel",
      yearly: "Annuel",
      yearlyRebate: "Rabais annuel",
      perMonth: "par mois"
    },
    applicationModal: {
      selectPlanHint: "Sélectionner",
      completeDetails: "Complétez vos informations",
      detailsSubtitle: "Nous avons besoin de quelques informations supplémentaires pour finaliser votre demande.",
      firstName: "Prénom",
      firstNamePlaceholder: "ex. Ana",
      surname: "Nom de famille",
      surnamePlaceholder: "ex. Berisha",
      dob: "Date de naissance",
      persons: "Personnes dans le foyer",
      personsSelect: "Sélectionnez...",
      personsOption1: "1 — Juste moi",
      personsOption2: "2 — Moi + partenaire",
      personsOption3: "3 — Famille de 3",
      personsOption4: "4 — Famille de 4",
      personsOption5: "5+ — Foyer plus grand",
      phone: "Numéro de téléphone",
      cancel: "Annuler",
      confirmApply: "Confirmer et postuler →",
      applicationSentTitle: "Demande envoyée !",
      applicationSentDescription: "Nous vous contacterons prochainement.",
      done: "Terminé",
      perMonth: "/mois"
    },
    howItWorks: {
      eyebrow: 'Notre approche',
      title: "L'assurance, c'est une conversation, pas un formulaire",
      description:
        'Contrairement aux plateformes en ligne, COLOS mise sur le contact humain. Chaque situation est unique — votre conseiller prend le temps de vous écouter avant de vous conseiller.',
      cta: 'Rencontrer un conseiller',
      imageAlt: 'Entretien avec un conseiller COLOS dans un bureau moderne',
      satisfactionLabel: 'Satisfaction client',
      steps: [
        {
          number: '01',
          title: 'Prise de rendez-vous',
          description:
            'Contactez-nous par téléphone, email ou via le formulaire. Nous vous proposons un créneau en moins de 24 heures.',
        },
        {
          number: '02',
          title: 'Entretien personnalisé',
          description:
            'Un conseiller certifié vous rencontre — en personne ou en visio — pour comprendre votre situation, vos besoins et votre budget.',
        },
        {
          number: '03',
          title: 'Analyse & recommandations',
          description:
            'Nous analysons toutes les offres du marché et vous présentons une sélection claire et honnête, sans jargon ni pression.',
        },
        {
          number: '04',
          title: 'Accompagnement complet',
          description:
            "Nous gérons les démarches administratives — résiliation, adhésion, suivi — jusqu'à ce que votre nouvelle couverture soit active.",
        },
      ],
    },
    insurerLogos: {
      tagline: 'Nous collaborons avec les principales compagnies d’assurance:',
      coverageTypes: [
        { label: 'Assurance maladie de base', sub: 'LAMal / KVG' },
        { label: 'Assurance complémentaire', sub: 'LCA / VVG' },
        { label: 'Assurance vie', sub: '2e & 3e pilier' },
        { label: 'Assurance habitation', sub: 'RC & ménage' },
        { label: 'Assurance voiture', sub: 'RC & casco' },
        { label: 'Assurance voyage', sub: 'Assistance' },
      ],
    },
    whyColos: {
      eyebrow: 'Pourquoi COLOS',
      title: 'Ce qui nous distingue des autres',
      description:
        "Dans un marché saturé de comparateurs automatisés, nous avons fait le choix inverse : revenir à l'essentiel.",
      values: [
        {
          number: '01',
          title: 'Indépendance totale',
          body: 'Nous ne sommes liés à aucun assureur. Nos recommandations sont fondées uniquement sur votre intérêt — jamais sur une commission préférentielle.',
        },
        {
          number: '02',
          title: 'Conseil humain, pas algorithmique',
          body: "Un conseiller certifié analyse votre dossier. Aucun chatbot ne remplacera la nuance d'un vrai dialogue.",
        },
        {
          number: '03',
          title: 'Transparence absolue',
          body: 'Nos honoraires sont réglementés par la FINMA. Vous savez exactement comment nous sommes rémunérés, avant de signer quoi que ce soit.',
        },
        {
          number: '04',
          title: 'Suivi sur le long terme',
          body: 'Votre conseiller vous contacte chaque année avant la période de résiliation. Nous ne disparaissons pas après la signature.',
        },
      ],
      metrics: [
        { value: '10 000+', label: 'Clients accompagnés' },
        { value: '15 ans', label: "D'expérience en Suisse" },
        { value: 'CHF 820', label: 'Économies moyennes / an' },
        { value: '98 %', label: 'Taux de satisfaction' },
      ],
    },
    testimonialsSection: {
      eyebrow: 'Témoignages',
      title: 'Ce que disent nos clients',
      ratingSuffix: 'sur 5 · 2 400+ avis',
      starsLabel: 'étoiles sur 5',
      items: [
        {
          name: 'Marie-Claire Dubois',
          location: 'Genève',
          since: 'Cliente depuis 2021',
          initials: 'MD',
          rating: 5,
          text: 'Sophie a pris le temps de comprendre notre situation familiale avant de faire quoi que ce soit. Elle nous a économisé CHF 1,080 par an — et surtout, elle nous a expliqué ce que nous signions vraiment.',
        },
        {
          name: 'Thomas Müller',
          location: 'Zürich',
          since: 'Client depuis 2020',
          initials: 'TM',
          rating: 5,
          text: "J'avais essayé un comparateur en ligne, mais je n'y comprenais rien. Marc m'a reçu en 48 heures, tout était clair en une heure. Un service d'un autre niveau.",
        },
        {
          name: 'Fatima Al-Rashid',
          location: 'Lausanne',
          since: 'Cliente depuis 2022',
          initials: 'FA',
          rating: 5,
          text: "Nouvelle en Suisse, le système m'était totalement étranger. Lena a tout expliqué avec une patience remarquable. Aujourd'hui je recommande COLOS à chaque expat que je rencontre.",
        },
        {
          name: 'Jean-François Perret',
          location: 'Fribourg',
          since: 'Client depuis 2019',
          initials: 'JP',
          rating: 5,
          text: "Cinq ans de fidélité et à chaque renouvellement, mon conseiller me contacte avant même que j'y pense. C'est ça, un vrai service de courtage.",
        },
        {
          name: 'Claudia Bernasconi',
          location: 'Lugano',
          since: 'Cliente depuis 2023',
          initials: 'CB',
          rating: 5,
          text: "La consultation s'est faite en visio, ce qui était très pratique. En moins de deux heures, tout était réglé — résiliation de l'ancien, adhésion au nouveau. Impeccable.",
        },
        {
          name: 'Daniel Wyss',
          location: 'Bern',
          since: 'Client depuis 2018',
          initials: 'DW',
          rating: 5,
          text: "Je suis client depuis les débuts. La qualité de conseil n'a jamais baissé. C'est rare dans ce secteur.",
        },
      ],
    },
    faqSection: {
      eyebrow: 'Questions fréquentes',
      title: 'Tout ce que vous voulez savoir',
      footerText: 'Une autre question ? Notre équipe vous répond personnellement.',
      footerCta: 'Contacter un conseiller',
      items: [
        {
          question: 'Les services de COLOS sont-ils payants ?',
          answer:
            'Non, notre conseil est entièrement gratuit pour vous. COLOS est rémunéré par les assureurs sous forme de commissions réglementées par la FINMA — cela ne modifie en rien les primes que vous payez, car elles sont fixées par la loi.',
        },
        {
          question: 'Comment se déroule une consultation ?',
          answer:
            "La première consultation dure environ 60 à 90 minutes. Elle peut se tenir en personne dans l'un de nos bureaux, par visioconférence ou par téléphone. Votre conseiller analyse votre situation actuelle et vous présente des recommandations claires.",
        },
        {
          question: "Quand peut-on changer d'assurance maladie en Suisse ?",
          answer:
            "L'assurance de base (LAMal) peut être résiliée une fois par an, au 30 novembre pour un changement au 1er janvier. En cas d'augmentation de prime notifiée par votre assureur, un droit de résiliation extraordinaire s'applique.",
        },
        {
          question: 'Gérez-vous aussi les assurances complémentaires ?',
          answer:
            "Oui. Nous couvrons l'ensemble des assurances complémentaires (dentaire, ambulatoire, hospitalière semi-privée ou privée, médecines alternatives, etc.), ainsi que les assurances vie, habitation, véhicule et voyage.",
        },
        {
          question: "Puis-je obtenir un conseil si je viens d'arriver en Suisse ?",
          answer:
            "Absolument. Les nouveaux arrivants ont 3 mois pour s'affilier à une caisse maladie. Notre conseillère Lena est spécialement formée pour accompagner les expatriés et les personnes qui découvrent le système suisse.",
        },
        {
          question: 'Dans quelles langues peut-on être conseillé ?',
          answer:
            'Notre équipe conseille en français, allemand, anglais et italien. Nous couvrons l\'ensemble de la Suisse romande, alémanique et du Tessin.',
        },
        {
          question: "Qu'est-ce que COLOS fait que les comparateurs en ligne ne font pas ?",
          answer:
            "Les comparateurs en ligne affichent des chiffres. COLOS vous explique ce que ces chiffres signifient pour votre vie. Un conseiller analyse vos habitudes de santé, votre historique, vos projets familiaux et vous aide à choisir avec discernement — pas seulement en fonction du prix.",
        },
      ],
    },
    footerSection: {
      heading: 'Prenons le temps de nous parler',
      description:
        "Aucun questionnaire en ligne ne remplace une vraie conversation. Réservez votre entretien gratuit — en personne, par téléphone ou en visio.",
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      officeLabel: 'Bureau',
      officeValue: 'Siège - Evionnaz',
      officeSalesValue: 'Bureau de vente - Rue de Lausanne 75 1020 Renens',
      formLabel: 'Formulaire de contact',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Téléphone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@exemple.ch',
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez votre situation ou posez vos questions...',
      submitButton: 'Envoyer ma demande',
      responseGuarantee: 'Réponse garantie sous 24 heures ouvrables',
      sentTitle: 'Message reçu',
      sentDescription: 'Un conseiller vous contactera dans les 24 heures.',
      linkCategories: { services: 'Services', company: 'Entreprise', legal: 'Légal' },
      serviceLinks: [
        { label: 'Assurance maladie', href: '/services/assurance-sante' },
        { label: 'Assurance vie', href: '/services/assurance-vie' },
        { label: 'Assurance habitation', href: '/services/assurance-habitation' },
        { label: 'Assurance voiture', href: '/services/assurance-voiture' },
        { label: 'Assurance voyage', href: '/services/assurance-voyage' },
      ],
      companyLinks: [
        { label: 'À propos', href: '/about' },
        { label: 'Blog', href: '/blog' },
      ],
      legalLinks: [
        { label: 'Politique de confidentialité', href: '/privacy' },
        { label: 'Mentions légales', href: '/impressum' },
      ],
      brandDescription:
        'Courtier en assurances indépendant, certifié FINMA. Au service des particuliers, familles et entreprises en Suisse depuis 2023.',
      copyright: '© 2025 COLOS SA. Tous droits réservés.',
      finma: "Numéro d'enregistrement FINMA : F01459929.",
      finmaLabel: "Numéro d'enregistrement FINMA",
      referralSource: "Source de parrainage",
      referralOptions: {
        select: 'Sélectionnez une option',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Site web',
        friend: 'Ami(e)',
        company: 'Entreprise',
        other: 'Autre',
      },
    },
    about: {
      eyebrow: 'DÉCOUVREZ VOS MEILLEURES OFFRES',
      titlePrefix: 'Maximisez vos économies,',
      titleHighlight: 'minimisez votre stress !',
      paragraphs: [
        "COLOS comble le fossé entre les clients et les compagnies d'assurance. Que vous recherchiez une couverture pour vous-même ou votre famille, nous serons ravis de vous aider à découvrir les meilleures offres d'assurance adaptées à vos besoins.",
        "Notre équipe d'experts vous accompagne à chaque étape, de la sélection de votre couverture jusqu'à la gestion de vos sinistres, pour que vous puissiez vivre sereinement.",
      ],
      highlights: ['Couverture complète', 'Tarifs compétitifs', 'Service 24/7', 'Experts certifiés'],
      cta: 'Découvrez vos meilleures offres',
      imageAlt: 'Équipe COLOS en réunion dans un bureau moderne',
    },
    services: {
      headerLabel: 'NOS PRESTATIONS',
      title: 'meilleur',
      subtitle: "Découvrez des solutions d'assurance conçues pour la vie en Suisse.",
      description: "Des solutions d'assurance complètes pour chaque étape de votre vie en Suisse.",
      readMore: 'En savoir plus',
      contactCardTitle: 'Votre protection, notre priorité',
      contactButton: 'Contactez-nous',
      items: [
        {
          id: 'sante',
          title: 'Assurance santé',
          description: "Dès votre arrivée en Suisse, vous avez trois mois pour choisir une assurance santé.",
          href: '/contact',
        },
        {
          id: 'vie',
          title: 'Assurance-vie',
          description:
            "Découvrez comment le troisième pilier peut sécuriser votre retraite et vous offrir des avantages fiscaux significatifs.",
          href: '/contact',
        },
        {
          id: 'juridique',
          title: 'Assurance protection juridique',
          description:
            "Imaginez avoir un avocat à vos côtés chaque fois que vous en avez besoin, sans vous soucier des coûts.",
          href: '/contact',
        },
        {
          id: 'habitation',
          title: 'Assurance habitation',
          description: "Prenez soin de ce qui compte le plus pour vous avec notre assurance.",
          href: '/contact',
        },
        {
          id: 'voyage',
          title: 'Assurance voyage',
          description:
            "Partez l'esprit libre ! Même les vacances les plus attendues peuvent rencontrer des imprévus, comme des bagages volés ou des urgences médicales.",
          href: '/contact',
        },
        {
          id: 'animaux',
          title: 'Assurance pour animaux de compagnie',
          description:
            "Chaque animal apporte une joie unique dans nos vies, qu'il soit à plumes, à écailles ou à fourrure.",
          href: '/contact',
        },
        {
          id: 'voiture',
          title: 'Assurance voiture',
          description:
            "Protégez ce qui compte avec une assurance qui vous couvre en cas d'accident, de vol, ou d'autres surprises.",
          href: '/contact',
        },
      ],
    },
    whyUs: {
      headingPrefix: 'Pourquoi nous',
      headingHighlight: 'choisir ?',
      description:
        'Notre engagement est de vous offrir la meilleure protection au meilleur prix, avec un service humain et personnalisé.',
      reasons: [
        {
          number: '1',
          title: 'Options de couverture complètes',
          description:
            "Nos offres d'assurance offrent un large éventail d'options de couverture pour répondre à vos besoins individuels.",
        },
        {
          number: '2',
          title: 'Tarifs compétitifs et réductions',
          description:
            "Nous comprenons l'importance de l'abordabilité sans compromettre la qualité. Nos tarifs compétitifs sont conçus pour vous offrir un bon rapport qualité-prix.",
        },
        {
          number: '3',
          title: 'Service client exceptionnel',
          description:
            "Nous croyons en l'établissement de relations durables avec nos clients et notre service client reflète notre engagement à être là pour vous à chaque étape du processus.",
        },
      ],
      testimonialsHeading: 'Témoignages',
      testimonialsDescription: 'Ce que nos clients disent de nous.',
      testimonials: [
        {
          name: 'Marie Dubois',
          role: 'Cliente depuis 2019',
          quote:
            "COLOS m'a offert une tranquillité d'esprit absolue. Leur service client est exceptionnel et les tarifs sont vraiment compétitifs pour la Suisse.",
          rating: 5,
          initials: 'MD',
        },
        {
          name: 'Thomas Müller',
          role: 'Client depuis 2021',
          quote:
            "En tant qu'expatrié en Suisse, trouver la bonne assurance était complexe. COLOS a tout simplifié — je recommande vivement!",
          rating: 5,
          initials: 'TM',
        },
        {
          name: 'Sofia Bernardi',
          role: 'Cliente depuis 2020',
          quote:
            "L'assurance pour animaux de compagnie de COLOS est parfaite pour mon chat. Des remboursements rapides et un service toujours à l'écoute.",
          rating: 5,
          initials: 'SB',
        },
      ],
      metrics: [
        {
          label: 'Metrics',
          value: 'Metrics',
        }
      ]
    },
    blog: {
      headerLabel: 'NOTRE BLOG',
      headingPrefix: 'Dernières nouvelles &',
      headingHighlight: 'mises à jour',
      headingSuffix: '',
      subtitle: 'Conseils utiles, actualités et idées pour votre assurance en Suisse.',
      heroTitlePrefix: 'Le',
      heroTitleHighlight: 'Blog',
      heroTitleSuffix: 'Assurance Suisse',
      heroSubtitle:
        "Conseils d'experts, guides pratiques et actualités sur l'assurance santé, vie, habitation et voyage en Suisse.",
      posts: [
        {
          id: 1,
          title: "Comment changer d'assurance maladie suisse avant l'échéance de novembre",
          excerpt:
            "Chaque année, les résidents suisses peuvent économiser des centaines de francs en changeant d'assureur avant le 30 novembre. Voici votre guide complet.",
          image: '/images/blog-family.webp',
          date: '12 Nov 2025',
          category: 'Assurance maladie',
          readTime: '5 min',
          href: '/services/assurance-maladie',
        },
        {
          id: 2,
          title: 'La franchise expliquée : quelle franchise choisir ?',
          excerpt:
            'Le choix de la franchise peut considérablement changer votre prime mensuelle. Nous décryptons les calculs pour chaque situation de vie.',
          image: '/images/blog-home.webp',
          date: '28 Oct 2025',
          category: 'Guide',
          readTime: '7 min',
          href: '/services/assurance-maladie',
        },
        {
          id: 3,
          title: "L'assurance maladie en Suisse pour les expatriés : tout ce qu'il faut savoir",
          excerpt:
            'Nouvellement arrivé en Suisse ? Vous avez 3 mois pour choisir un assureur maladie. Nous expliquons les règles, les coûts et les meilleures options pour les expatriés.',
          image: '/images/blog-travel.webp',
          date: '15 Oct 2025',
          category: 'Expatriés',
          readTime: '9 min',
          href: '/services/assurance-maladie',
        },
      ],
      viewAll: 'Voir tous les articles',
      readArticle: "Lire l'article",
      readTimeSuffix: 'de lecture',
    },
    contact: {
      subtitle: 'Contactez notre équipe experte pour une assistance rapide et personnalisée.',
    },
    footer: {
      serviceLinks: [
        { label: 'Assurance santé', href: '/services/assurance-sante' },
        { label: 'Assurance-vie', href: '/services/assurance-vie' },
        { label: 'Assurance protection juridique', href: '/services/assurance-protection-juridique' },
        { label: 'Assurance habitation', href: '/services/assurance-habitation' },
        { label: 'Assurance voyage', href: '/services/assurance-voyage' },
        { label: 'Assurance pour animaux de compagnie', href: '/services/assurance-animaux' },
        { label: 'Assurance voiture', href: '/services/assurance-voiture' },
      ],
      newsletterHeading: 'Abonnez-vous',
      newsletterDescription: 'Abonnez-vous à notre newsletter pour des réductions et plus encore.',
      newsletterSuccess: 'Merci ! Vous êtes abonné(e) avec succès.',
      firstNamePlaceholder: 'Prénom',
      lastNamePlaceholder: 'Nom',
      emailPlaceholder: 'Email',
      phonePlaceholder: 'Téléphone',
      subscribeButton: 'S abonner',
      copyright: '© 2024 Tous droits réservés par Fron Agency',
      legalLinks: [
        { label: 'Impressum', href: '/impressum' },
        { label: 'Politique de confidentialité', href: '/privacy' },
      ],
      address: '1902 Evionnaz',
      phone: '+41 21 552 60 22',
      email: 'info@colos.ch',
      fullName: 'Nom complet',
      referralSource: 'Source de parrainage',
      referralOptions: {
        select: 'Sélectionnez une option',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Site web',
        friend: 'Ami(e)',
        company: 'Entreprise',
        other: 'Autre',
      },
      subject: 'Sujet',
      message: 'Message',
      emailInputLabel: 'Votre adresse e-mail',
      phoneInputLabel: 'Votre numéro de téléphone',
      send: 'Envoyer',
      addressInfo: "Adresse",
    },
    privacyPage: {
      backLabel: '← Retour',
      title: 'Politique de confidentialité',
      lastUpdated: 'Dernière mise à jour : juillet 2026',
      sections: [
        {
          heading: '1. Responsable du traitement',
          body: [
            'Le responsable du traitement des données personnelles collectées via ce site est :',
            'COLOS SA\n1902 Evionnaz, Suisse\ninfo@colos.ch',
          ],
        },
        {
          heading: '2. Données collectées',
          body: [
            'Nous collectons les données suivantes lorsque vous remplissez notre formulaire de contact ou de newsletter : prénom et nom, adresse e-mail, numéro de téléphone (facultatif).',
            "Nous collectons également des données de navigation anonymisées (pages visitées, durée de visite) à des fins statistiques.",
          ],
        },
        {
          heading: '3. Finalités du traitement',
          body: [
            'Vos données sont utilisées pour répondre à vos demandes de contact ou de renseignements, vous envoyer notre newsletter (avec votre consentement), et améliorer nos services et l\'expérience utilisateur.',
          ],
        },
        {
          heading: '4. Base légale',
          body: [
            'Le traitement repose sur votre consentement explicite (art. 6 nLPD), donné lors de la soumission du formulaire. Vous pouvez retirer ce consentement à tout moment en nous contactant.',
          ],
        },
        {
          heading: '5. Conservation des données',
          body: [
            'Vos données sont conservées aussi longtemps que nécessaire aux finalités décrites ci-dessus, et au maximum 3 ans après votre dernier contact avec nous, sauf obligation légale contraire.',
          ],
        },
        {
          heading: '6. Partage des données',
          body: [
            "Nous ne vendons pas vos données personnelles. Elles peuvent être transmises à des prestataires techniques (hébergeur, service d'envoi d'e-mails) dans le strict cadre de l'exécution de nos services, sous contrat de confidentialité. Aucun transfert n'est effectué hors de Suisse ou de l'Espace économique européen sans garanties appropriées.",
          ],
        },
        {
          heading: '7. Vos droits',
          body: [
            'Conformément à la loi fédérale sur la protection des données (nLPD), vous disposez des droits suivants : droit d\'accès à vos données, droit de rectification en cas d\'inexactitude, droit à l\'effacement de vos données, droit à la portabilité de vos données, droit d\'opposition au traitement.',
            'Pour exercer ces droits, contactez-nous à info@colos.ch.',
          ],
        },
        {
          heading: '8. Cookies',
          body: [
            "Ce site peut utiliser des cookies techniques nécessaires à son bon fonctionnement. Aucun cookie publicitaire ou de traçage tiers n'est utilisé sans votre consentement préalable.",
          ],
        },
        {
          heading: '9. Sécurité',
          body: [
            'Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte ou divulgation.',
          ],
        },
        {
          heading: '10. Modifications',
          body: [
            'Nous nous réservons le droit de modifier cette politique à tout moment. La version en vigueur est celle publiée sur cette page, avec la date de mise à jour indiquée en haut.',
          ],
        },
      ],
    },
    impressumPage: {
      backLabel: '← Retour',
      title: 'Impressum',
      subtitle: 'Mentions légales',
      siteOwnerHeading: 'Responsable du site',
      hqLabel: 'Siège : 1902 Evionnaz',
      salesOfficeLabel: 'Bureau de vente : Rue de Lausanne 75, 1020 Renens',
      countryLabel: 'Suisse',
      contactHeading: 'Contact',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      legalIdHeading: 'Identification légale',
      legalFormLabel: 'Forme juridique',
      legalForm: 'Société Anonyme (SA)',
      uidLabel: 'Numéro UID',
      finmaRegistryLabel: 'Registre FINMA',
      supervisoryHeading: 'Autorité de surveillance',
      supervisoryBody:
        "COLOS SA est enregistrée auprès de la FINMA (Autorité fédérale de surveillance des marchés financiers) en tant qu'intermédiaire d'assurance.",
      supervisoryAddress: 'FINMA, Laupenstrasse 27, 3003 Berne',
      liabilityHeading: 'Limitation de responsabilité',
      liabilityBody:
        "Les informations publiées sur ce site sont fournies à titre purement informatif. COLOS SA s'efforce d'en assurer l'exactitude mais ne peut garantir l'absence d'erreurs ou d'omissions. COLOS SA décline toute responsabilité pour les dommages directs ou indirects résultant de l'utilisation de ce site.",
      ipHeading: 'Propriété intellectuelle',
      ipBody:
        "Tous les contenus de ce site (textes, images, logos, graphiques) sont la propriété de COLOS SA ou sont utilisés avec l'autorisation de leurs titulaires. Toute reproduction, même partielle, est interdite sans accord écrit préalable.",
      lawHeading: 'Droit applicable',
      lawBody:
        'Ce site est soumis au droit suisse. En cas de litige, les tribunaux du canton du Valais sont compétents.',
    },
    servicesPage: {
      heroTitlePrefix: 'Nos',
      heroTitleHighlight: 'Assurances',
      heroTitleSuffix: 'en Suisse',
      heroSubtitle:
        'Santé, vie, voiture, habitation, voyage, protection juridique et animaux. Solutions personnalisées, devis gratuit, réponse en 24h.',
    },
    savingsCalculator: {
      eyebrow: 'Calculateur d’économies',
      headingPrefix: 'Découvrez combien vous pourriez',
      headingHighlight: "économiser aujourd'hui",
      subtitle:
        'Ajustez votre profil ci-dessous et découvrez instantanément les économies estimées, basées sur de vraies données de primes suisses.',
      ageLabel: 'Votre âge',
      deductibleLabel: 'Franchise annuelle (CHF)',
      comparisonLabel: 'Comparaison des primes mensuelles',
      bestOffer: 'Meilleure offre',
      marketAvg: 'Moyenne du marché',
      mostExpensive: 'Le plus cher',
      yearlySavings: 'Économies annuelles potentielles',
      vsMarketAverage: 'vs. moyenne du marché',
      bestMonthly: 'Meilleur tarif mensuel',
      bestYearly: 'Meilleur tarif annuel',
      claimSavings: 'Profiter de ces économies',
      disclaimer:
        '* Estimations basées sur les données de primes 2025. Les primes réelles varient selon le canton et l’assureur.',
    },
  },
  en: {
    navigation: {
      home: 'HOME',
      about: 'ABOUT US',
      services: 'SERVICES',
      blog: 'BLOG',
      contact: 'CONTACT',
      signup: 'Sign up now',
      calculator: 'CALCULATOR',
      startComparison: 'Start Comparison'
    },
    hero: {
      broker: 'Insurance Broker — Switzerland',
      badge: 'Swiss coverage',
      titlePrefix: 'The insurance,',
      titleHighlight: 'explained',
      titleSuffix: 'in a human way.',
      subtitle: 'Personalized Swiss insurance solutions that protect what matters most.',
      description:
        "We are committed to excellence, providing a strong shield against life's uncertainties. As your trusted partner, we offer the protection and support you need to move forward with confidence.",
      primaryCta: 'Learn more',
      secondaryCta: 'Contact us',
      stats: [
        { value: '10k+', label: 'Happy clients' },
        { value: '7', label: 'Coverage types' },
        { value: '15+', label: 'Years of experience' },
      ],
      startComparision: "Start Comparison",
      scrollIndicator: "Scroll"
    },
    calculator: {
      heading: 'Easy insurance calculator',
      subtitle: 'Compare quotes and discover the coverage that fits your life.',
      details: 'Details',
      location: 'Location',
      enterPostcode: 'Enter Postcode',
      yob: 'Year of Birth',
      enterYob: 'Enter year of birth',
      franchise: 'Franchise',
      currentInsurer: 'Current Insurer',
      selectInsurer: 'Select Insurer',
      telephone: 'Telephone',
      enterTelephone: 'Enter Telephone',
      email: 'Email',
      enterEmail: 'Enter Email',
      insuranceComparison: 'Insurance Comparison',
      detail1: 'Please enter your phone number and click on',
      detail2: 'Calculate premiums" to display the results.',
      calculate: 'CALCULATE',
      monthlyRebate: 'Monthly rebate',
      yearly: 'Yearly',
      yearlyRebate: 'Yearly rebate',
      perMonth: 'per month'
    },
    applicationModal: {
      selectPlanHint: 'Select plan',
      completeDetails: 'Complete your details',
      detailsSubtitle: 'We need a few more details to finalize your application.',
      firstName: 'First name',
      firstNamePlaceholder: 'e.g. Ana',
      surname: 'Surname',
      surnamePlaceholder: 'e.g. Berisha',
      dob: 'Date of birth',
      persons: 'Persons in household',
      personsSelect: 'Select...',
      personsOption1: '1 — Just me',
      personsOption2: '2 — Me + partner',
      personsOption3: '3 — Family of 3',
      personsOption4: '4 — Family of 4',
      personsOption5: '5+ — Larger household',
      phone: 'Phone number',
      cancel: 'Cancel',
      confirmApply: 'Confirm & Apply →',
      applicationSentTitle: 'Application sent!',
      applicationSentDescription: "We'll be in touch shortly.",
      done: 'Done',
      perMonth: '/mo'
    },
    howItWorks: {
      eyebrow: 'Our approach',
      title: 'Insurance is a conversation, not a form',
      description:
        'Unlike online platforms, COLOS relies on human contact. Every situation is unique — your advisor takes the time to listen before advising you.',
      cta: 'Meet an advisor',
      imageAlt: 'Meeting with a COLOS advisor in a modern office',
      satisfactionLabel: 'Customer satisfaction',
      steps: [
        {
          number: '01',
          title: 'Book an appointment',
          description:
            'Contact us by phone, email, or via the form. We offer you a time slot within 24 hours.',
        },
        {
          number: '02',
          title: 'Personalized consultation',
          description:
            'A certified advisor meets you — in person or by video call — to understand your situation, needs, and budget.',
        },
        {
          number: '03',
          title: 'Analysis & recommendations',
          description:
            'We analyze all offers on the market and present you with a clear, honest selection, with no jargon or pressure.',
        },
        {
          number: '04',
          title: 'Full support',
          description:
            'We handle the administrative steps — cancellation, enrollment, follow-up — until your new coverage is active.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'We work with the main insurance companies:',
      coverageTypes: [
        { label: 'Basic health insurance', sub: 'LAMal / KVG' },
        { label: 'Supplementary insurance', sub: 'LCA / VVG' },
        { label: 'Life insurance', sub: '2nd & 3rd pillar' },
        { label: 'Home insurance', sub: 'Liability & household' },
        { label: 'Car insurance', sub: 'Liability & comprehensive' },
        { label: 'Travel insurance', sub: 'Assistance' },
      ],
    },
    whyColos: {
      eyebrow: 'Why COLOS',
      title: 'What sets us apart',
      description:
        'In a market saturated with automated comparison tools, we chose the opposite path: getting back to basics.',
      values: [
        {
          number: '01',
          title: 'Total independence',
          body: "We are not tied to any insurer. Our recommendations are based solely on your interest — never on a preferential commission.",
        },
        {
          number: '02',
          title: 'Human advice, not algorithmic',
          body: "A certified advisor reviews your file. No chatbot will ever replace the nuance of a real conversation.",
        },
        {
          number: '03',
          title: 'Absolute transparency',
          body: 'Our fees are regulated by FINMA. You know exactly how we are compensated before you sign anything.',
        },
        {
          number: '04',
          title: 'Long-term follow-up',
          body: 'Your advisor contacts you every year before the cancellation period. We do not disappear after you sign.',
        },
      ],
      metrics: [
        { value: '10,000+', label: 'Clients supported' },
        { value: '15 years', label: 'Of experience in Switzerland' },
        { value: 'CHF 820', label: 'Average savings / year' },
        { value: '98%', label: 'Satisfaction rate' },
      ],
    },
    testimonialsSection: {
      eyebrow: 'Testimonials',
      title: 'What our clients say',
      ratingSuffix: 'out of 5 · 2,400+ reviews',
      starsLabel: 'stars out of 5',
      items: [
        {
          name: 'Marie-Claire Dubois',
          location: 'Geneva',
          since: 'Client since 2021',
          initials: 'MD',
          rating: 5,
          text: 'Sophie took the time to understand our family situation before doing anything. She saved us CHF 1,080 a year — and most importantly, she explained exactly what we were signing.',
        },
        {
          name: 'Thomas Müller',
          location: 'Zurich',
          since: 'Client since 2020',
          initials: 'TM',
          rating: 5,
          text: "I had tried an online comparison tool, but I couldn't make sense of it. Marc saw me within 48 hours, and everything was clear within an hour. A different level of service.",
        },
        {
          name: 'Fatima Al-Rashid',
          location: 'Lausanne',
          since: 'Client since 2022',
          initials: 'FA',
          rating: 5,
          text: 'New to Switzerland, the system was completely foreign to me. Lena explained everything with remarkable patience. Now I recommend COLOS to every expat I meet.',
        },
        {
          name: 'Jean-François Perret',
          location: 'Fribourg',
          since: 'Client since 2019',
          initials: 'JP',
          rating: 5,
          text: 'Five years of loyalty, and at every renewal my advisor contacts me before I even think about it. That is what real brokerage service looks like.',
        },
        {
          name: 'Claudia Bernasconi',
          location: 'Lugano',
          since: 'Client since 2023',
          initials: 'CB',
          rating: 5,
          text: 'The consultation was done by video call, which was very convenient. In under two hours, everything was sorted — canceling the old policy, joining the new one. Flawless.',
        },
        {
          name: 'Daniel Wyss',
          location: 'Bern',
          since: 'Client since 2018',
          initials: 'DW',
          rating: 5,
          text: "I've been a client since the very beginning. The quality of advice has never dropped. That's rare in this industry.",
        },
      ],
    },
    faqSection: {
      eyebrow: 'Frequently asked questions',
      title: 'Everything you want to know',
      footerText: 'Have another question? Our team will answer you personally.',
      footerCta: 'Contact an advisor',
      items: [
        {
          question: 'Are COLOS services paid?',
          answer:
            'No, our advice is entirely free for you. COLOS is paid by insurers in the form of commissions regulated by FINMA — this does not change the premiums you pay in any way, since they are set by law.',
        },
        {
          question: 'How does a consultation work?',
          answer:
            'The first consultation lasts about 60 to 90 minutes. It can take place in person at one of our offices, by video call, or by phone. Your advisor analyzes your current situation and presents you with clear recommendations.',
        },
        {
          question: 'When can you change health insurance in Switzerland?',
          answer:
            'Basic insurance (LAMal) can be cancelled once a year, by November 30th for a change effective January 1st. If your insurer notifies you of a premium increase, a special right of early termination applies.',
        },
        {
          question: 'Do you also handle supplementary insurance?',
          answer:
            'Yes. We cover all supplementary insurance (dental, outpatient, semi-private or private hospital, alternative medicine, etc.), as well as life, home, vehicle, and travel insurance.',
        },
        {
          question: 'Can I get advice if I just arrived in Switzerland?',
          answer:
            'Absolutely. New arrivals have 3 months to join a health insurer. Our advisor Lena is specially trained to support expats and people discovering the Swiss system.',
        },
        {
          question: 'What languages can I be advised in?',
          answer:
            'Our team advises in French, German, English, and Italian. We cover all of French-speaking, German-speaking, and Ticino Switzerland.',
        },
        {
          question: 'What does COLOS do that online comparison tools do not?',
          answer:
            'Online comparison tools show you numbers. COLOS explains what those numbers mean for your life. An advisor analyzes your health habits, history, and family plans, and helps you choose wisely — not just based on price.',
        },
      ],
    },
    footerSection: {
      heading: "Let's take the time to talk",
      description:
        'No online questionnaire replaces a real conversation. Book your free consultation — in person, by phone, or by video call.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      officeLabel: 'Office',
      officeValue: 'Headquarters - Evionnaz',
      officeSalesValue: 'Sales office - 75 Lausanne Street, 1020 Renens',
      formLabel: 'Contact form',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Phone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@example.ch',
      messageLabel: 'Message',
      messagePlaceholder: 'Describe your situation or ask your questions...',
      submitButton: 'Send my request',
      responseGuarantee: 'Guaranteed response within 24 business hours',
      sentTitle: 'Message received',
      sentDescription: 'An advisor will contact you within 24 hours.',
      linkCategories: { services: 'Services', company: 'Company', legal: 'Legal' },
      serviceLinks: [
        { label: 'Health insurance', href: '/services/assurance-sante' },
        { label: 'Life insurance', href: '/services/assurance-vie' },
        { label: 'Home insurance', href: '/services/assurance-habitation' },
        { label: 'Car insurance', href: '/services/assurance-voiture' },
        { label: 'Travel insurance', href: '/services/assurance-voyage' },
      ],
      companyLinks: [
        { label: 'About us', href: '/about' },
        { label: 'Blog', href: '/blog' },
      ],
      legalLinks: [
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Legal notice', href: '/impressum' },
      ],
      brandDescription:
        'Independent, FINMA-certified insurance broker. Serving individuals, families, and businesses in Switzerland since 2023.',
      copyright: '© 2025 COLOS SA. All rights reserved.',
      finma: "FINMA registration number: F01459929.",
      finmaLabel: 'FINMA registration number',
      referralSource: 'Referral Source',
      referralOptions: {
        select: 'Select an option',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Website',
        friend: 'Friend',
        company: 'Company',
        other: 'Other',
      },
    },
    about: {
      eyebrow: 'DISCOVER YOUR BEST PLANS',
      titlePrefix: 'Maximize your savings,',
      titleHighlight: 'minimize your stress!',
      paragraphs: [
        'COLOS bridges the gap between clients and insurance companies. Whether you are looking for coverage for yourself or your family, we are here to help you find the best plans for your needs.',
        'Our expert team supports you every step of the way, from selecting coverage to handling claims, so you can live with peace of mind.',
      ],
      highlights: ['Full coverage', 'Competitive rates', '24/7 service', 'Certified experts'],
      cta: 'Discover your best plans',
      imageAlt: 'COLOS team in a modern office meeting',
    },
    services: {
      headerLabel: 'OUR SERVICES',
      title: 'best',
      subtitle: 'Explore tailored insurance solutions for life in Switzerland.',
      description: 'Complete insurance solutions for every stage of your life in Switzerland.',
      readMore: 'Learn more',
      contactCardTitle: 'Your protection is our priority',
      contactButton: 'Contact us',
      items: [
        {
          id: 'sante',
          title: 'Health insurance',
          description: 'When you arrive in Switzerland, you have three months to choose health insurance.',
          href: '/contact',
        },
        {
          id: 'vie',
          title: 'Life insurance',
          description: 'Discover how the third pillar can secure your retirement and provide valuable tax benefits.',
          href: '/contact',
        },
        {
          id: 'juridique',
          title: 'Legal protection insurance',
          description: 'Imagine having an attorney by your side whenever you need one, without worrying about the costs.',
          href: '/contact',
        },
        {
          id: 'habitation',
          title: 'Home insurance',
          description: 'Protect what matters most with our tailored home coverage.',
          href: '/contact',
        },
        {
          id: 'voyage',
          title: 'Travel insurance',
          description: 'Travel with peace of mind. Even the most anticipated trips can face unexpected issues like lost luggage or medical emergencies.',
          href: '/contact',
        },
        {
          id: 'animaux',
          title: 'Pet insurance',
          description: 'Every pet brings joy to our lives, whether feathered, scaled, or furry.',
          href: '/contact',
        },
        {
          id: 'voiture',
          title: 'Car insurance',
          description: 'Protect what matters with coverage for accidents, theft, and other surprises.',
          href: '/contact',
        },
      ],
    },
    whyUs: {
      headingPrefix: 'Why choose us',
      headingHighlight: '?',
      description:
        'We are committed to offering the best protection at the best price, with warm and personalized service.',
      reasons: [
        {
          number: '1',
          title: 'Comprehensive coverage options',
          description:
            'Our insurance offers a wide range of coverage options to meet your individual needs.',
        },
        {
          number: '2',
          title: 'Competitive pricing and savings',
          description:
            'We understand the importance of affordability without sacrificing quality. Our competitive rates are designed to offer great value.',
        },
        {
          number: '3',
          title: 'Exceptional customer service',
          description:
            'We believe in building lasting relationships with our clients, and our customer service reflects our commitment to being there at every step.',
        },
      ],
      testimonialsHeading: 'Testimonials',
      testimonialsDescription: 'What our clients say about us.',
      testimonials: [
        {
          name: 'Marie Dubois',
          role: 'Client since 2019',
          quote:
            'COLOS gave me absolute peace of mind. Their customer service is exceptional and their pricing is very competitive for Switzerland.',
          rating: 5,
          initials: 'MD',
        },
        {
          name: 'Thomas Müller',
          role: 'Client since 2021',
          quote:
            'As an expat in Switzerland, finding the right insurance was challenging. COLOS made it simple — highly recommended!',
          rating: 5,
          initials: 'TM',
        },
        {
          name: 'Sofia Bernardi',
          role: 'Client since 2020',
          quote:
            'COLOS pet insurance is perfect for my cat. Fast reimbursement and an attentive support team.',
          rating: 5,
          initials: 'SB',
        },
      ],
      metrics: [
        {
            label: 'Metrics',
            value: 'Metrics',
        }
      ]
    },
    blog: {
      headerLabel: 'OUR BLOG',
      headingPrefix: 'Latest news &',
      headingHighlight: 'updates',
      headingSuffix: '',
      subtitle: 'Helpful insurance tips, news, and Swiss living insights.',
      heroTitlePrefix: 'The',
      heroTitleHighlight: 'Blog',
      heroTitleSuffix: 'Swiss Insurance',
      heroSubtitle:
        'Expert advice, practical guides, and news on health, life, home, and travel insurance in Switzerland.',
      posts: [
        {
          id: 1,
          title: 'How to Switch Your Swiss Health Insurance Before the November Deadline',
          excerpt:
            'Every year, Swiss residents can save hundreds of francs by switching health insurer before 30 November. Here is your complete guide.',
          image: '/images/blog-family.webp',
          date: 'Nov 12, 2025',
          category: 'Health Insurance',
          readTime: '5 min',
          href: '/services/assurance-maladie',
        },
        {
          id: 2,
          title: 'Deductibles Explained: Which Franchise Is Right for You?',
          excerpt:
            'Choosing the right deductible can dramatically change your monthly premium. We break down the maths for every life situation.',
          image: '/images/blog-home.webp',
          date: 'Oct 28, 2025',
          category: 'Guide',
          readTime: '7 min',
          href: '/services/assurance-maladie',
        },
        {
          id: 3,
          title: 'Switzerland Health Insurance for Expats: Everything You Need to Know',
          excerpt:
            'Newly arrived in Switzerland? You have 3 months to pick a health insurer. We explain the rules, costs and the best options for expatriates.',
          image: '/images/blog-travel.webp',
          date: 'Oct 15, 2025',
          category: 'Expats',
          readTime: '9 min',
          href: '/services/assurance-maladie',
        },
      ],
      viewAll: 'Read all articles',
      readArticle: 'Read article',
      readTimeSuffix: 'read',
    },
    contact: {
      subtitle: 'Reach our expert team for fast, personalized support.',
    },
    footer: {
      serviceLinks: [
        { label: 'Health insurance', href: '/services/assurance-sante' },
        { label: 'Life insurance', href: '/services/assurance-vie' },
        { label: 'Legal protection insurance', href: '/services/assurance-protection-juridique' },
        { label: 'Home insurance', href: '/services/assurance-habitation' },
        { label: 'Travel insurance', href: '/services/assurance-voyage' },
        { label: 'Pet insurance', href: '/services/assurance-animaux' },
      ],
      newsletterHeading: 'Subscribe',
      newsletterDescription: 'Subscribe to our newsletter for offers and updates.',
      newsletterSuccess: 'Thank you! You are now subscribed.',
      firstNamePlaceholder: 'First Name',
      lastNamePlaceholder: 'Last Name',
      emailPlaceholder: 'Email',
      phonePlaceholder: 'Phone',
      subscribeButton: 'Subscribe',
      copyright: '© 2024 All rights reserved by Fron Agency',
      legalLinks: [
        { label: 'Impressum', href: '/impressum' },
        { label: 'Privacy Policy', href: '/privacy' },
      ],
      address: '1902 Evionnaz',
      phone: '+41 21 552 60 22',
      email: 'info@colos.ch',
      fullName: 'Full Name',
      referralSource: 'Referral Source',
      referralOptions: {
        select: 'Select an option',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Website',
        friend: 'Friend',
        company: 'Company',
        other: 'Other',
      },
      subject: 'Subject',
      message: 'Message',
      emailInputLabel: 'Your email address',
      phoneInputLabel: 'Your phone number',
      addressInfo: 'Address',
      send: 'Send',
    },
    privacyPage: {
      backLabel: '← Back',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: July 2026',
      sections: [
        {
          heading: '1. Data Controller',
          body: [
            'The controller responsible for processing personal data collected via this site is:',
            'COLOS SA\n1902 Evionnaz, Switzerland\ninfo@colos.ch',
          ],
        },
        {
          heading: '2. Data We Collect',
          body: [
            'We collect the following data when you fill in our contact or newsletter form: first and last name, email address, phone number (optional).',
            'We also collect anonymised browsing data (pages visited, time spent) for statistical purposes.',
          ],
        },
        {
          heading: '3. Purposes of Processing',
          body: [
            'Your data is used to respond to your contact requests or enquiries, to send you our newsletter (with your consent), and to improve our services and user experience.',
          ],
        },
        {
          heading: '4. Legal Basis',
          body: [
            'Processing is based on your explicit consent (art. 6 nFADP), given when submitting the form. You may withdraw this consent at any time by contacting us.',
          ],
        },
        {
          heading: '5. Data Retention',
          body: [
            'Your data is retained for as long as necessary for the purposes described above, and for a maximum of 3 years after your last contact with us, unless otherwise required by law.',
          ],
        },
        {
          heading: '6. Data Sharing',
          body: [
            'We do not sell your personal data. It may be shared with technical service providers (hosting, email delivery) strictly for the performance of our services, under confidentiality agreements. No data is transferred outside Switzerland or the European Economic Area without appropriate safeguards.',
          ],
        },
        {
          heading: '7. Your Rights',
          body: [
            'Under the Swiss Federal Act on Data Protection (nFADP), you have the following rights: right of access to your data, right to rectification of inaccuracies, right to erasure of your data, right to data portability, right to object to processing.',
            'To exercise these rights, contact us at info@colos.ch.',
          ],
        },
        {
          heading: '8. Cookies',
          body: [
            'This site may use technical cookies necessary for its proper functioning. No advertising or third-party tracking cookies are used without your prior consent.',
          ],
        },
        {
          heading: '9. Security',
          body: [
            'We implement appropriate technical and organisational measures to protect your data against unauthorised access, loss, or disclosure.',
          ],
        },
        {
          heading: '10. Changes',
          body: [
            'We reserve the right to modify this policy at any time. The version in force is the one published on this page, with the update date shown above.',
          ],
        },
      ],
    },
    impressumPage: {
      backLabel: '← Back',
      title: 'Impressum',
      subtitle: 'Legal Notice',
      siteOwnerHeading: 'Site Owner',
      hqLabel: 'Headquarters: 1902 Evionnaz',
      salesOfficeLabel: 'Sales office: Rue de Lausanne 75, 1020 Renens',
      countryLabel: 'Switzerland',
      contactHeading: 'Contact',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      legalIdHeading: 'Legal Identification',
      legalFormLabel: 'Legal form',
      legalForm: 'Corporation (SA)',
      uidLabel: 'UID number',
      finmaRegistryLabel: 'FINMA registry',
      supervisoryHeading: 'Supervisory Authority',
      supervisoryBody:
        'COLOS SA is registered with FINMA (Swiss Financial Market Supervisory Authority) as an insurance intermediary.',
      supervisoryAddress: 'FINMA, Laupenstrasse 27, 3003 Bern',
      liabilityHeading: 'Limitation of Liability',
      liabilityBody:
        'The information published on this site is provided for informational purposes only. COLOS SA strives to ensure its accuracy but cannot guarantee the absence of errors or omissions. COLOS SA accepts no liability for any direct or indirect damages resulting from the use of this site.',
      ipHeading: 'Intellectual Property',
      ipBody:
        'All content on this site (text, images, logos, graphics) is the property of COLOS SA or is used with the authorisation of its rights holders. Any reproduction, even partial, is prohibited without prior written consent.',
      lawHeading: 'Applicable Law',
      lawBody:
        'This site is governed by Swiss law. In the event of a dispute, the courts of the canton of Valais have jurisdiction.',
    },
    servicesPage: {
      heroTitlePrefix: 'Our',
      heroTitleHighlight: 'Insurance',
      heroTitleSuffix: 'in Switzerland',
      heroSubtitle:
        'Health, life, car, home, travel, legal protection, and pet insurance. Tailored solutions, free quote, response within 24h.',
    },
    savingsCalculator: {
      eyebrow: 'Savings calculator',
      headingPrefix: 'See how much you could',
      headingHighlight: 'save today',
      subtitle:
        'Adjust your profile below and instantly see estimated savings based on real Swiss premium data.',
      ageLabel: 'Your age',
      deductibleLabel: 'Annual deductible (CHF)',
      comparisonLabel: 'Monthly premium comparison',
      bestOffer: 'Best offer',
      marketAvg: 'Market avg.',
      mostExpensive: 'Most expensive',
      yearlySavings: 'Potential yearly savings',
      vsMarketAverage: 'vs. market average',
      bestMonthly: 'Best monthly',
      bestYearly: 'Best yearly',
      claimSavings: 'Claim these savings',
      disclaimer:
        '* Estimates based on 2025 premium data. Actual premiums vary by canton and insurer.',
    },
  },
  de: {
    navigation: {
      home: 'HOME',
      about: 'ÜBER UNS',
      services: 'DIENSTLEISTUNGEN',
      blog: 'BLOG',
      contact: 'KONTAKT',
      signup: 'Jetzt anmelden',
      calculator: 'RECHNER',
      startComparison: 'Vergleich starten'
    },
    hero: {
      broker: 'broker für Versicherungen — Schweiz',
      badge: 'Schweizer Schutz',
      titlePrefix: 'Die Versicherung,',
      titleHighlight: 'erklärt',
      titleSuffix: 'menschlich.',
      subtitle: 'Personalisierte Schweizer Versicherungen für das, was Ihnen wirklich wichtig ist.',
      description:
        'Wir setzen auf Exzellenz und bieten einen starken Schutzschild gegen die Unsicherheiten des Lebens. Als Ihr vertrauenswürdiger Partner bieten wir den Schutz und die Unterstützung, die Sie brauchen, um mit Zuversicht voranzukommen.',
      primaryCta: 'Mehr erfahren',
      secondaryCta: 'Kontaktieren Sie uns',
      stats: [
        { value: '10k+', label: 'Zufriedene Kunden' },
        { value: '7', label: 'Deckungsarten' },
        { value: '15+', label: 'Jahre Erfahrung' },
      ],
      startComparision: "Vergleich starten",
      scrollIndicator: "Scrollen"
    },
    calculator: {
      heading: 'Einfacher Versicherungsrechner',
      subtitle: 'Vergleichen Sie Angebote und finden Sie den passenden Schutz.',
      details: "Details",
      location: "Standort",
      enterPostcode: "Postleitzahl eingeben",
      yob: "Geburtsjahr",
      enterYob: "Geburtsjahr eingeben",
      franchise: "Franchise",
      currentInsurer: "Aktueller Versicherer",
      selectInsurer: "Versicherer auswählen",
      telephone: "Telefon",
      enterTelephone: "Telefonnummer eingeben",
      email: "E-Mail",
      enterEmail: "E-Mail-Adresse eingeben",
      insuranceComparison: "Versicherungsvergleich",
      detail1: "Bitte geben Sie Ihre Telefonnummer ein und klicken Sie auf",
      detail2: "\"Prämien berechnen\", um die Ergebnisse anzuzeigen.",
      calculate: "BERECHNEN",
      monthlyRebate: "Monatlicher Rabatt",
      yearly: "Jährlich",
      yearlyRebate: "Jährlicher Rabatt",
      perMonth: "pro Monat"
    },
    applicationModal: {
      selectPlanHint: "Plan auswählen",
      completeDetails: "Vervollständigen Sie Ihre Angaben",
      detailsSubtitle: "Wir benötigen noch ein paar Angaben, um Ihren Antrag abzuschließen.",
      firstName: "Vorname",
      firstNamePlaceholder: "z. B. Ana",
      surname: "Nachname",
      surnamePlaceholder: "z. B. Berisha",
      dob: "Geburtsdatum",
      persons: "Personen im Haushalt",
      personsSelect: "Auswählen...",
      personsOption1: "1 — Nur ich",
      personsOption2: "2 — Ich + Partner/in",
      personsOption3: "3 — Familie mit 3 Personen",
      personsOption4: "4 — Familie mit 4 Personen",
      personsOption5: "5+ — Größerer Haushalt",
      phone: "Telefonnummer",
      cancel: "Abbrechen",
      confirmApply: "Bestätigen & Bewerben →",
      applicationSentTitle: "Antrag gesendet!",
      applicationSentDescription: "Wir werden uns in Kürze bei Ihnen melden.",
      done: "Fertig",
      perMonth: "/Monat"
    },
    howItWorks: {
      eyebrow: 'Unser Ansatz',
      title: 'Versicherung ist ein Gespräch, kein Formular',
      description:
        'Im Gegensatz zu Online-Plattformen setzt COLOS auf den persönlichen Kontakt. Jede Situation ist einzigartig — Ihr Berater nimmt sich Zeit, Ihnen zuzuhören, bevor er Sie berät.',
      cta: 'Berater treffen',
      imageAlt: 'Gespräch mit einem COLOS-Berater in einem modernen Büro',
      satisfactionLabel: 'Kundenzufriedenheit',
      steps: [
        {
          number: '01',
          title: 'Terminvereinbarung',
          description:
            'Kontaktieren Sie uns per Telefon, E-Mail oder über das Formular. Wir bieten Ihnen innerhalb von 24 Stunden einen Termin an.',
        },
        {
          number: '02',
          title: 'Persönliches Gespräch',
          description:
            'Ein zertifizierter Berater trifft Sie — persönlich oder per Video — um Ihre Situation, Bedürfnisse und Ihr Budget zu verstehen.',
        },
        {
          number: '03',
          title: 'Analyse & Empfehlungen',
          description:
            'Wir analysieren alle Angebote auf dem Markt und präsentieren Ihnen eine klare, ehrliche Auswahl, ohne Fachjargon oder Druck.',
        },
        {
          number: '04',
          title: 'Umfassende Betreuung',
          description:
            'Wir kümmern uns um die administrativen Schritte — Kündigung, Anmeldung, Nachverfolgung — bis Ihr neuer Versicherungsschutz aktiv ist.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Wir arbeiten mit den führenden Versicherungsgesellschaften zusammen:',
      coverageTypes: [
        { label: 'Grundversicherung', sub: 'LAMal / KVG' },
        { label: 'Zusatzversicherung', sub: 'LCA / VVG' },
        { label: 'Lebensversicherung', sub: '2. & 3. Säule' },
        { label: 'Hausratversicherung', sub: 'Haftpflicht & Hausrat' },
        { label: 'Autoversicherung', sub: 'Haftpflicht & Kasko' },
        { label: 'Reiseversicherung', sub: 'Assistance' },
      ],
    },
    whyColos: {
      eyebrow: 'Warum COLOS',
      title: 'Was uns von anderen unterscheidet',
      description:
        'In einem Markt voller automatisierter Vergleichsportale haben wir uns für den umgekehrten Weg entschieden: zurück zum Wesentlichen.',
      values: [
        {
          number: '01',
          title: 'Vollständige Unabhängigkeit',
          body: 'Wir sind an keinen Versicherer gebunden. Unsere Empfehlungen basieren ausschließlich auf Ihrem Interesse — niemals auf einer bevorzugten Provision.',
        },
        {
          number: '02',
          title: 'Menschliche Beratung, nicht algorithmisch',
          body: 'Ein zertifizierter Berater prüft Ihre Unterlagen. Kein Chatbot ersetzt die Nuancen eines echten Gesprächs.',
        },
        {
          number: '03',
          title: 'Absolute Transparenz',
          body: 'Unsere Honorare werden von der FINMA reguliert. Sie wissen genau, wie wir vergütet werden, bevor Sie irgendetwas unterschreiben.',
        },
        {
          number: '04',
          title: 'Langfristige Betreuung',
          body: 'Ihr Berater kontaktiert Sie jedes Jahr vor der Kündigungsfrist. Wir verschwinden nicht nach der Unterschrift.',
        },
      ],
      metrics: [
        { value: '10 000+', label: 'Betreute Kunden' },
        { value: '15 Jahre', label: 'Erfahrung in der Schweiz' },
        { value: 'CHF 820', label: 'Durchschnittliche Ersparnis / Jahr' },
        { value: '98 %', label: 'Zufriedenheitsrate' },
      ],
    },
    testimonialsSection: {
      eyebrow: 'Kundenstimmen',
      title: 'Was unsere Kunden sagen',
      ratingSuffix: 'von 5 · 2 400+ Bewertungen',
      starsLabel: 'Sterne von 5',
      items: [
        {
          name: 'Marie-Claire Dubois',
          location: 'Genf',
          since: 'Kundin seit 2021',
          initials: 'MD',
          rating: 5,
          text: 'Sophie hat sich die Zeit genommen, unsere familiäre Situation zu verstehen, bevor irgendetwas unternommen wurde. Sie hat uns CHF 1\'080 pro Jahr gespart — und vor allem hat sie uns genau erklärt, was wir da unterschreiben.',
        },
        {
          name: 'Thomas Müller',
          location: 'Zürich',
          since: 'Kunde seit 2020',
          initials: 'TM',
          rating: 5,
          text: 'Ich hatte einen Online-Vergleichsdienst ausprobiert, aber nichts verstanden. Marc hat mich innerhalb von 48 Stunden empfangen, und innerhalb einer Stunde war alles klar. Ein Service auf einem anderen Niveau.',
        },
        {
          name: 'Fatima Al-Rashid',
          location: 'Lausanne',
          since: 'Kundin seit 2022',
          initials: 'FA',
          rating: 5,
          text: 'Als Neuling in der Schweiz war mir das System völlig fremd. Lena hat alles mit bemerkenswerter Geduld erklärt. Heute empfehle ich COLOS jedem Expat, den ich treffe.',
        },
        {
          name: 'Jean-François Perret',
          location: 'Freiburg',
          since: 'Kunde seit 2019',
          initials: 'JP',
          rating: 5,
          text: 'Fünf Jahre Treue, und bei jeder Erneuerung kontaktiert mich mein Berater, bevor ich überhaupt daran denke. Das ist echter Maklerservice.',
        },
        {
          name: 'Claudia Bernasconi',
          location: 'Lugano',
          since: 'Kundin seit 2023',
          initials: 'CB',
          rating: 5,
          text: 'Die Beratung erfolgte per Video, was sehr praktisch war. In weniger als zwei Stunden war alles erledigt — Kündigung der alten Police, Abschluss der neuen. Tadellos.',
        },
        {
          name: 'Daniel Wyss',
          location: 'Bern',
          since: 'Kunde seit 2018',
          initials: 'DW',
          rating: 5,
          text: 'Ich bin von Anfang an Kunde. Die Beratungsqualität ist nie gesunken. Das ist selten in dieser Branche.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufig gestellte Fragen',
      title: 'Alles, was Sie wissen möchten',
      footerText: 'Noch eine Frage? Unser Team beantwortet sie Ihnen persönlich.',
      footerCta: 'Berater kontaktieren',
      items: [
        {
          question: 'Sind die Dienstleistungen von COLOS kostenpflichtig?',
          answer:
            'Nein, unsere Beratung ist für Sie vollkommen kostenlos. COLOS wird von den Versicherern in Form von Provisionen vergütet, die von der FINMA reguliert werden — dies verändert die Prämien, die Sie zahlen, in keiner Weise, da diese gesetzlich festgelegt sind.',
        },
        {
          question: 'Wie läuft eine Beratung ab?',
          answer:
            'Die erste Beratung dauert etwa 60 bis 90 Minuten. Sie kann persönlich in einem unserer Büros, per Videokonferenz oder telefonisch stattfinden. Ihr Berater analysiert Ihre aktuelle Situation und präsentiert Ihnen klare Empfehlungen.',
        },
        {
          question: 'Wann kann man die Krankenversicherung in der Schweiz wechseln?',
          answer:
            'Die Grundversicherung (LAMal/KVG) kann einmal jährlich zum 30. November für einen Wechsel per 1. Januar gekündigt werden. Bei einer von Ihrem Versicherer angekündigten Prämienerhöhung gilt ein außerordentliches Kündigungsrecht.',
        },
        {
          question: 'Kümmern Sie sich auch um Zusatzversicherungen?',
          answer:
            'Ja. Wir decken alle Zusatzversicherungen ab (Zahn, ambulant, halbprivate oder private Spitalversicherung, Alternativmedizin usw.) sowie Lebens-, Hausrat-, Fahrzeug- und Reiseversicherungen.',
        },
        {
          question: 'Kann ich mich beraten lassen, wenn ich gerade erst in die Schweiz gekommen bin?',
          answer:
            'Absolut. Neuankömmlinge haben 3 Monate Zeit, um sich einer Krankenkasse anzuschließen. Unsere Beraterin Lena ist speziell darauf geschult, Expats und Personen zu begleiten, die das Schweizer System neu entdecken.',
        },
        {
          question: 'In welchen Sprachen kann man beraten werden?',
          answer:
            'Unser Team berät auf Französisch, Deutsch, Englisch und Italienisch. Wir decken die gesamte Romandie, Deutschschweiz und das Tessin ab.',
        },
        {
          question: 'Was macht COLOS, was Online-Vergleichsportale nicht tun?',
          answer:
            'Online-Vergleichsportale zeigen Zahlen an. COLOS erklärt Ihnen, was diese Zahlen für Ihr Leben bedeuten. Ein Berater analysiert Ihre Gesundheitsgewohnheiten, Ihre Vorgeschichte, Ihre Familienpläne und hilft Ihnen, eine durchdachte Wahl zu treffen — nicht nur basierend auf dem Preis.',
        },
      ],
    },
    footerSection: {
      heading: 'Nehmen wir uns Zeit für ein Gespräch',
      description:
        'Kein Online-Fragebogen ersetzt ein echtes Gespräch. Vereinbaren Sie Ihre kostenlose Beratung — persönlich, telefonisch oder per Video.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      officeLabel: 'Büro',
      officeValue: 'Sitz - Evionnaz',
      officeSalesValue: 'Verkaufsbüro - Rue de Lausanne 75, 1020 Renens',
      formLabel: 'Kontaktformular',
      fullNameLabel: 'Vollständiger Name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Telefon',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'E-Mail',
      emailFieldPlaceholder: 'marie@beispiel.ch',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Beschreiben Sie Ihre Situation oder stellen Sie Ihre Fragen...',
      submitButton: 'Anfrage senden',
      responseGuarantee: 'Antwort garantiert innerhalb von 24 Werkstunden',
      sentTitle: 'Nachricht erhalten',
      sentDescription: 'Ein Berater wird Sie innerhalb von 24 Stunden kontaktieren.',
      linkCategories: { services: 'Dienstleistungen', company: 'Unternehmen', legal: 'Rechtliches' },
      serviceLinks: [
        { label: 'Krankenversicherung', href: '/services/assurance-sante' },
        { label: 'Lebensversicherung', href: '/services/assurance-vie' },
        { label: 'Hausratversicherung', href: '/services/assurance-habitation' },
        { label: 'Autoversicherung', href: '/services/assurance-voiture' },
        { label: 'Reiseversicherung', href: '/services/assurance-voyage' },
      ],
      companyLinks: [
        { label: 'Über uns', href: '/about' },
        { label: 'Blog', href: '/blog' },
      ],
      legalLinks: [
        { label: 'Datenschutzrichtlinie', href: '/privacy' },
        { label: 'Impressum', href: '/impressum' },
      ],
      brandDescription:
        'Unabhängiger, FINMA-zertifizierter Versicherungsmakler. Seit 2023 im Dienst von Privatpersonen, Familien und Unternehmen in der Schweiz.',
      copyright: '© 2025 COLOS SA. Alle Rechte vorbehalten.',
      finma: "FINMA-Registrierungsnummer: F01459929.",
      finmaLabel: "FINMA-Registrierungsnummer",
      referralSource: "Quelle der Empfehlung",
      referralOptions: {
        select: 'Wählen Sie eine Option',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Webseite',
        friend: 'Freund/in',
        company: 'Unternehmen',
        other: 'Andere',
      },
    },
    about: {
      eyebrow: 'ENTDECKEN SIE IHRE BESTEN ANGEBOTE',
      titlePrefix: 'Maximieren Sie Ihre Ersparnisse,',
      titleHighlight: 'minimieren Sie Ihren Stress!',
      paragraphs: [
        'COLOS schließt die Lücke zwischen Kunden und Versicherungsgesellschaften. Egal ob Sie Schutz für sich selbst oder Ihre Familie suchen, wir helfen Ihnen, die besten Angebote für Ihre Bedürfnisse zu finden.',
        'Unser Expertenteam begleitet Sie bei jedem Schritt, von der Auswahl der Leistung bis zur Schadenregulierung, damit Sie sorgenfrei leben können.',
      ],
      highlights: ['Umfassender Schutz', 'Wettbewerbsfähige Tarife', '24/7 Service', 'Zertifizierte Experten'],
      cta: 'Entdecken Sie Ihre besten Angebote',
      imageAlt: 'COLOS Team in einem modernen Büro bei einer Besprechung',
    },
    services: {
      headerLabel: 'UNSERE DIENSTLEISTUNGEN',
      title: 'beste',
      subtitle: 'Entdecken Sie maßgeschneiderte Versicherungslösungen für das Leben in der Schweiz.',
      description: 'Vollständige Versicherungslösungen für jede Phase Ihres Lebens in der Schweiz.',
      readMore: 'Mehr erfahren',
      contactCardTitle: 'Ihr Schutz ist unsere Priorität',
      contactButton: 'Kontaktieren Sie uns',
      items: [
        {
          id: 'sante',
          title: 'Krankenversicherung',
          description: 'Wenn Sie in die Schweiz kommen, haben Sie drei Monate Zeit, eine Krankenversicherung zu wählen.',
          href: '/contact',
        },
        {
          id: 'vie',
          title: 'Lebensversicherung',
          description:
            'Entdecken Sie, wie die dritte Säule Ihre Altersvorsorge sichern und steuerliche Vorteile bieten kann.',
          href: '/contact',
        },
        {
          id: 'juridique',
          title: 'Rechtsschutzversicherung',
          description:
            'Stellen Sie sich vor, Sie hätten jederzeit einen Anwalt an Ihrer Seite, ohne sich um die Kosten sorgen zu müssen.',
          href: '/contact',
        },
        {
          id: 'habitation',
          title: 'Hausratversicherung',
          description: 'Schützen Sie, was Ihnen am wichtigsten ist, mit unserer maßgeschneiderten Hausratabsicherung.',
          href: '/contact',
        },
        {
          id: 'voyage',
          title: 'Reiseversicherung',
          description:
            'Reisen Sie beruhigt. Selbst die am meisten erwarteten Reisen können unerwartete Probleme wie verlorenes Gepäck oder medizinische Notfälle erleben.',
          href: '/contact',
        },
        {
          id: 'animaux',
          title: 'Haustierversicherung',
          description:
            'Jedes Tier bringt Freude in unser Leben, egal ob gefiedert, beschuppt oder pelzig.',
          href: '/contact',
        },
        {
          id: 'voiture',
          title: 'Auto-Versicherung',
          description:
            'Schützen Sie, was wichtig ist, mit einer Versicherung für Unfälle, Diebstahl und andere Überraschungen.',
          href: '/contact',
        },
      ],
    },
    whyUs: {
      headingPrefix: 'Warum uns',
      headingHighlight: 'wählen?',
      description:
        'Wir bieten den besten Schutz zum besten Preis, mit persönlichem und freundlichem Service.',
      reasons: [
        {
          number: '1',
          title: 'Umfassende Deckungsoptionen',
          description:
            'Unsere Versicherungen bieten eine breite Palette von Deckungsoptionen, um Ihre individuellen Bedürfnisse zu erfüllen.',
        },
        {
          number: '2',
          title: 'Wettbewerbsfähige Preise und Rabatte',
          description:
            'Wir wissen, wie wichtig Erschwinglichkeit ohne Qualitätsverlust ist. Unsere Tarife bieten ein ausgezeichnetes Preis-Leistungs-Verhältnis.',
        },
        {
          number: '3',
          title: 'Hervorragender Kundenservice',
          description:
            'Wir glauben an dauerhafte Kundenbeziehungen und unser Service zeigt, dass wir bei jedem Schritt für Sie da sind.',
        },
      ],
      testimonialsHeading: 'Kundenstimmen',
      testimonialsDescription: 'Was unsere Kunden über uns sagen.',
      testimonials: [
        {
          name: 'Marie Dubois',
          role: 'Kundin seit 2019',
          quote:
            'COLOS hat mir absolute Ruhe gegeben. Ihr Kundenservice ist hervorragend und die Preise sind in der Schweiz wirklich wettbewerbsfähig.',
          rating: 5,
          initials: 'MD',
        },
        {
          name: 'Thomas Müller',
          role: 'Kunde seit 2021',
          quote:
            'Als Expat in der Schweiz war es schwierig, die richtige Versicherung zu finden. COLOS hat es einfach gemacht – sehr empfehlenswert!',
          rating: 5,
          initials: 'TM',
        },
        {
          name: 'Sofia Bernardi',
          role: 'Kundin seit 2020',
          quote:
            'Die Haustierversicherung von COLOS ist perfekt für meine Katze. Schnelle Rückerstattung und ein stets aufmerksames Support-Team.',
          rating: 5,
          initials: 'SB',
        },
      ],
      metrics: [
        {
            label: 'Metrics',
            value: 'Metrics',
        }
      ]
    },
    blog: {
      headerLabel: 'UNSER BLOG',
      headingPrefix: 'Neuigkeiten &',
      headingHighlight: 'Updates',
      headingSuffix: '',
      subtitle: 'Nützliche Versicherungstipps, Nachrichten und Einblicke in das Leben in der Schweiz.',
      heroTitlePrefix: 'Der',
      heroTitleHighlight: 'Blog',
      heroTitleSuffix: 'Versicherung Schweiz',
      heroSubtitle:
        'Expertenrat, praktische Leitfäden und Neuigkeiten zu Kranken-, Lebens-, Hausrat- und Reiseversicherungen in der Schweiz.',
      posts: [
        {
          id: 1,
          title: 'So wechseln Sie Ihre Schweizer Krankenversicherung vor der Novemberfrist',
          excerpt:
            'Jedes Jahr können Schweizer Einwohner Hunderte von Franken sparen, indem sie vor dem 30. November die Krankenkasse wechseln. Hier ist Ihr vollständiger Leitfaden.',
          image: '/images/blog-family.webp',
          date: '12. Nov 2025',
          category: 'Krankenversicherung',
          readTime: '5 Min',
          href: '/services/assurance-maladie',
        },
        {
          id: 2,
          title: 'Franchise erklärt: Welche Franchise passt zu Ihnen?',
          excerpt:
            'Die Wahl der richtigen Franchise kann Ihre monatliche Prämie erheblich verändern. Wir erklären die Berechnung für jede Lebenssituation.',
          image: '/images/blog-home.webp',
          date: '28. Okt 2025',
          category: 'Ratgeber',
          readTime: '7 Min',
          href: '/services/assurance-maladie',
        },
        {
          id: 3,
          title: 'Krankenversicherung in der Schweiz für Expats: Alles, was Sie wissen müssen',
          excerpt:
            'Neu in der Schweiz? Sie haben 3 Monate Zeit, um eine Krankenkasse zu wählen. Wir erklären die Regeln, Kosten und besten Optionen für Expats.',
          image: '/images/blog-travel.webp',
          date: '15. Okt 2025',
          category: 'Expats',
          readTime: '9 Min',
          href: '/services/assurance-maladie',
        },
      ],
      viewAll: 'Alle Beiträge anzeigen',
      readArticle: 'Artikel lesen',
      readTimeSuffix: 'Lesezeit',
    },
    contact: {
      subtitle: 'Kontaktieren Sie unser Expertenteam für schnelle und persönliche Unterstützung.',
    },
    footer: {
      serviceLinks: [
        { label: 'Krankenversicherung', href: '/services/assurance-sante' },
        { label: 'Lebensversicherung', href: '/services/assurance-vie' },
        { label: 'Rechtsschutzversicherung', href: '/services/assurance-protection-juridique' },
        { label: 'Hausratversicherung', href: '/services/assurance-habitation' },
        { label: 'Reiseversicherung', href: '/services/assurance-voyage' },
        { label: 'Haustierversicherung', href: '/services/assurance-animaux' },
      ],
      newsletterHeading: 'Abonnieren',
      newsletterDescription: 'Abonnieren Sie unseren Newsletter für Angebote und Neuigkeiten.',
      newsletterSuccess: 'Vielen Dank! Sie sind nun abonniert.',
      firstNamePlaceholder: 'Vorname',
      lastNamePlaceholder: 'Nachname',
      emailPlaceholder: 'E-Mail',
      phonePlaceholder: 'Telefon',
      subscribeButton: 'Abonnieren',
      copyright: '© 2024 Alle Rechte vorbehalten von Fron Agency',
      legalLinks: [
        { label: 'Impressum', href: '/impressum' },
        { label: 'Datenschutz', href: '/privacy' },
      ],
      address: '1902 Evionnaz',
      phone: '+41 21 552 60 22',
      email: 'info@colos.ch',
      fullName: 'Vollständiger Name',
      referralSource: 'Quelle der Empfehlung',
      referralOptions: {
        select: 'Wählen Sie eine Option',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Webseite',
        friend: 'Freund/in',
        company: 'Unternehmen',
        other: 'Andere',
      },
      subject: 'Betreff',
      message: 'Nachricht',
      emailInputLabel: 'Ihre E-Mail-Adresse',
      phoneInputLabel: 'Ihre Telefonnummer',
      send: 'Senden',
      addressInfo: 'Adresse',
    },
    privacyPage: {
      backLabel: '← Zurück',
      title: 'Datenschutzrichtlinie',
      lastUpdated: 'Letzte Aktualisierung: Juli 2026',
      sections: [
        {
          heading: '1. Verantwortlicher für die Datenverarbeitung',
          body: [
            'Der Verantwortliche für die Verarbeitung der über diese Website erhobenen personenbezogenen Daten ist:',
            'COLOS SA\n1902 Evionnaz, Schweiz\ninfo@colos.ch',
          ],
        },
        {
          heading: '2. Erhobene Daten',
          body: [
            'Wir erheben folgende Daten, wenn Sie unser Kontakt- oder Newsletter-Formular ausfüllen: Vor- und Nachname, E-Mail-Adresse, Telefonnummer (optional).',
            'Wir erheben zudem anonymisierte Navigationsdaten (besuchte Seiten, Verweildauer) zu statistischen Zwecken.',
          ],
        },
        {
          heading: '3. Zwecke der Verarbeitung',
          body: [
            'Ihre Daten werden verwendet, um auf Ihre Kontakt- oder Informationsanfragen zu antworten, Ihnen unseren Newsletter zuzusenden (mit Ihrer Einwilligung) und unsere Dienstleistungen sowie die Nutzererfahrung zu verbessern.',
          ],
        },
        {
          heading: '4. Rechtsgrundlage',
          body: [
            'Die Verarbeitung beruht auf Ihrer ausdrücklichen Einwilligung (Art. 6 revDSG), die bei Absenden des Formulars erteilt wird. Sie können diese Einwilligung jederzeit widerrufen, indem Sie uns kontaktieren.',
          ],
        },
        {
          heading: '5. Aufbewahrung der Daten',
          body: [
            'Ihre Daten werden so lange aufbewahrt, wie es für die oben genannten Zwecke erforderlich ist, höchstens jedoch 3 Jahre nach Ihrem letzten Kontakt mit uns, sofern keine gesetzliche Verpflichtung entgegensteht.',
          ],
        },
        {
          heading: '6. Weitergabe von Daten',
          body: [
            'Wir verkaufen Ihre personenbezogenen Daten nicht. Sie können im strikten Rahmen der Erbringung unserer Dienstleistungen an technische Dienstleister (Hosting, E-Mail-Versand) weitergegeben werden, die einer Vertraulichkeitsvereinbarung unterliegen. Ohne angemessene Garantien erfolgt keine Übermittlung ausserhalb der Schweiz oder des Europäischen Wirtschaftsraums.',
          ],
        },
        {
          heading: '7. Ihre Rechte',
          body: [
            'Gemäss dem revidierten Bundesgesetz über den Datenschutz (revDSG) haben Sie folgende Rechte: Recht auf Zugang zu Ihren Daten, Recht auf Berichtigung bei Unrichtigkeit, Recht auf Löschung Ihrer Daten, Recht auf Datenübertragbarkeit, Widerspruchsrecht gegen die Verarbeitung.',
            'Um diese Rechte auszuüben, kontaktieren Sie uns unter info@colos.ch.',
          ],
        },
        {
          heading: '8. Cookies',
          body: [
            'Diese Website kann technische Cookies verwenden, die für ihr ordnungsgemässes Funktionieren notwendig sind. Ohne Ihre vorherige Einwilligung werden keine Werbe- oder Tracking-Cookies Dritter verwendet.',
          ],
        },
        {
          heading: '9. Sicherheit',
          body: [
            'Wir setzen angemessene technische und organisatorische Massnahmen um, um Ihre Daten vor unbefugtem Zugriff, Verlust oder Offenlegung zu schützen.',
          ],
        },
        {
          heading: '10. Änderungen',
          body: [
            'Wir behalten uns das Recht vor, diese Richtlinie jederzeit zu ändern. Massgeblich ist die auf dieser Seite veröffentlichte Version mit dem oben angegebenen Aktualisierungsdatum.',
          ],
        },
      ],
    },
    impressumPage: {
      backLabel: '← Zurück',
      title: 'Impressum',
      subtitle: 'Rechtliche Hinweise',
      siteOwnerHeading: 'Verantwortlich für die Website',
      hqLabel: 'Sitz: 1902 Evionnaz',
      salesOfficeLabel: 'Verkaufsbüro: Rue de Lausanne 75, 1020 Renens',
      countryLabel: 'Schweiz',
      contactHeading: 'Kontakt',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      legalIdHeading: 'Rechtliche Angaben',
      legalFormLabel: 'Rechtsform',
      legalForm: 'Aktiengesellschaft (AG)',
      uidLabel: 'UID-Nummer',
      finmaRegistryLabel: 'FINMA-Register',
      supervisoryHeading: 'Aufsichtsbehörde',
      supervisoryBody:
        'COLOS SA ist bei der FINMA (Eidgenössische Finanzmarktaufsicht) als Versicherungsvermittler registriert.',
      supervisoryAddress: 'FINMA, Laupenstrasse 27, 3003 Bern',
      liabilityHeading: 'Haftungsbeschränkung',
      liabilityBody:
        'Die auf dieser Website veröffentlichten Informationen dienen ausschliesslich zu Informationszwecken. COLOS SA bemüht sich um deren Richtigkeit, kann jedoch das Fehlen von Fehlern oder Auslassungen nicht garantieren. COLOS SA übernimmt keine Haftung für direkte oder indirekte Schäden, die aus der Nutzung dieser Website entstehen.',
      ipHeading: 'Geistiges Eigentum',
      ipBody:
        'Sämtliche Inhalte dieser Website (Texte, Bilder, Logos, Grafiken) sind Eigentum der COLOS SA oder werden mit Erlaubnis ihrer Rechteinhaber verwendet. Jede Vervielfältigung, auch auszugsweise, ist ohne vorherige schriftliche Zustimmung untersagt.',
      lawHeading: 'Anwendbares Recht',
      lawBody:
        'Diese Website unterliegt schweizerischem Recht. Bei Streitigkeiten sind die Gerichte des Kantons Wallis zuständig.',
    },
    servicesPage: {
      heroTitlePrefix: 'Unsere',
      heroTitleHighlight: 'Versicherungen',
      heroTitleSuffix: 'in der Schweiz',
      heroSubtitle:
        'Kranken-, Lebens-, Auto-, Hausrat-, Reise-, Rechtsschutz- und Tierversicherung. Massgeschneiderte Lösungen, kostenlose Offerte, Antwort innerhalb von 24 Std.',
    },
    savingsCalculator: {
      eyebrow: 'Sparrechner',
      headingPrefix: 'Erfahren Sie, wie viel Sie',
      headingHighlight: 'heute sparen könnten',
      subtitle:
        'Passen Sie Ihr Profil unten an und sehen Sie sofort die geschätzten Einsparungen basierend auf echten Schweizer Prämiendaten.',
      ageLabel: 'Ihr Alter',
      deductibleLabel: 'Jährliche Franchise (CHF)',
      comparisonLabel: 'Vergleich der monatlichen Prämien',
      bestOffer: 'Bestes Angebot',
      marketAvg: 'Marktdurchschnitt',
      mostExpensive: 'Am teuersten',
      yearlySavings: 'Mögliche jährliche Einsparungen',
      vsMarketAverage: 'vs. Marktdurchschnitt',
      bestMonthly: 'Bester Monatstarif',
      bestYearly: 'Bester Jahrestarif',
      claimSavings: 'Diese Einsparungen sichern',
      disclaimer:
        '* Schätzungen basierend auf Prämiendaten 2025. Die tatsächlichen Prämien variieren je nach Kanton und Versicherer.',
    },
  },
}

export default translations
