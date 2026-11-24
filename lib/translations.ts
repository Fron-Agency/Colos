import { italian } from './italian'
import type { Language } from './localized-routes'
export { languages, type Language } from './localized-routes'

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
    language: string
    openMenu: string
    closeMenu: string
  }
  hero: {
    broker: string
    titlePrefix: string
    titleHighlight: string
    titleSuffix: string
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
  calculatorWizard: {
    title: string
    stepCounter: string
    next: string
    back: string
    submit: string
    submitting: string
    trustLine: string
    savingsPreview: string
    savingsPerYear: string
    bestChoice: string
    perMonth: string
    step0: {
      heading: string
      subtext: string
      postcodeLabel: string
      postcodePlaceholder: string
    }
    step1: {
      birthYearLabel: string
      birthYearPlaceholder: string
    }
    step2: {
      heading: string
      subtext: string
      insurerLabel: string
      loadingInsurers: string
      insurerPlaceholder: string
      modelLabel: string
      modelHausarzt: string
      modelHausarztDesc: string
      modelStandard: string
      modelStandardDesc: string
      modelHmo: string
      modelHmoDesc: string
      modelTelmed: string
      modelTelmedDesc: string
      resultsHeading: string
      rowsCount: string
      findCheapest: string
      selectAnyOption: string
      selectOption: string
      selectedChoice: string
      continueWithOffer: string
      actionColumn: string
      insurerColumn: string
      modelColumn: string
      monthlyGroup: string
      monthlyTotalColumn: string
      yearlyGroup: string
      premiumColumn: string
      rebateColumn: string
      totalColumn: string
      previousPage: string
      nextPage: string
      pageOf: string
    }
    step3: {
      franchiseLabel: string
      loadingPremiums: string
    }
    step4: {
      heading: string
      firstNameLabel: string
      firstNamePlaceholder: string
      lastNameLabel: string
      lastNamePlaceholder: string
      phoneLabel: string
      phonePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      privacyNote: string
    }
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
    detail: string
    cta: string
    imageAlt: string
    photoTitle: string
    photoDescription: string
    steps: Array<{ number: string; title: string; description: string }>
  }
  insurerLogos: {
    tagline: string
    eyebrow: string
    title: string
    description: string
    linkLabel: string
    cta: string
    coverageTypes: Array<{ id: string; label: string; sub: string; href: string }>
  }
  whyColos: {
    eyebrow: string
    title: string
    description: string
    cta: string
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
  trustSection: {
    eyebrow: string
    title: string
    description: string
    cards: Array<{ title: string; description: string; label: string; href: string }>
  }
  faqSection: {
    eyebrow: string
    title: string
    description: string
    footerText: string
    footerCta: string
    items: Array<{ question: string; answer: string; link?: { label: string; href: string } }>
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
    formDescription: string
    insuranceLabel: string
    insurancePlaceholder: string
    otherInsurance: string
    formNote: string
    errorMessage: string
    sendingLabel: string
    finmaLinkLabel: string
    finmaLink: string
    fullNameLabel: string
    fullNamePlaceholder: string
    phoneFieldLabel: string
    phoneFieldPlaceholder: string
    emailFieldLabel: string
    emailFieldPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submitButton: string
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

const translations: Record<Exclude<Language, 'it'>, Translation> = {
  fr: {
    navigation: {
      home: 'ACCUEIL',
      about: 'À PROPOS',
      services: 'NOS ASSURANCES',
      blog: 'BLOG',
      contact: 'CONTACT',
      signup: 'Inscrivez-vous maintenant',
      calculator: 'CALCULATEUR',
      startComparison: 'Commencer la comparaison',
      language: 'Langue du site',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      broker: 'Courtier en assurances · Suisse',
      titlePrefix: 'Courtier en assurances en Suisse :',
      titleHighlight: 'parlons',
      titleSuffix: 'de vos besoins.',
      description: 'Une prime qui augmente. Un nouveau véhicule. Un déménagement. Une famille qui s’agrandit. Nos besoins changent, mais nos contrats d’assurance ne suivent pas toujours. COLOS SA vous accompagne dans l’examen de vos assurances en Suisse. Pas besoin de tout connaître avant de poser votre question.',
      primaryCta: 'Découvrir nos assurances',
      secondaryCta: 'Demander un conseil',
      startComparision: 'Commencer la comparaison',
      stats: [
        {
          value: '7',
          label: 'Domaines d’assurance',
        },
        {
          value: '2',
          label: 'Implantations en Suisse',
        },
        {
          value: 'COLOS SA',
          label: 'Société basée en Suisse',
        },
      ],
      scrollIndicator: 'Défiler',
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
    calculatorWizard: {
      title: "Comparateur d’assurances maladie",
      stepCounter: "Étape {step} sur {total}",
      next: "Continuer",
      back: "Retour",
      submit: "Envoyer ma demande",
      submitting: "Envoi en cours...",
      trustLine: "Vos données sont traitées de manière confidentielle.",
      savingsPreview: "Économies estimées",
      savingsPerYear: "par an",
      bestChoice: "Meilleur choix",
      perMonth: "par mois",
      step0: {
        heading: "Commençons par votre lieu de résidence",
        subtext: "Indiquez votre code postal, votre année de naissance et votre assurance actuelle.",
        postcodeLabel: "Code postal / localité",
        postcodePlaceholder: "Ex. 1000",
      },
      step1: {
        birthYearLabel: "Année de naissance",
        birthYearPlaceholder: "AAAA",
      },
      step2: {
        heading: "Comparez vos primes",
        subtext: "Choisissez votre franchise, trouvez la prime la moins chère parmi les résultats, puis indiquez vos coordonnées.",
        insurerLabel: "Votre assurance actuelle",
        loadingInsurers: "Chargement des assureurs...",
        insurerPlaceholder: "Choisissez un assureur",
        modelLabel: "Modèle d’assurance",
        modelHausarzt: "Médecin de famille",
        modelHausarztDesc: "Modèle avec médecin de famille",
        modelStandard: "Standard",
        modelStandardDesc: "Libre choix du médecin",
        modelHmo: "HMO",
        modelHmoDesc: "Réseau de médecins HMO",
        modelTelmed: "Télémédecine",
        modelTelmedDesc: "Conseil médical par téléphone",
        resultsHeading: "Toutes les primes retournées",
        rowsCount: "résultats",
        findCheapest: "Trouver la prime la moins chère",
        selectAnyOption: "Sélectionnez une ligne pour choisir cette prime.",
        selectOption: "Choisir cette prime",
        selectedChoice: "Votre choix",
        continueWithOffer: "Continuer avec cette offre",
        actionColumn: "Action",
        insurerColumn: "Assureur",
        modelColumn: "Modèle",
        monthlyGroup: "Par mois",
        monthlyTotalColumn: "Total mensuel",
        yearlyGroup: "Par an",
        premiumColumn: "Prime",
        rebateColumn: "Rabais",
        totalColumn: "Total",
        previousPage: "Précédent",
        nextPage: "Suivant",
        pageOf: "Page",
      },
      step3: {
        franchiseLabel: "Franchise annuelle",
        loadingPremiums: "Calcul des primes...",
      },
      step4: {
        heading: "Recevez votre offre personnalisée",
        firstNameLabel: "Prénom",
        firstNamePlaceholder: "Votre prénom",
        lastNameLabel: "Nom",
        lastNamePlaceholder: "Votre nom",
        phoneLabel: "Téléphone",
        phonePlaceholder: "+41 79 000 00 00",
        emailLabel: "E-mail",
        emailPlaceholder: "vous@exemple.ch",
        privacyNote: "Vos données sont utilisées uniquement pour traiter votre demande.",
      },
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
      title: 'Une question sur vos assurances ? Commençons par là.',
      description: 'Un courtier en assurances peut vous accompagner dans l’analyse de vos besoins et dans l’examen de différentes solutions. Cela ne signifie pas que chaque courtier compare automatiquement toutes les compagnies du marché suisse : vous pouvez demander quels assureurs sont pris en considération, comment la comparaison est réalisée et comment l’intermédiaire est rémunéré.',
      detail: 'Et si votre assurance actuelle vous convient déjà ? Il n’est pas nécessaire de changer de contrat simplement parce qu’une autre offre existe. Votre objectif reste le même : choisir une assurance que vous comprenez et qui répond à vos besoins.',
      cta: 'Faire le point sur mes assurances',
      imageAlt: 'Entretien de conseil en assurances',
      photoTitle: 'Un échange personnalisé',
      photoDescription: 'Pour mieux comprendre vos options',
      steps: [
        {
          number: '01',
          title: '« Je paie trop cher. »',
          description: 'Votre assurance maladie, voiture ou ménage coûte davantage qu’avant. Vous aimeriez savoir si vos garanties restent adaptées et s’il existe d’autres possibilités à examiner.',
        },
        {
          number: '02',
          title: '« Je ne comprends pas exactement ce que couvre mon contrat. »',
          description: 'Franchise, exclusions, plafonds, délais de résiliation : les conditions d’assurance ne sont pas toujours faciles à lire. Nous pouvons discuter des points que vous souhaitez clarifier.',
        },
        {
          number: '03',
          title: '« Ma situation a changé. »',
          description: 'Vous déménagez, achetez une voiture, accueillez un enfant ou commencez une nouvelle étape professionnelle. C’est parfois le bon moment pour revoir certaines couvertures.',
        },
        {
          number: '04',
          title: '« J’ai reçu une offre, mais j’hésite. »',
          description: 'Le prix vous semble intéressant. Pourtant, vous voulez savoir ce qui est réellement compris avant de décider. Une offre mérite d’être examinée au-delà de sa prime.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Acteurs du marché suisse de l’assurance présentés à titre informatif',
      eyebrow: 'Les assurances',
      title: 'Trouvez l’assurance qui vous intéresse',
      description: 'Vous n’avez pas besoin de tout comparer. Commencez par le sujet qui vous concerne aujourd’hui.',
      linkLabel: 'Découvrir',
      cta: 'Poser ma question à COLOS',
      coverageTypes: [
        {
          id: 'basic-health',
          label: 'Assurance maladie',
          sub: 'LAMal et complémentaires',
          href: '/services/assurance-sante',
        },
        {
          id: 'car',
          label: 'Assurance voiture',
          sub: 'RC et casco',
          href: '/services/assurance-voiture',
        },
        {
          id: 'home',
          label: 'Assurance ménage et responsabilité civile',
          sub: 'Biens et tiers',
          href: '/services/assurance-habitation',
        },
        {
          id: 'life',
          label: 'Assurance vie et prévoyance',
          sub: '3e pilier',
          href: '/services/assurance-vie',
        },
        {
          id: 'legal-protection',
          label: 'Protection juridique',
          sub: 'Travail, bail, circulation',
          href: '/services/assurance-protection-juridique',
        },
        {
          id: 'travel',
          label: 'Assurance voyage',
          sub: 'Annulation et assistance',
          href: '/services/assurance-voyage',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Pourquoi COLOS',
      title: 'Ce qui compte vraiment dans un comparatif d’assurances',
      description: 'Une prime plus basse ne signifie pas forcément une meilleure assurance. Avant de changer de contrat, posez-vous ces questions. Un bon comparatif consiste à comprendre ces différences, pas seulement à trouver le montant le plus bas.',
      cta: 'Discuter de mes contrats',
      values: [
        {
          number: '01',
          title: 'Quels risques sont réellement couverts ?',
          body: 'Deux produits qui portent le même nom peuvent offrir des prestations différentes.',
        },
        {
          number: '02',
          title: 'Quelle somme reste à ma charge ?',
          body: 'Une franchise ou un autre montant de participation peut faire une grande différence lors d’un sinistre.',
        },
        {
          number: '03',
          title: 'Quelles situations sont exclues ?',
          body: 'Une assurance peut couvrir certains événements, mais prévoir des exclusions ou des plafonds particuliers.',
        },
        {
          number: '04',
          title: 'Puis-je modifier ou résilier mon contrat ?',
          body: 'Les délais et les conséquences d’une résiliation varient selon le type d’assurance.',
        },
        {
          number: '05',
          title: 'Ai-je déjà une couverture similaire ?',
          body: 'Certains risques peuvent être partiellement assurés par un autre contrat ou une prestation existante.',
        },
      ],
      metrics: [
        {
          value: '7',
          label: 'Catégories de services',
        },
        {
          value: '2',
          label: 'Implantations en Suisse',
        },
        {
          value: 'CH',
          label: 'Société suisse',
        },
        {
          value: '1',
          label: 'Formulaire de contact',
        },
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
    trustSection: {
      eyebrow: 'Confiance et transparence',
      title: 'COLOS SA : un interlocuteur en Suisse',
      description: 'Pour demander un conseil en assurance, il est important de savoir à quelle entreprise vous transmettez vos informations. COLOS SA publie ses coordonnées et ses informations légales, dont le numéro FINMA F01459929. Pour un rendez-vous dans les locaux, contactez l’équipe au préalable.',
      cards: [
        {
          title: 'Une société enregistrée en Suisse',
          description: 'COLOS SA publie ses informations de société et son numéro UID dans les mentions légales.',
          label: 'Voir les mentions légales',
          href: '/impressum',
        },
        {
          title: 'Des coordonnées accessibles',
          description: 'Vous pouvez joindre COLOS par téléphone ou par e-mail et consulter les adresses de son siège et de son bureau de vente.',
          label: 'Voir les coordonnées',
          href: '#contact',
        },
        {
          title: 'Vos données personnelles',
          description: 'La politique de confidentialité explique comment vos données sont utilisées lorsque vous contactez COLOS.',
          label: 'Lire la politique de confidentialité',
          href: '/privacy',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Questions fréquentes',
      title: 'Questions fréquentes avant de contacter un courtier',
      description: 'Des réponses concrètes aux questions que l’on se pose avant de demander un conseil en assurances en Suisse.',
      footerText: 'Vous n’avez pas besoin de décider aujourd’hui. Si vous souhaitez comprendre une garantie, examiner une prime ou vous renseigner sur une nouvelle couverture, envoyez votre demande à COLOS. L’envoi du formulaire est une simple prise de contact.',
      footerCta: 'Demander un conseil en assurances',
      items: [
        {
          question: 'Pourquoi faire appel à un courtier en assurances en Suisse ?',
          answer: 'Un courtier peut vous aider à identifier les questions importantes concernant vos assurances, à comprendre les différences entre certaines couvertures et à examiner les solutions accessibles selon votre situation. Il peut être utile lorsque plusieurs contrats ou conditions doivent être étudiés.',
        },
        {
          question: 'Quelle est la différence entre un courtier indépendant et un agent d’assurance ?',
          answer: 'Un agent lié représente une ou plusieurs entreprises dans le cadre de ses relations de distribution. Un intermédiaire non lié agit sans le même type de rattachement. Son statut, ses relations avec les assureurs et ses modalités de rémunération doivent pouvoir être clarifiés. Pour une entreprise donnée, il convient de vérifier les informations déclarées et les données du registre applicable.',
        },
        {
          question: 'Les conseils d’un courtier sont-ils gratuits ?',
          answer: 'Les modalités dépendent du service et du mode de rémunération. Certains intermédiaires sont rémunérés par des assureurs, tandis que d’autres prestations peuvent entraîner des honoraires. Demandez une explication des éventuels frais et de la rémunération avant de vous engager.',
        },
        {
          question: 'Un courtier peut-il comparer toutes les assurances suisses ?',
          answer: 'Pas nécessairement. Le nombre de compagnies et de produits examinés dépend notamment des relations de distribution, du service proposé et de votre situation. Il est utile de demander sur quel périmètre porte la comparaison.',
        },
        {
          question: 'Dois-je changer d’assurance si je contacte COLOS ?',
          answer: 'Non. Vous pouvez transmettre une demande pour comprendre votre couverture ou discuter de différentes possibilités. Une prise de contact ne résilie pas un contrat et ne vous oblige pas à en souscrire un nouveau.',
        },
        {
          question: 'Puis-je demander un conseil pour plusieurs assurances ?',
          answer: 'Oui. Vous pouvez mentionner plusieurs sujets dans votre message. Par exemple, une assurance maladie, une assurance voiture et une responsabilité civile privée. L’équipe pourra préciser le périmètre de votre demande lors du contact.',
        },
        {
          question: 'Dois-je envoyer mes contrats dès le premier message ?',
          answer: 'Non. Vous pouvez commencer par indiquer le type d’assurance et votre question. Si des documents sont nécessaires par la suite, il convient d’utiliser un moyen de transmission adapté à leur confidentialité.',
        },
        {
          question: 'Peut-on obtenir un devis immédiatement ?',
          answer: 'Le formulaire COLOS ne calcule pas automatiquement un devis. Une éventuelle offre peut nécessiter des renseignements complémentaires et dépend des produits disponibles ainsi que des conditions de souscription.',
        },
        {
          question: 'Comment savoir si mes données sont utilisées correctement ?',
          answer: 'Avant l’envoi, consultez la politique de confidentialité afin de connaître les informations collectées, leur utilisation et les modalités de contact. Vous pouvez également contacter COLOS pour obtenir des précisions.',
          link: {
            label: 'Politique de confidentialité',
            href: '/privacy',
          },
        },
        {
          question: 'Comment demander un conseil à COLOS ?',
          answer: 'Indiquez vos coordonnées et le type d’assurance qui vous intéresse dans le formulaire. L’équipe COLOS pourra ensuite vous contacter afin de préciser votre demande et les prochaines étapes.',
        },
        {
          question: 'Que se passe-t-il après l’envoi de mon formulaire ?',
          answer: 'Votre demande est transmise à COLOS. Un membre de l’équipe pourra prendre contact avec vous pour mieux comprendre votre situation. L’envoi du formulaire ne constitue pas une souscription d’assurance.',
        },
        {
          question: 'Dois-je déjà connaître la compagnie d’assurance que je souhaite ?',
          answer: 'Non. Vous pouvez décrire ce que vous cherchez ou la couverture que vous souhaitez revoir. Il n’est pas nécessaire de choisir un assureur avant de demander un contact.',
        },
        {
          question: 'Puis-je demander une analyse de mes contrats actuels ?',
          answer: 'Oui. Vous pouvez expliquer les assurances dont vous disposez et les points que vous souhaitez vérifier : montant des primes, garanties, franchises, exclusions ou échéances. COLOS pourra vous indiquer les informations nécessaires à l’examen de votre dossier.',
        },
        {
          question: 'Quelle différence existe-t-il entre l’assurance de base LAMal et les complémentaires ?',
          answer: 'L’assurance-maladie obligatoire (LAMal) fournit les prestations prévues par la loi. Les assurances complémentaires sont facultatives et leurs prestations, conditions d’admission et exclusions varient selon les contrats. Elles doivent être examinées séparément.',
        },
        {
          question: 'Quand peut-on changer de caisse-maladie en Suisse ?',
          answer: 'Pour un changement de l’assurance de base au 1er janvier, la résiliation doit généralement être reçue par l’assureur actuel au plus tard le 30 novembre. Des conditions particulières peuvent s’appliquer. Consultez les informations officielles de l’Office fédéral de la santé publique (OFSP) avant d’envoyer votre résiliation.',
          link: {
            label: 'Consulter l’OFSP',
            href: 'https://www.bag.admin.ch/fr/primes-et-couts-reponses-aux-questions-frequentes',
          },
        },
        {
          question: 'Puis-je comparer une assurance voiture avec COLOS ?',
          answer: 'Vous pouvez demander à discuter d’une assurance automobile, notamment de la responsabilité civile, de la casco partielle et de la casco complète. Les garanties et leurs limites doivent être examinées en fonction de votre véhicule et de votre situation.',
        },
        {
          question: 'Quelle est la différence entre l’assurance ménage et la RC privée ?',
          answer: 'L’assurance ménage concerne en principe les biens du ménage contre des risques définis au contrat. La responsabilité civile privée couvre, dans les limites contractuelles, certaines prétentions de tiers à votre encontre. Les deux couvertures ont des objectifs différents.',
        },
        {
          question: 'Puis-je demander un conseil en assurance vie ou prévoyance ?',
          answer: 'Oui. Vous pouvez contacter COLOS pour poser des questions sur l’assurance vie et les solutions de prévoyance. Les possibilités appropriées dépendent notamment de votre situation personnelle et de vos objectifs.',
        },
        {
          question: 'COLOS propose-t-il aussi la protection juridique et l’assurance voyage ?',
          answer: 'Ces deux domaines figurent parmi les services présentés sur le site COLOS. Vous pouvez les sélectionner dans votre demande ou les préciser dans votre message.',
        },
        {
          question: 'Je viens d’arriver en Suisse : puis-je vous contacter ?',
          answer: 'Oui. Indiquez dans votre message que vous êtes nouvellement arrivé et précisez les assurances sur lesquelles vous souhaitez être renseigné. Les obligations et délais applicables dépendent de votre situation.',
        },
        {
          question: 'Comment puis-je vérifier les informations légales de COLOS ?',
          answer: 'Les coordonnées de la société, son UID et le numéro FINMA indiqué par COLOS figurent dans ses mentions légales. Vous pouvez également vérifier les informations publiées dans les registres officiels. Une inscription au registre ne garantit pas une économie ou un résultat particulier.',
          link: {
            label: 'Mentions légales',
            href: '/impressum',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Prenons le temps de parler de vos assurances.',
      description: 'Vous souhaitez obtenir des informations, faire examiner une couverture ou être orienté vers une solution ? Envoyez votre demande depuis le formulaire.',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      officeLabel: 'Bureau',
      officeValue: 'Siège social · 1902 Evionnaz, Suisse',
      officeSalesValue: 'Bureau de vente · Rue de Lausanne 75, 1020 Renens, Suisse',
      formLabel: 'Votre demande de conseil',
      formDescription: 'Sélectionnez votre assurance et laissez-nous vos coordonnées. Un membre de l’équipe pourra vous recontacter.',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Téléphone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@exemple.ch',
      messageLabel: 'Votre demande (facultatif)',
      messagePlaceholder: 'Quel type de couverture ou de contrat souhaitez-vous examiner ?',
      submitButton: 'Envoyer ma demande',
      sentTitle: 'Message reçu',
      sentDescription: 'Notre équipe pourra vous contacter au sujet de votre demande.',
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
        { label: 'Contact', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Politique de confidentialité', href: '/privacy' },
        { label: 'Mentions légales', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA · Courtage en assurances en Suisse. Contactez notre équipe pour faire le point sur vos besoins et vos contrats.',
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
      insuranceLabel: 'Type d’assurance',
      insurancePlaceholder: 'Choisir une assurance',
      otherInsurance: 'Autre demande',
      formNote: 'En envoyant ce formulaire, vous acceptez que COLOS vous contacte au sujet de votre demande. L’envoi ne souscrit aucune assurance.',
      errorMessage: 'Votre demande n’a pas pu être envoyée. Réessayez ou contactez-nous par téléphone ou par e-mail.',
      sendingLabel: 'Envoi en cours…',
      finmaLinkLabel: 'Vérifier dans le registre officiel',
      finmaLink: 'https://www.finma.ch/fr/autorisation/intermediation-dassurance/registersuche/',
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
      lastUpdated: 'Dernière mise à jour : novembre 2026',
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
            "Pour attribuer une demande, nous conservons la page d’entrée, la page du formulaire, sa langue et les paramètres de campagne. Un identifiant de demande permet de compter les envois confirmés.",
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
      startComparison: 'Start Comparison',
      language: 'Site language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      broker: 'Insurance broker · Switzerland',
      titlePrefix: 'Your insurance,',
      titleHighlight: 'clearly explained.',
      titleSuffix: '',
      description: 'Looking to compare insurance, review your policies or find cover that fits? COLOS SA helps you review your health, car, home, life and retirement insurance needs.',
      primaryCta: 'Learn more',
      secondaryCta: 'Ask for advice',
      startComparision: 'Start comparing',
      stats: [
        {
          value: '7',
          label: 'Types of insurance',
        },
        {
          value: '2',
          label: 'Locations in Switzerland',
        },
        {
          value: 'COLOS SA',
          label: 'Based in Switzerland',
        },
      ],
      scrollIndicator: 'Scroll',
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
    calculatorWizard: {
      title: 'Health insurance comparison',
      stepCounter: 'Step {step} of {total}',
      next: 'Continue',
      back: 'Back',
      submit: 'Send my request',
      submitting: 'Submitting...',
      trustLine: 'Your information is handled confidentially.',
      savingsPreview: 'Estimated savings',
      savingsPerYear: 'per year',
      bestChoice: 'Best choice',
      perMonth: 'per month',
      step0: {
        heading: 'Let’s start with where you live',
        subtext: 'Enter your postcode, birth year, and current insurer.',
        postcodeLabel: 'Postcode / town',
        postcodePlaceholder: 'e.g. 1000',
      },
      step1: {
        birthYearLabel: 'Year of birth',
        birthYearPlaceholder: 'YYYY',
      },
      step2: {
        heading: 'Compare your premiums',
        subtext: 'Choose your deductible, find the cheapest returned premium, then enter your contact details.',
        insurerLabel: 'Your current insurer',
        loadingInsurers: 'Loading insurers...',
        insurerPlaceholder: 'Select an insurer',
        modelLabel: 'Insurance model',
        modelHausarzt: 'Family doctor',
        modelHausarztDesc: 'Family doctor model',
        modelStandard: 'Standard',
        modelStandardDesc: 'Free choice of doctor',
        modelHmo: 'HMO',
        modelHmoDesc: 'HMO doctor network',
        modelTelmed: 'Telemedicine',
        modelTelmedDesc: 'Medical advice by phone',
        resultsHeading: 'All returned premiums',
        rowsCount: 'results',
        findCheapest: 'Find cheapest premium',
        selectAnyOption: 'Select any row to choose that premium.',
        selectOption: 'Select this premium',
        selectedChoice: 'Your selection',
        continueWithOffer: 'Continue with this offer',
        actionColumn: 'Action',
        insurerColumn: 'Insurer',
        modelColumn: 'Model',
        monthlyGroup: 'Monthly',
        monthlyTotalColumn: 'Monthly total',
        yearlyGroup: 'Yearly',
        premiumColumn: 'Premium',
        rebateColumn: 'Rebate',
        totalColumn: 'Total',
        previousPage: 'Previous',
        nextPage: 'Next',
        pageOf: 'Page',
      },
      step3: {
        franchiseLabel: 'Annual deductible',
        loadingPremiums: 'Calculating premiums...',
      },
      step4: {
        heading: 'Get your personalized offer',
        firstNameLabel: 'First name',
        firstNamePlaceholder: 'Your first name',
        lastNameLabel: 'Last name',
        lastNamePlaceholder: 'Your last name',
        phoneLabel: 'Phone',
        phonePlaceholder: '+41 79 000 00 00',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.ch',
        privacyNote: 'Your information is only used to process your request.',
      },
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
      title: 'Your needs first. Then your options.',
      description: 'There’s more to insurance than the monthly premium. Deductibles, benefits, exclusions and policy terms matter too.',
      detail: 'We start by understanding what you’re looking for. Whether you already have insurance or are considering new cover, tell us about your situation and ask for a conversation.',
      cta: 'Talk to an advisor',
      imageAlt: 'Insurance consultation',
      photoTitle: 'A personal conversation',
      photoDescription: 'Understand your options',
      steps: [
        {
          number: '01',
          title: 'Your request',
          description: 'Select the type of insurance and leave your contact details. You can also briefly describe your situation.',
        },
        {
          number: '02',
          title: 'A conversation about your needs',
          description: 'The COLOS team contacts you to understand your request, your current cover and what you’d like to review.',
        },
        {
          number: '03',
          title: 'What to compare',
          description: 'Depending on the type of insurance, we can look at premiums, deductibles, benefits, exclusions and policy terms before you decide.',
        },
        {
          number: '04',
          title: 'You decide what happens next',
          description: 'Take time to review the options presented to you. Sending the form does not change your policy.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Swiss insurers listed for information',
      eyebrow: 'Insurance options',
      title: 'What kind of insurance would you like advice on?',
      description: 'Explore the types of insurance COLOS can discuss with you. You can include several in one contact request.',
      linkLabel: 'Explore',
      cta: 'Ask for insurance advice',
      coverageTypes: [
        {
          id: 'basic-health',
          label: 'Basic health insurance',
          sub: 'LAMal / KVG',
          href: '/services/assurance-sante',
        },
        {
          id: 'supplementary-health',
          label: 'Supplementary health insurance',
          sub: 'LCA / VVG',
          href: '/services/assurance-sante',
        },
        {
          id: 'life',
          label: 'Life insurance and retirement planning',
          sub: '2nd and 3rd pillars',
          href: '/services/assurance-vie',
        },
        {
          id: 'home',
          label: 'Home insurance',
          sub: 'Liability and contents',
          href: '/services/assurance-habitation',
        },
        {
          id: 'car',
          label: 'Car insurance',
          sub: 'Liability and casco',
          href: '/services/assurance-voiture',
        },
        {
          id: 'travel',
          label: 'Travel insurance',
          sub: 'Travel assistance',
          href: '/services/assurance-voyage',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Why COLOS',
      title: 'Advice that starts with your situation.',
      description: 'Tell us what matters to you so we can review the benefits, costs and terms that apply to your situation.',
      cta: 'Ask COLOS a question',
      values: [
        {
          number: '01',
          title: 'A personal approach',
          body: 'Tell us what you need. You can get in touch before choosing a policy.',
        },
        {
          number: '02',
          title: 'Beyond the premium',
          body: 'Benefits, deductibles, exclusions and terms matter as much as the price.',
        },
        {
          number: '03',
          title: 'Clear information',
          body: 'Ask how the advice works and what fees may apply before making a decision.',
        },
        {
          number: '04',
          title: 'An enquiry without a commitment',
          body: 'Contacting us does not cancel or automatically take out a policy.',
        },
      ],
      metrics: [
        {
          value: '7',
          label: 'Types of insurance',
        },
        {
          value: '2',
          label: 'Locations in Switzerland',
        },
        {
          value: 'CH',
          label: 'Swiss company',
        },
        {
          value: '1',
          label: 'Contact form',
        },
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
    trustSection: {
      eyebrow: 'Trust and transparency',
      title: 'Information you can verify.',
      description: 'Before sharing your contact details, see who handles your request and how we’ll follow up.',
      cards: [
        {
          title: 'A registered Swiss company',
          description: 'COLOS SA publishes its company details and business identification number in the legal notice.',
          label: 'Read the legal notice',
          href: '/impressum',
        },
        {
          title: 'Ways to reach us',
          description: 'Contact COLOS by phone or email, and find the addresses of our registered office and sales office.',
          label: 'See our contact details',
          href: '#contact',
        },
        {
          title: 'Your personal information',
          description: 'Our privacy policy explains how we handle your personal information when you contact COLOS.',
          label: 'Read the privacy policy',
          href: '/privacy',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Frequently asked questions',
      title: 'What to know before contacting us',
      description: 'Answers to common questions about getting insurance advice in Switzerland.',
      footerText: 'Have another question? Tell us what you need and our team can get in touch.',
      footerCta: 'Send an enquiry',
      items: [
        {
          question: 'What does an insurance broker do in Switzerland?',
          answer: 'An insurance broker helps you assess your needs and review the available options. Before you decide, a broker can help you understand benefits, deductibles, coverage limits and policy terms.',
        },
        {
          question: 'How do I ask COLOS for advice?',
          answer: 'Enter your contact details and select the type of insurance you’re interested in. The COLOS team can then get in touch to clarify your request and discuss the next steps.',
        },
        {
          question: 'What happens after I submit the form?',
          answer: 'Your request goes to COLOS. A team member can contact you to learn more about your situation. Submitting the form does not take out insurance.',
        },
        {
          question: 'Do I need to choose an insurer first?',
          answer: 'You can start by describing what you’re looking for or which policy you’d like to review. You don’t need to choose an insurer before getting in touch.',
        },
        {
          question: 'Can I ask you to review my existing policies?',
          answer: 'Yes. Tell us what insurance you have and what you’d like to check, such as premiums, benefits, deductibles, exclusions or renewal dates. COLOS can tell you what information is needed.',
        },
        {
          question: 'Can I get an instant quote through the form?',
          answer: 'The form sends a contact request to an advisor. It does not calculate a final premium or guarantee that a quote is immediately available.',
        },
        {
          question: 'Am I committing to change or take out insurance?',
          answer: 'Submitting the form does not change existing policies or take out new insurance. Any contractual steps are handled separately.',
        },
        {
          question: 'Does COLOS charge for its services?',
          answer: 'Any fees and how COLOS is paid depend on the service. Ask the team which terms apply before acting on a recommendation.',
        },
        {
          question: 'What’s the difference between basic and supplementary health insurance?',
          answer: 'Compulsory basic health insurance covers benefits set by Swiss law. Supplementary insurance is optional. Its benefits, eligibility requirements and exclusions vary by policy, so it should be reviewed separately.',
        },
        {
          question: 'When can I switch basic health insurers in Switzerland?',
          answer: 'To switch on 1 January, your current insurer generally needs to receive your cancellation by 30 November. Specific conditions may apply. Check the Federal Office of Public Health’s guidance before sending your notice.',
          link: {
            label: 'Read the FOPH guidance',
            href: 'https://www.bag.admin.ch/en/premiums-and-costs-answers-to-frequently-asked-questions',
          },
        },
        {
          question: 'Can I compare car insurance with COLOS?',
          answer: 'You can discuss car insurance with us, including third-party liability, partial casco and comprehensive cover. The relevant benefits and limits depend on your vehicle and circumstances.',
        },
        {
          question: 'What’s the difference between home contents and personal liability insurance?',
          answer: 'Home contents insurance generally protects your belongings against risks covered by the policy. Personal liability insurance covers certain claims made against you by others, within the policy limits.',
        },
        {
          question: 'Can I ask for advice on life insurance or retirement planning?',
          answer: 'Yes. Contact COLOS with questions about life insurance and retirement planning. The options that suit you depend on your circumstances and goals.',
        },
        {
          question: 'Does COLOS also advise on legal protection and travel insurance?',
          answer: 'Both are listed among our services. Select the relevant category in the form or mention it in your message.',
        },
        {
          question: 'Can I ask about several types of insurance at once?',
          answer: 'Yes. List the types of insurance you want to review in your message. The team can clarify the scope of your request when they get in touch.',
        },
        {
          question: 'I’ve just moved to Switzerland. Can I contact you?',
          answer: 'Yes. Mention that you’ve recently arrived and tell us which policies you’d like to learn about. The obligations and deadlines that apply depend on your circumstances.',
        },
        {
          question: 'What information should I prepare for the first conversation?',
          answer: 'The type of insurance, your place of residence and your contact details are usually enough to start. The team can ask for any additional documents through an appropriate channel. Please keep sensitive medical information out of this form.',
        },
        {
          question: 'How can I check COLOS’s legal details?',
          answer: 'Our legal notice lists the company details, UID and the FINMA number provided by COLOS. You can also check the official registers. Being on a register does not guarantee savings or a particular outcome.',
          link: {
            label: 'Legal notice',
            href: '/impressum',
          },
        },
        {
          question: 'How will my personal information be used?',
          answer: 'The details you provide are used to handle your enquiry. See the COLOS privacy policy for how we process your data, who may receive it and what rights you have.',
          link: {
            label: 'Privacy policy',
            href: '/privacy',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Let’s talk about your insurance.',
      description: 'Looking for information, a review of your cover or help finding suitable options? Send us a request using the form.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      officeLabel: 'Office',
      officeValue: 'Registered office · 1902 Evionnaz, Switzerland',
      officeSalesValue: 'Sales office · Rue de Lausanne 75, 1020 Renens, Switzerland',
      formLabel: 'Your request for advice',
      formDescription: 'Choose the type of insurance and leave your contact details so our team can get in touch.',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Phone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@example.ch',
      messageLabel: 'Your enquiry (optional)',
      messagePlaceholder: 'What cover or policy would you like to review?',
      submitButton: 'Send my request',
      sentTitle: 'Message received',
      sentDescription: 'Our team can get in touch about your request.',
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
        { label: 'Contact', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Legal notice', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA · Insurance brokerage in Switzerland. Contact us to review your insurance needs and policies.',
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
      insuranceLabel: 'Type of insurance',
      insurancePlaceholder: 'Choose an insurance type',
      otherInsurance: 'Other enquiry',
      formNote: 'By submitting this form, you agree that COLOS may contact you about your request. Submitting the form does not take out insurance.',
      errorMessage: 'Your request could not be sent. Please try again or contact us by phone or email.',
      sendingLabel: 'Sending…',
      finmaLinkLabel: 'Check the official register',
      finmaLink: 'https://www.finma.ch/en/authorisation/insurance-intermediaries/registersuche/',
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
      lastUpdated: 'Last updated: November 2026',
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
            'To attribute an enquiry, we record its landing page, form page, language and campaign parameters. A request identifier lets us count confirmed submissions.',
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
      home: 'STARTSEITE',
      about: 'ÜBER UNS',
      services: 'DIENSTLEISTUNGEN',
      blog: 'BLOG',
      contact: 'KONTAKT',
      signup: 'Jetzt anmelden',
      calculator: 'RECHNER',
      startComparison: 'Vergleich starten',
      language: 'Sprache der Website',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schliessen',
    },
    hero: {
      broker: 'Versicherungsbroker · Schweiz',
      titlePrefix: 'Ihre Versicherungen,',
      titleHighlight: 'verständlich',
      titleSuffix: 'erklärt.',
      description: 'Zu viele Versicherungen, zu wenig Überblick? Vielleicht bezahlen Sie für Leistungen, die Sie nicht brauchen. Vielleicht fehlt eine wichtige Deckung. COLOS SA ist Ihr Ansprechpartner für Versicherungsfragen in der Schweiz: Wir helfen Ihnen, Ihre Bedürfnisse zu klären, bestehende Verträge besser zu verstehen und mögliche Versicherungslösungen zu besprechen.',
      primaryCta: 'Versicherungsbereiche entdecken',
      secondaryCta: 'Beratung anfragen',
      startComparision: 'Vergleich starten',
      stats: [
        {
          value: '7',
          label: 'Versicherungsbereiche',
        },
        {
          value: '2',
          label: 'Standorte in der Schweiz',
        },
        {
          value: 'COLOS SA',
          label: 'Unternehmen mit Sitz in der Schweiz',
        },
      ],
      scrollIndicator: 'Scrollen',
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
    calculatorWizard: {
      title: "Krankenversicherungsvergleich",
      stepCounter: "Schritt {step} von {total}",
      next: "Weiter",
      back: "Zurück",
      submit: "Anfrage senden",
      submitting: "Wird gesendet...",
      trustLine: "Ihre Angaben werden vertraulich behandelt.",
      savingsPreview: "Geschätzte Ersparnis",
      savingsPerYear: "pro Jahr",
      bestChoice: "Beste Wahl",
      perMonth: "pro Monat",
      step0: {
        heading: "Beginnen wir mit Ihrem Wohnort",
        subtext: "Geben Sie Ihre Postleitzahl, Ihr Geburtsjahr und Ihre aktuelle Versicherung ein.",
        postcodeLabel: "Postleitzahl / Ort",
        postcodePlaceholder: "z. B. 1000",
      },
      step1: {
        birthYearLabel: "Geburtsjahr",
        birthYearPlaceholder: "JJJJ",
      },
      step2: {
        heading: "Vergleichen Sie Ihre Prämien",
        subtext: "Wählen Sie Ihre Franchise, finden Sie die günstigste Prämie und geben Sie anschliessend Ihre Kontaktdaten ein.",
        insurerLabel: "Ihre aktuelle Versicherung",
        loadingInsurers: "Versicherer werden geladen...",
        insurerPlaceholder: "Versicherer auswählen",
        modelLabel: "Versicherungsmodell",
        modelHausarzt: "Hausarzt",
        modelHausarztDesc: "Hausarztmodell",
        modelStandard: "Standard",
        modelStandardDesc: "Freie Arztwahl",
        modelHmo: "HMO",
        modelHmoDesc: "HMO-Ärztenetz",
        modelTelmed: "Telmed",
        modelTelmedDesc: "Medizinische Beratung per Telefon",
        resultsHeading: "Alle zurückgegebenen Prämien",
        rowsCount: "Ergebnisse",
        findCheapest: "Günstigste Prämie finden",
        selectAnyOption: "Wählen Sie eine Zeile, um diese Prämie auszuwählen.",
        selectOption: "Diese Prämie wählen",
        selectedChoice: "Ihre Auswahl",
        continueWithOffer: "Mit diesem Angebot fortfahren",
        actionColumn: "Aktion",
        insurerColumn: "Versicherer",
        modelColumn: "Modell",
        monthlyGroup: "Monatlich",
        monthlyTotalColumn: "Monatlicher Gesamtbetrag",
        yearlyGroup: "Jährlich",
        premiumColumn: "Prämie",
        rebateColumn: "Rabatt",
        totalColumn: "Gesamtbetrag",
        previousPage: "Zurück",
        nextPage: "Weiter",
        pageOf: "Seite",
      },
      step3: {
        franchiseLabel: "Jährliche Franchise",
        loadingPremiums: "Prämien werden berechnet...",
      },
      step4: {
        heading: "Erhalten Sie Ihr persönliches Angebot",
        firstNameLabel: "Vorname",
        firstNamePlaceholder: "Ihr Vorname",
        lastNameLabel: "Nachname",
        lastNamePlaceholder: "Ihr Nachname",
        phoneLabel: "Telefon",
        phonePlaceholder: "+41 79 000 00 00",
        emailLabel: "E-Mail",
        emailPlaceholder: "sie@beispiel.ch",
        privacyNote: "Ihre Angaben werden ausschliesslich zur Bearbeitung Ihrer Anfrage verwendet.",
      },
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
      title: 'Wie läuft eine Versicherungsanfrage bei COLOS ab?',
      description: 'Sie müssen sich nicht bereits für eine Versicherung entschieden haben, bevor Sie COLOS kontaktieren. Vielleicht möchten Sie eine bestehende Police prüfen, eine neue Versicherung abschliessen oder einfach verstehen, welche Möglichkeiten bestehen. Der erste Schritt ist eine kurze Kontaktanfrage.',
      detail: 'Ein Versicherungsbroker stellt den Versicherungsschutz normalerweise nicht selbst bereit. Er unterstützt Sie dabei, Versicherungsbedürfnisse zu klären, Angebote zu prüfen und Unterschiede zwischen Vertragsbedingungen besser zu verstehen. Welche Versicherer und Produkte tatsächlich geprüft werden können, hängt vom jeweiligen Vermittlungsangebot ab.',
      cta: 'Meine Versicherungsfragen besprechen',
      imageAlt: 'Gespräch zur Versicherungsberatung',
      photoTitle: 'Ein persönliches Gespräch',
      photoDescription: 'Damit Sie Ihre Möglichkeiten besser verstehen',
      steps: [
        {
          number: '01',
          title: 'Beschreiben Sie Ihre Situation',
          description: 'Wählen Sie den Versicherungsbereich, der Sie interessiert. Wenn Sie bereits eine Police besitzen, können Sie dies im Nachrichtenfeld erwähnen. Vertrauliche Dokumente oder detaillierte Gesundheitsdaten sind beim ersten Kontakt nicht nötig.',
        },
        {
          number: '02',
          title: 'COLOS erhält Ihre Anfrage',
          description: 'Je nach Anliegen kann eine zuständige Person mit Ihnen Kontakt aufnehmen und klären, welche Informationen für die weitere Prüfung erforderlich sind. Eine Anfrage ist noch keine Offerte und kein Vertragsabschluss.',
        },
        {
          number: '03',
          title: 'Besprechen Sie Ihre Möglichkeiten',
          description: 'Welche Risiken möchten Sie versichern? Welche Deckungen bestehen bereits? Welche Ausschlüsse oder Selbstbehalte gelten, und was ist bei einem möglichen Wechsel zu beachten?',
        },
        {
          number: '04',
          title: 'Entscheiden Sie informiert',
          description: 'Bevor Sie einen neuen Vertrag abschliessen oder eine bestehende Police kündigen, sollten Sie die wichtigsten Bedingungen verstehen. Sie entscheiden selbst, ob und wie Sie weiter vorgehen.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Schweizer Versicherer zur Orientierung',
      eyebrow: 'Versicherungen',
      title: 'Welche Versicherung beschäftigt Sie gerade?',
      description: 'Sie müssen nicht alle Ihre Versicherungen gleichzeitig überprüfen. Wählen Sie einfach das Thema, bei dem Sie Unterstützung möchten.',
      linkLabel: 'Entdecken',
      cta: 'Mein Versicherungsthema besprechen',
      coverageTypes: [
        {
          id: 'basic-health',
          label: 'Krankenkasse und Zusatzversicherung',
          sub: 'KVG / VVG',
          href: '/services/assurance-sante',
        },
        {
          id: 'car',
          label: 'Autoversicherung',
          sub: 'Haftpflicht und Kasko',
          href: '/services/assurance-voiture',
        },
        {
          id: 'home',
          label: 'Hausrat und Privathaftpflicht',
          sub: 'Eigene Sachen und Dritte',
          href: '/services/assurance-habitation',
        },
        {
          id: 'life',
          label: 'Lebensversicherung und Vorsorge',
          sub: 'Risikoschutz und Säule 3',
          href: '/services/assurance-vie',
        },
        {
          id: 'legal-protection',
          label: 'Rechtsschutzversicherung',
          sub: 'Privat und Verkehr',
          href: '/services/assurance-protection-juridique',
        },
        {
          id: 'travel',
          label: 'Reiseversicherung',
          sub: 'Annullierung und Assistance',
          href: '/services/assurance-voyage',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Warum COLOS',
      title: 'Versicherungen vergleichen: Der günstigste Preis ist nicht alles',
      description: 'Eine Versicherung wird häufig über die Prämie beurteilt. Der Preis ist wichtig, zeigt aber nur einen Teil des Bildes. Welche Versicherung die bessere Wahl ist, hängt davon ab, welches Risiko Sie versichern möchten und welche Kosten Sie im Schadenfall selbst tragen könnten.',
      cta: 'Meine aktuellen Verträge besprechen',
      values: [
        {
          number: '01',
          title: 'Was ist versichert?',
          body: 'Sind die Risiken eingeschlossen, die für Sie wichtig sind?',
        },
        {
          number: '02',
          title: 'Was ist ausgeschlossen?',
          body: 'Bei welchen Situationen zahlt der Versicherer nicht?',
        },
        {
          number: '03',
          title: 'Wie hoch ist Ihr Selbstbehalt?',
          body: 'Welchen Teil eines Schadens müssen Sie selbst bezahlen?',
        },
        {
          number: '04',
          title: 'Welche Grenzen gelten?',
          body: 'Gibt es Höchstbeträge, Wartefristen oder besondere Bedingungen?',
        },
        {
          number: '05',
          title: 'Wie flexibel ist der Vertrag?',
          body: 'Wann können Sie kündigen oder die Leistungen anpassen?',
        },
      ],
      metrics: [
        {
          value: '7',
          label: 'Versicherungsbereiche',
        },
        {
          value: '2',
          label: 'Standorte in der Schweiz',
        },
        {
          value: 'CH',
          label: 'Schweizer Unternehmen',
        },
        {
          value: '1',
          label: 'Kontaktformular',
        },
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
    trustSection: {
      eyebrow: 'Vertrauen und Transparenz',
      title: 'Transparenz bei Versicherungsberatung und Vermittlung',
      description: 'Wenn Sie einen Versicherungsbroker kontaktieren, sollten Sie nachvollziehen können, welche Dienstleistungen angeboten werden und welche Möglichkeiten tatsächlich geprüft werden können. Ob für Ihre Anfrage Kosten entstehen und wie eine allfällige Vermittlung vergütet wird, sollte vor einem verbindlichen Auftrag transparent erklärt werden.',
      cards: [
        {
          title: 'Ein registriertes Schweizer Unternehmen',
          description: 'Im Impressum veröffentlicht COLOS SA seine Firmenangaben und die Unternehmens-Identifikationsnummer (UID).',
          label: 'Impressum lesen',
          href: '/impressum',
        },
        {
          title: 'So erreichen Sie uns',
          description: 'Sie erreichen COLOS telefonisch oder per E-Mail. Die Adressen des Hauptsitzes und des Verkaufsbüros finden Sie bei den Kontaktdaten.',
          label: 'Kontaktdaten ansehen',
          href: '#contact',
        },
        {
          title: 'Ihre personenbezogenen Daten',
          description: 'Unsere Datenschutzerklärung erläutert, wie COLOS Ihre Daten bei einer Kontaktanfrage verarbeitet.',
          label: 'Datenschutzerklärung lesen',
          href: '/privacy',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen',
      title: 'Häufige Fragen zu Versicherungsbrokern in der Schweiz',
      description: 'Antworten auf häufige Fragen zur Versicherungsberatung in der Schweiz.',
      footerText: 'Ob Sie Ihre Krankenkasse prüfen, eine Autoversicherung anfragen oder bestehende Verträge besser verstehen möchten: Der erste Schritt muss nicht kompliziert sein. Ein Versicherungswechsel ist nicht zwingend notwendig, nur weil Sie eine Beratung anfragen.',
      footerCta: 'Jetzt Versicherungsberatung anfragen',
      items: [
        {
          question: 'Was ist ein Versicherungsbroker?',
          answer: 'Ein Versicherungsbroker unterstützt Kundinnen und Kunden bei der Einordnung ihrer Versicherungsbedürfnisse und bei der Prüfung möglicher Versicherungslösungen. Er ist nicht selbst der Versicherer, der die vereinbarten Risiken übernimmt.',
        },
        {
          question: 'Was ist der Unterschied zwischen einem Versicherungsbroker und einem Versicherungsagenten?',
          answer: 'Ein Versicherungsagent vermittelt grundsätzlich im Rahmen seiner Beziehung zu einem oder mehreren Versicherungsunternehmen. Bei einem Broker beziehungsweise ungebundenen Versicherungsvermittler bestehen andere Anforderungen an die Art der Vermittlung. Lassen Sie sich erklären, welche Versicherer vertreten oder berücksichtigt werden und welche Vermittlungsbeziehungen bestehen.',
        },
        {
          question: 'Lohnt sich eine Versicherungsberatung?',
          answer: 'Eine Beratung kann besonders dann hilfreich sein, wenn Sie mehrere Policen haben, Vertragsbedingungen nicht verstehen oder sich Ihre persönliche Situation verändert hat. Sie kann auch helfen, Fragen für einen Vergleich oder einen möglichen Wechsel vorzubereiten.',
        },
        {
          question: 'Muss ich meine Versicherung wechseln, wenn ich einen Broker kontaktiere?',
          answer: 'Nein. Sie können eine Kontaktanfrage stellen, ohne bestehende Verträge zu kündigen oder eine neue Versicherung abzuschliessen.',
        },
        {
          question: 'Kann ein Versicherungsbroker meine Krankenkasse wechseln?',
          answer: 'Ein Broker kann je nach angebotener Dienstleistung beim Verständnis der Wechselmöglichkeiten und bei administrativen Fragen unterstützen. Welche konkreten Schritte COLOS in Ihrem Fall übernehmen kann, muss im Beratungsgespräch geklärt werden. Das Kontaktformular selbst bewirkt keinen Krankenkassenwechsel.',
          link: {
            label: 'Krankenkasse wechseln',
            href: '/advice/switch-health',
          },
        },
        {
          question: 'Kann ich mehrere Versicherungen gleichzeitig überprüfen lassen?',
          answer: 'Ja. Sie können in Ihrer Anfrage mehrere Versicherungskategorien nennen. So kann das Team erkennen, welche Themen Sie besprechen möchten.',
        },
        {
          question: 'Ist die günstigste Versicherung automatisch die beste?',
          answer: 'Nein. Neben der Prämie sind die versicherten Leistungen, Franchisen, Ausschlüsse und Vertragsbedingungen entscheidend. Der günstigste Preis kann mit einem höheren finanziellen Risiko verbunden sein.',
        },
        {
          question: 'Werden wirklich alle Schweizer Versicherungen verglichen?',
          answer: 'Das kann nicht pauschal zugesichert werden. Der Umfang hängt von den angebotenen Dienstleistungen und den tatsächlich zugänglichen Versicherungsprodukten ab. Fragen Sie bei Bedarf nach, welche Anbieter berücksichtigt werden.',
        },
        {
          question: 'Ist eine Anfrage bei COLOS unverbindlich?',
          answer: 'Das Absenden des Kontaktformulars ist eine Kontaktanfrage und kein Versicherungsabschluss. Die Bedingungen einer späteren Dienstleistung oder Vermittlung sollten vor einem verbindlichen Auftrag geklärt werden.',
        },
        {
          question: 'Muss ich meine Policen bereits beim ersten Kontakt hochladen?',
          answer: 'Nein. Beschreiben Sie zunächst Ihre Frage oder die Art der Versicherung. Falls später Unterlagen erforderlich sind, kann ein geeigneter Übermittlungsweg vereinbart werden.',
        },
        {
          question: 'Kann ich eine Lebensversicherung einfach durch eine günstigere ersetzen?',
          answer: 'Ein solcher Wechsel sollte sorgfältig geprüft werden. Bei Lebensversicherungen können insbesondere Rückkaufswerte, Gesundheitsprüfungen und langfristige Vertragsbedingungen relevant sein. Eine niedrigere neue Prämie allein reicht nicht als Entscheidungsgrundlage.',
        },
        {
          question: 'Was muss ich beim Wechsel einer Krankenzusatzversicherung beachten?',
          answer: 'Freiwillige Zusatzversicherungen können Gesundheitsprüfungen und besondere Aufnahmebedingungen vorsehen. Kündigen Sie eine bestehende Zusatzversicherung nicht vorschnell, bevor die Bedingungen einer neuen Deckung und eine allfällige Aufnahme geklärt sind.',
        },
        {
          question: 'Erhalte ich direkt nach dem Formular eine Versicherungsofferte?',
          answer: 'Nein. Das Formular übermittelt Ihre Anfrage. Für eine konkrete Offerte können weitere Angaben und eine individuelle Prüfung notwendig sein.',
        },
        {
          question: 'Kann ich COLOS auch kontaktieren, wenn ich noch keine Versicherung ausgewählt habe?',
          answer: 'Ja. Sie können Ihre Situation schildern und fragen, welche Punkte vor einer Entscheidung wichtig sind.',
        },
        {
          question: 'Wo finde ich weitere Informationen zu COLOS?',
          answer: 'Auf der Kontaktseite, der Seite «Über uns» und in den rechtlichen Informationen finden Sie die veröffentlichten Unternehmensangaben.',
          link: {
            label: 'Impressum',
            href: '/impressum',
          },
        },
        {
          question: 'Was passiert nach dem Absenden des Formulars?',
          answer: 'Ihre Anfrage geht an COLOS. Das Team kann Sie kontaktieren, um Ihre Situation besser zu verstehen. Mit dem Absenden schliessen Sie keine Versicherung ab.',
        },
        {
          question: 'Kann ich meine bestehenden Verträge prüfen lassen?',
          answer: 'Ja. Beschreiben Sie Ihre bestehenden Versicherungen und die Punkte, die Sie prüfen möchten, etwa Prämien, Leistungen, Franchisen, Ausschlüsse oder Kündigungstermine. COLOS kann Ihnen sagen, welche Informationen dafür nötig sind.',
        },
        {
          question: 'Sind die Dienstleistungen von COLOS kostenpflichtig?',
          answer: 'Allfällige Kosten und die Art der Vergütung hängen von der Dienstleistung ab. Fragen Sie beim Team nach den geltenden Bedingungen, bevor Sie einer Empfehlung folgen.',
        },
        {
          question: 'Was ist der Unterschied zwischen Grund- und Zusatzversicherung?',
          answer: 'Die obligatorische Grundversicherung übernimmt die gesetzlich vorgesehenen Leistungen. Zusatzversicherungen sind freiwillig. Leistungen, Aufnahmebedingungen und Ausschlüsse können je nach Vertrag variieren und sollten separat geprüft werden.',
        },
        {
          question: 'Wann kann ich in der Schweiz die Krankenkasse wechseln?',
          answer: 'Für den Wechsel der Grundversicherung zum 1. Januar muss die Kündigung in der Regel bis zum 30. November bei der bisherigen Krankenkasse eingehen. Besondere Bedingungen sind möglich. Beachten Sie vor der Kündigung die Hinweise des Bundesamts für Gesundheit.',
          link: {
            label: 'Hinweise des BAG lesen',
            href: 'https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen',
          },
        },
        {
          question: 'Kann ich bei COLOS Autoversicherungen vergleichen?',
          answer: 'Sie können mit uns über Motorfahrzeughaftpflicht, Teilkasko und Vollkasko sprechen. Welche Leistungen und Deckungsgrenzen relevant sind, hängt von Ihrem Fahrzeug und Ihrer Situation ab.',
        },
        {
          question: 'Was ist der Unterschied zwischen Hausrat- und Privathaftpflichtversicherung?',
          answer: 'Eine Hausratversicherung schützt Ihre Sachen in der Regel gegen vertraglich versicherte Risiken. Die Privathaftpflichtversicherung deckt bestimmte Ansprüche Dritter gegen Sie im Rahmen des Vertrags.',
        },
        {
          question: 'Kann ich mich zu Lebensversicherung oder Vorsorge beraten lassen?',
          answer: 'Ja. Sie können COLOS bei Fragen zu Lebensversicherungen und Vorsorgelösungen kontaktieren. Welche Möglichkeiten zu Ihnen passen, hängt unter anderem von Ihrer Situation und Ihren Zielen ab.',
        },
        {
          question: 'Berät COLOS auch zu Rechtsschutz- und Reiseversicherungen?',
          answer: 'Beide gehören zu den aufgeführten Dienstleistungen. Wählen Sie die entsprechende Kategorie im Formular oder erwähnen Sie sie in Ihrer Nachricht.',
        },
        {
          question: 'Ich bin neu in der Schweiz. Kann ich mich an COLOS wenden?',
          answer: 'Ja. Erwähnen Sie Ihren Zuzug und geben Sie an, zu welchen Versicherungen Sie Fragen haben. Die geltenden Pflichten und Fristen hängen von Ihrer Situation ab.',
        },
        {
          question: 'Wie werden meine personenbezogenen Daten verwendet?',
          answer: 'Ihre Angaben dienen der Bearbeitung Ihrer Kontaktanfrage. In der Datenschutzerklärung von COLOS erfahren Sie mehr über die Verarbeitung, mögliche Empfänger und Ihre Rechte.',
          link: {
            label: 'Datenschutzerklärung',
            href: '/privacy',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Sprechen wir über Ihre Versicherungen.',
      description: 'Sie möchten Informationen, einen bestehenden Vertrag prüfen lassen oder passende Möglichkeiten kennenlernen? Senden Sie uns Ihre Anfrage über das Formular.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      officeLabel: 'Büro',
      officeValue: 'Hauptsitz · 1902 Evionnaz, Schweiz',
      officeSalesValue: 'Verkaufsbüro · Rue de Lausanne 75, 1020 Renens, Schweiz',
      formLabel: 'Ihre Beratungsanfrage',
      formDescription: 'Wählen Sie die Versicherungsart und hinterlassen Sie Ihre Kontaktdaten, damit sich unser Team bei Ihnen melden kann.',
      fullNameLabel: 'Vollständiger Name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Telefon',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'E-Mail',
      emailFieldPlaceholder: 'marie@beispiel.ch',
      messageLabel: 'Ihr Anliegen (optional)',
      messagePlaceholder: 'Welche Deckung oder welchen Vertrag möchten Sie prüfen?',
      submitButton: 'Anfrage senden',
      sentTitle: 'Nachricht erhalten',
      sentDescription: 'Unser Team kann Sie zu Ihrer Anfrage kontaktieren.',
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
        { label: 'Kontakt', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Datenschutzrichtlinie', href: '/privacy' },
        { label: 'Impressum', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA · Versicherungsmakler in der Schweiz. Kontaktieren Sie uns, um Ihren Bedarf und bestehende Verträge zu besprechen.',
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
      insuranceLabel: 'Versicherungsart',
      insurancePlaceholder: 'Versicherung auswählen',
      otherInsurance: 'Anderes Anliegen',
      formNote: 'Mit dem Absenden stimmen Sie zu, dass COLOS Sie zu Ihrer Anfrage kontaktiert. Sie schliessen damit keine Versicherung ab.',
      errorMessage: 'Ihre Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder kontaktieren Sie uns telefonisch oder per E-Mail.',
      sendingLabel: 'Wird gesendet…',
      finmaLinkLabel: 'Im offiziellen Register nachsehen',
      finmaLink: 'https://www.finma.ch/bewilligung/versicherungsvermittlung/registersuche/',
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
      lastUpdated: 'Letzte Aktualisierung: November 2026',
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
            'Zur Zuordnung einer Anfrage erfassen wir Einstiegsseite, Formularseite, Sprache und Kampagnenparameter. Mit einer Anfragekennung zählen wir bestätigte Übermittlungen.',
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

// Only routes with a prepared dictionary are registered for Italian.
export function existingTranslation(lang: Language) {
  if (lang === 'it') throw new Error('This page has no Italian edition')
  return translations[lang]
}
export default { ...translations, it: italian }
