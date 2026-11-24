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
      services: 'ASSURANCE MALADIE',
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
      broker: 'Assurance maladie · Suisse',
      titlePrefix: 'Assurance maladie en Suisse :',
      titleHighlight: 'comprenez',
      titleSuffix: 'vos options.',
      description: 'Prime 2027, franchise, modèle de soins ou changement de caisse ? COLOS vous aide à clarifier votre situation et les points à comparer pour votre assurance maladie. Envoyez une demande de conseil, sans souscription automatique.',
      primaryCta: 'Les thèmes de l’assurance maladie',
      secondaryCta: 'Demander un conseil en assurance maladie',
      startComparision: 'Comparer les primes',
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
      title: 'Une question sur votre assurance maladie ? Commençons par là.',
      description: 'COLOS SA vous accompagne dans l’examen de votre assurance maladie en Suisse : prime, franchise, modèle de soins et changement de caisse. Vous pouvez demander quels assureurs et quels produits sont pris en considération, comment la comparaison est réalisée et comment l’intermédiaire est rémunéré.',
      detail: 'Et si votre caisse actuelle vous convient déjà ? Il n’est pas nécessaire de changer simplement parce qu’une prime plus basse existe. L’objectif reste le même : choisir une assurance maladie que vous comprenez et qui correspond à votre façon de vous soigner.',
      cta: 'Faire le point sur mon assurance maladie',
      imageAlt: 'Entretien de conseil en assurance maladie',
      photoTitle: 'Un échange personnalisé',
      photoDescription: 'Pour mieux comprendre vos options',
      steps: [
        {
          number: '01',
          title: '« Ma prime 2027 augmente. »',
          description: 'Vous avez reçu votre nouvelle prime et vous vous demandez si votre franchise et votre modèle de soins restent adaptés, ou s’il est utile de comparer d’autres caisses.',
        },
        {
          number: '02',
          title: '« Je ne sais pas quelle franchise choisir. »',
          description: 'Une franchise plus élevée réduit la prime, mais augmente votre participation en cas de frais médicaux. Le bon choix dépend de vos besoins de soins.',
        },
        {
          number: '03',
          title: '« Ma situation a changé. »',
          description: 'Naissance d’un enfant, arrivée en Suisse, nouvel emploi avec couverture accident par l’employeur : c’est parfois le bon moment pour revoir votre assurance de base.',
        },
        {
          number: '04',
          title: '« Je veux changer de caisse, mais je crains les délais. »',
          description: 'Pour un changement au 1er janvier 2027, votre assureur actuel doit recevoir la résiliation au plus tard le 30 novembre 2026. Nous pouvons vous aider à préparer les étapes.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Caisses maladie suisses citées à titre informatif — aucune relation de partenariat n’est sous-entendue',
      eyebrow: 'Assurance maladie',
      title: 'Par quel sujet souhaitez-vous commencer ?',
      description: 'Vous n’avez pas besoin de tout comparer. Commencez par la question qui vous concerne aujourd’hui.',
      linkLabel: 'Découvrir',
      cta: 'Poser ma question à COLOS',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Assurance de base (LAMal)',
          sub: 'Prestations légales et modèles',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: 'Primes et franchises',
          sub: 'Primes 2027',
          href: '/calculator',
        },
        {
          id: 'switch_health',
          label: 'Changer de caisse maladie',
          sub: 'Délais 2027',
          href: '/advice/switch-health',
        },
        {
          id: 'family_children',
          label: 'Familles et enfants',
          sub: 'Primes de tout le foyer',
          href: '/calculator',
        },
        {
          id: 'local',
          label: 'Conseil près de Lausanne',
          sub: 'Bureau de vente à Renens',
          href: '/advice/lausanne',
        },
        {
          id: 'general_health_question',
          label: 'Demander un conseil',
          sub: 'Aucune prime calculée par le formulaire',
          href: '/contact',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Pourquoi COLOS',
      title: 'Ce qui compte vraiment dans votre assurance maladie',
      description: 'Une prime plus basse ne signifie pas forcément une meilleure solution pour vous. Avant de changer de caisse ou de modèle, posez-vous ces questions.',
      cta: 'Discuter de mon assurance maladie',
      values: [
        {
          number: '01',
          title: 'Quel modèle de soins me convient ?',
          body: 'Standard, médecin de famille, HMO ou télémédecine : les prestations légales sont les mêmes, mais l’accès aux soins diffère.',
        },
        {
          number: '02',
          title: 'Quelle franchise pour mes frais médicaux ?',
          body: 'Une franchise élevée réduit la prime, mais augmente ce qui reste à votre charge en cas de traitement.',
        },
        {
          number: '03',
          title: 'Ai-je besoin de la couverture accident ?',
          body: 'Si vous travaillez au moins 8 heures par semaine chez le même employeur, vous êtes en principe assuré contre les accidents par celui-ci.',
        },
        {
          number: '04',
          title: 'Quels délais pour changer de caisse ?',
          body: 'Pour le 1er janvier 2027, la résiliation doit être reçue au plus tard le 30 novembre 2026. Le changement au 1er juillet est soumis à des conditions particulières.',
        },
        {
          number: '05',
          title: 'Mes complémentaires sont-elles concernées ?',
          body: 'L’assurance de base et les complémentaires sont des contrats distincts, avec leurs propres délais et conditions d’admission.',
        },
      ],
      metrics: [
        {
          value: 'LAMal',
          label: 'Assurance de base',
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
      title: 'Questions fréquentes sur l’assurance maladie',
      description: 'Des réponses concrètes aux questions que l’on se pose avant de revoir son assurance maladie en Suisse.',
      footerText: 'COLOS reçoit votre demande et peut vous contacter pour examiner votre situation. Une demande n’annule ni ne conclut un contrat ; les assureurs et produits effectivement disponibles ainsi que toute rémunération sont à clarifier avant engagement.',
      footerCta: 'Demander un conseil en assurance maladie',
      items: [
        {
          question: 'Quels critères comparer pour mon assurance maladie de base ?',
          answer: 'Comparez la prime correspondant à votre domicile, votre franchise, le modèle de soins et la couverture accident. Les prestations obligatoires sont définies par la loi, mais les modalités d’accès aux soins peuvent varier.',
        },
        {
          question: 'Quelle est la date limite pour changer de caisse maladie pour 2027 ?',
          answer: 'Pour un changement au 1er janvier 2027, votre assureur actuel doit recevoir la résiliation au plus tard le 30 novembre 2026. Vérifiez les règles officielles de Priminfo et n’attendez pas la réponse à une demande de conseil.',
          link: {
            label: 'Consulter la FAQ Priminfo (OFSP)',
            href: 'https://www.priminfo.admin.ch/fr/faq',
          },
        },
        {
          question: 'Puis-je changer de caisse maladie avec une franchise de 2’500 CHF ?',
          answer: 'Un changement pour le 1er janvier est en principe possible dans les délais. Le changement ordinaire au 1er juillet est réservé aux contrats avec franchise ordinaire et libre choix des fournisseurs de prestations.',
        },
        {
          question: 'La caisse maladie peut-elle me refuser en raison de mon état de santé ?',
          answer: 'L’assurance de base obligatoire ne peut en principe pas refuser une personne soumise à l’obligation d’assurance dans sa zone d’activité en raison de son état de santé. Les complémentaires obéissent à d’autres conditions.',
        },
        {
          question: 'Dois-je également changer mon assurance complémentaire ?',
          answer: 'Non. L’assurance de base et les complémentaires peuvent être auprès de compagnies différentes. Ne résiliez pas votre complémentaire avant d’avoir vérifié les conditions et obtenu une éventuelle nouvelle admission écrite.',
        },
        {
          question: 'Le calculateur affiche-t-il une prime officielle et définitive ?',
          answer: 'Le calculateur reprend les primes de l’assurance de base publiées sur Priminfo (OFSP) pour votre localité, votre année de naissance, votre franchise et votre couverture accident. Les montants restent indicatifs : seule l’offre de l’assureur fait foi.',
        },
        {
          question: 'Le formulaire change-t-il automatiquement ma caisse ?',
          answer: 'Non. Il transmet une demande à COLOS. Une éventuelle résiliation ou souscription nécessite des démarches distinctes.',
        },
        {
          question: 'Est-ce que COLOS compare toutes les caisses maladie ?',
          answer: 'Le périmètre des assureurs et des produits étudiés doit être clarifié avec l’équipe COLOS. Il ne faut pas supposer automatiquement une couverture complète du marché. Les éventuels frais et le mode de rémunération doivent être expliqués avant tout engagement.',
        },
      ],
    },
    footerSection: {
      heading: 'Prenons le temps de parler de votre assurance maladie.',
      description: 'Prime, franchise, modèle de soins ou changement de caisse : envoyez votre demande depuis le formulaire. Ne communiquez pas de diagnostic médical dans ce formulaire.',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      officeLabel: 'Bureau',
      officeValue: 'Siège social · 1902 Evionnaz, Suisse',
      officeSalesValue: 'Bureau de vente · Rue de Lausanne 75, 1020 Renens, Suisse',
      formLabel: 'Parlons de votre assurance maladie',
      formDescription: 'Choisissez votre demande et laissez un moyen de contact. Un membre de l’équipe pourra vous recontacter.',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Téléphone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@exemple.ch',
      messageLabel: 'Votre demande (facultatif)',
      messagePlaceholder: 'Quelle question souhaitez-vous poser sur votre assurance maladie ? (sans diagnostic médical)',
      submitButton: 'Envoyer ma demande',
      sentTitle: 'Message reçu',
      sentDescription: 'Notre équipe pourra vous contacter au sujet de votre demande.',
      linkCategories: { services: 'Services', company: 'Entreprise', legal: 'Légal' },
      serviceLinks: [
        {
          label: 'Assurance maladie',
          href: '/services/assurance-sante',
        },
        {
          label: 'Calculateur de primes',
          href: '/calculator',
        },
        {
          label: 'Changer de caisse maladie',
          href: '/advice/switch-health',
        },
        {
          label: 'Conseil près de Lausanne',
          href: '/advice/lausanne',
        },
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
      brandDescription: 'COLOS SA — Conseils en assurance maladie en Suisse.',
      copyright: '© 2026 COLOS SA. Tous droits réservés.',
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
      insuranceLabel: 'Votre demande',
      insurancePlaceholder: 'Choisir un sujet',
      otherInsurance: 'Autre question sur l’assurance maladie',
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
      subtitle: 'Guides pratiques sur l’assurance maladie en Suisse.',
      heroTitlePrefix: 'Le',
      heroTitleHighlight: 'Blog',
      heroTitleSuffix: 'Assurance maladie',
      heroSubtitle: 'Guides pratiques sur l’assurance maladie en Suisse : primes, franchises, modèles de soins et changement de caisse.',
      posts: [
        {
          id: 1,
          title: 'Changer de caisse maladie pour 2027',
          excerpt: 'Délai de réception au 30 novembre 2026, lettre de résiliation, règles du 1er juillet et assurances complémentaires : le guide étape par étape.',
          image: '/images/blog-family.webp',
          date: '',
          category: 'Changement de caisse',
          readTime: '',
          href: '/advice/switch-health',
        },
        {
          id: 2,
          title: 'Assurance maladie en Suisse : franchise et modèles de soins',
          excerpt: 'Prestations de l’assurance de base, choix de la franchise, modèles alternatifs et couverture accident expliqués simplement.',
          image: '/images/blog-home.webp',
          date: '',
          category: 'Guide',
          readTime: '',
          href: '/services/assurance-sante',
        },
        {
          id: 3,
          title: 'Calculer les primes 2027 pour toute la famille',
          excerpt: 'Ajoutez votre conjoint, vos enfants ou vos parents et comparez les primes de l’assurance de base publiées sur Priminfo.',
          image: '/images/blog-travel.webp',
          date: '',
          category: 'Primes',
          readTime: '',
          href: '/calculator',
        },
      ],
      viewAll: 'Voir tous les guides',
      readArticle: 'Lire le guide',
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
      heroTitlePrefix: 'L’assurance',
      heroTitleHighlight: 'maladie',
      heroTitleSuffix: 'en Suisse',
      heroSubtitle: 'Assurance de base (LAMal), primes, franchises, modèles de soins et changement de caisse : choisissez le sujet qui vous concerne.',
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
      services: 'HEALTH INSURANCE',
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
      broker: 'Health insurance · Switzerland',
      titlePrefix: 'Swiss health insurance:',
      titleHighlight: 'understand',
      titleSuffix: 'your options.',
      description: 'Review your 2027 premium, deductible, care model or plans to switch health insurers. COLOS helps you clarify what to compare. Send a health-insurance enquiry without automatically buying or changing a policy.',
      primaryCta: 'Health insurance topics',
      secondaryCta: 'Request health insurance advice',
      startComparision: 'Explore premium options',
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
      title: 'A question about your health insurance? Let’s start there.',
      description: 'COLOS SA helps you review your Swiss health insurance: premium, deductible, care model and switching insurer. You can ask which insurers and products are considered, how the comparison is made and how the intermediary is paid.',
      detail: 'What if your current insurer already suits you? There is no need to switch just because a lower premium exists somewhere. The goal stays the same: health insurance you understand and that fits the way you use healthcare.',
      cta: 'Review my health insurance',
      imageAlt: 'Health insurance advice meeting',
      photoTitle: 'A personal conversation',
      photoDescription: 'To help you understand your options',
      steps: [
        {
          number: '01',
          title: '“My 2027 premium is going up.”',
          description: 'You have received your new premium and wonder whether your deductible and care model still fit, or whether comparing other insurers makes sense.',
        },
        {
          number: '02',
          title: '“I don’t know which deductible to choose.”',
          description: 'A higher deductible lowers the premium but increases your share of medical costs. The right choice depends on how often you need care.',
        },
        {
          number: '03',
          title: '“My situation has changed.”',
          description: 'A new child, moving to Switzerland or a new job with accident cover through your employer: often a good moment to review your basic insurance.',
        },
        {
          number: '04',
          title: '“I want to switch but worry about deadlines.”',
          description: 'To switch on 1 January 2027, your current insurer must receive your cancellation by 30 November 2026. We can help you prepare the steps.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Swiss health insurers named for information only – no partnership is implied',
      eyebrow: 'Health insurance',
      title: 'Where would you like to start?',
      description: 'You don’t need to compare everything. Start with the question that matters to you today.',
      linkLabel: 'Learn more',
      cta: 'Ask COLOS your question',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Basic health insurance (KVG/LAMal)',
          sub: 'Statutory benefits and care models',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: 'Premiums and deductibles',
          sub: '2027 premiums',
          href: '/calculator',
        },
        {
          id: 'family_children',
          label: 'Families and children',
          sub: 'Premiums for the whole household',
          href: '/calculator',
        },
        {
          id: 'general_health_question',
          label: 'Request health insurance advice',
          sub: 'The form does not generate an instant quote',
          href: '/contact',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Why COLOS',
      title: 'What really matters in your health insurance',
      description: 'A lower premium is not automatically the better solution for you. Before switching insurer or care model, ask yourself these questions.',
      cta: 'Discuss my health insurance',
      values: [
        {
          number: '01',
          title: 'Which care model suits me?',
          body: 'Standard, family doctor, HMO or telemedicine: statutory benefits are the same, but the way you access care differs.',
        },
        {
          number: '02',
          title: 'Which deductible fits my medical costs?',
          body: 'A high deductible lowers the premium but increases what you pay yourself when you need treatment.',
        },
        {
          number: '03',
          title: 'Do I need accident cover?',
          body: 'If you work at least 8 hours a week for the same employer, you are generally insured against accidents through that employer.',
        },
        {
          number: '04',
          title: 'What are the switching deadlines?',
          body: 'For 1 January 2027, your cancellation must be received by 30 November 2026. Switching on 1 July is subject to specific conditions.',
        },
        {
          number: '05',
          title: 'Is my supplementary cover affected?',
          body: 'Basic and supplementary insurance are separate contracts with their own deadlines and acceptance conditions.',
        },
      ],
      metrics: [
        {
          value: 'KVG',
          label: 'Basic health insurance',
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
      title: 'Frequently asked questions about Swiss health insurance',
      description: 'Clear answers to the questions people ask before reviewing their health insurance in Switzerland.',
      footerText: 'COLOS receives your enquiry and may contact you to discuss your needs. Submitting a form does not cancel or create insurance. The insurers/products considered and any compensation arrangements should be clarified before you commit.',
      footerCta: 'Request health insurance advice',
      items: [
        {
          question: 'What should I compare in Swiss basic health insurance?',
          answer: 'Compare the premium for your residence, deductible, care model and accident coverage. Statutory basic benefits are defined by law; access rules may differ by model.',
        },
        {
          question: 'What is the deadline to switch for 2027?',
          answer: 'For a switch effective 1 January 2027, your current insurer must receive cancellation by 30 November 2026. Do not delay official action while waiting for advice.',
          link: {
            label: 'Read the Priminfo FAQ (FOPH)',
            href: 'https://www.priminfo.admin.ch/en/faq',
          },
        },
        {
          question: 'Can I switch insurers with a CHF 2,500 deductible?',
          answer: 'A year-end switch can generally be made within the applicable deadline. The ordinary 1 July option requires a standard deductible and unrestricted standard care model.',
        },
        {
          question: 'Can a health insurer refuse me because of my health?',
          answer: 'Compulsory basic health insurers must generally accept eligible people in their operating area regardless of health. Different acceptance terms apply to supplementary cover.',
        },
        {
          question: 'Do I need to move my supplementary policy too?',
          answer: 'No. Basic and supplementary policies may be with different insurers. Do not cancel an existing supplementary policy before confirming acceptance and terms of a replacement.',
        },
        {
          question: 'Does the calculator show an official binding premium?',
          answer: 'The calculator uses the basic health insurance premiums published on Priminfo (FOPH) for your municipality, year of birth, deductible and accident cover. The amounts are indicative; only the insurer’s offer is binding.',
        },
        {
          question: 'Does the form automatically switch my insurer?',
          answer: 'No. Submitting a request does not cancel or take out insurance.',
        },
        {
          question: 'Does COLOS compare every Swiss health insurer?',
          answer: 'Ask COLOS which insurers and products are included. Full-market coverage should not be assumed without evidence. Any service charges and how the intermediary is paid must be clarified before a binding engagement.',
        },
      ],
    },
    footerSection: {
      heading: 'Talk to us about health insurance.',
      description: 'Premium, deductible, care model or switching insurer: send us your enquiry using the form. Do not include medical diagnoses in the initial form.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      officeLabel: 'Office',
      officeValue: 'Registered office · 1902 Evionnaz, Switzerland',
      officeSalesValue: 'Sales office · Rue de Lausanne 75, 1020 Renens, Switzerland',
      formLabel: 'Talk to us about health insurance',
      formDescription: 'Choose what you need help with and provide a contact method so our team can get in touch.',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Phone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@example.ch',
      messageLabel: 'Your enquiry (optional)',
      messagePlaceholder: 'What would you like to ask about your health insurance? (no medical diagnoses)',
      submitButton: 'Send my request',
      sentTitle: 'Message received',
      sentDescription: 'Our team can get in touch about your request.',
      linkCategories: { services: 'Services', company: 'Company', legal: 'Legal' },
      serviceLinks: [
        {
          label: 'Health insurance',
          href: '/services/assurance-sante',
        },
        {
          label: 'Premium calculator',
          href: '/calculator',
        },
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
      brandDescription: 'COLOS SA — Health insurance advice in Switzerland.',
      copyright: '© 2026 COLOS SA. All rights reserved.',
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
      insuranceLabel: 'Your enquiry',
      insurancePlaceholder: 'Choose a topic',
      otherInsurance: 'Other health insurance question',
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
      subtitle: 'Practical guides to Swiss health insurance.',
      heroTitlePrefix: 'The',
      heroTitleHighlight: 'Blog',
      heroTitleSuffix: 'Health insurance',
      heroSubtitle: 'Practical guides to Swiss health insurance: premiums, deductibles, care models and switching insurer.',
      posts: [
        {
          id: 1,
          title: 'Swiss health insurance: deductibles and care models',
          excerpt: 'Basic insurance benefits, choosing a deductible, alternative care models and accident cover explained clearly.',
          image: '/images/blog-home.webp',
          date: '',
          category: 'Guide',
          readTime: '',
          href: '/services/assurance-sante',
        },
        {
          id: 2,
          title: 'Calculate 2027 premiums for the whole family',
          excerpt: 'Add your partner, children or parents and compare the basic insurance premiums published on Priminfo.',
          image: '/images/blog-travel.webp',
          date: '',
          category: 'Premiums',
          readTime: '',
          href: '/calculator',
        },
        {
          id: 3,
          title: 'New to Switzerland? Ask about basic health insurance',
          excerpt: 'Newcomers generally have three months to take out basic health insurance. Send COLOS your question.',
          image: '/images/blog-family.webp',
          date: '',
          category: 'Newcomers',
          readTime: '',
          href: '/contact',
        },
      ],
      viewAll: 'View all guides',
      readArticle: 'Read the guide',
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
      heroTitlePrefix: 'Swiss',
      heroTitleHighlight: 'health',
      heroTitleSuffix: 'insurance',
      heroSubtitle: 'Basic health insurance (KVG/LAMal), premiums, deductibles, care models and switching insurer: choose the topic that concerns you.',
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
      services: 'KRANKENVERSICHERUNG',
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
      broker: 'Krankenversicherung · Schweiz',
      titlePrefix: 'Krankenkasse in der Schweiz:',
      titleHighlight: 'Ihre Möglichkeiten',
      titleSuffix: 'verstehen.',
      description: 'Prämien 2027, Franchise, Versicherungsmodell oder Krankenkassenwechsel? COLOS unterstützt Sie dabei, Ihre Situation zu klären und wichtige Unterschiede zu verstehen. Senden Sie eine Beratungsanfrage – ohne automatischen Vertragsabschluss.',
      primaryCta: 'Themen der Krankenversicherung',
      secondaryCta: 'Krankenkassenberatung anfragen',
      startComparision: 'Prämien prüfen',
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
      title: 'Eine Frage zu Ihrer Krankenkasse? Fangen wir dort an.',
      description: 'COLOS SA begleitet Sie bei der Prüfung Ihrer Krankenversicherung in der Schweiz: Prämie, Franchise, Versicherungsmodell und Kassenwechsel. Sie können nachfragen, welche Versicherer und Produkte berücksichtigt werden, wie der Vergleich erfolgt und wie die Vermittlung vergütet wird.',
      detail: 'Und wenn Ihre heutige Krankenkasse bereits passt? Ein Wechsel ist nicht nötig, nur weil irgendwo eine tiefere Prämie existiert. Ziel bleibt eine Krankenversicherung, die Sie verstehen und die zu Ihrer Art passt, medizinische Leistungen zu beanspruchen.',
      cta: 'Meine Krankenversicherung prüfen',
      imageAlt: 'Beratungsgespräch zur Krankenversicherung',
      photoTitle: 'Persönliches Gespräch',
      photoDescription: 'Damit Sie Ihre Möglichkeiten besser verstehen',
      steps: [
        {
          number: '01',
          title: '«Meine Prämie 2027 steigt.»',
          description: 'Sie haben Ihre neue Prämie erhalten und fragen sich, ob Franchise und Versicherungsmodell noch passen oder ob sich ein Vergleich lohnt.',
        },
        {
          number: '02',
          title: '«Ich weiss nicht, welche Franchise passt.»',
          description: 'Eine höhere Franchise senkt die Prämie, erhöht aber Ihre Kostenbeteiligung bei Arztbesuchen und Behandlungen.',
        },
        {
          number: '03',
          title: '«Meine Situation hat sich verändert.»',
          description: 'Geburt eines Kindes, Zuzug in die Schweiz oder neue Stelle mit Unfallversicherung über den Arbeitgeber: Oft ist das der richtige Moment, die Grundversicherung zu prüfen.',
        },
        {
          number: '04',
          title: '«Ich möchte wechseln, habe aber Angst vor den Fristen.»',
          description: 'Für den Wechsel per 1. Januar 2027 muss die Kündigung bis zum 30. November 2026 bei Ihrer bisherigen Kasse eintreffen. Wir helfen Ihnen, die Schritte vorzubereiten.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Schweizer Krankenversicherer zur Information genannt – keine Partnerschaft impliziert',
      eyebrow: 'Krankenversicherung',
      title: 'Mit welchem Thema möchten Sie beginnen?',
      description: 'Sie müssen nicht alles vergleichen. Beginnen Sie mit der Frage, die Sie heute beschäftigt.',
      linkLabel: 'Entdecken',
      cta: 'Frage an COLOS senden',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Grundversicherung (KVG)',
          sub: 'Gesetzliche Leistungen und Modelle',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: 'Prämien und Franchise',
          sub: 'Prämien 2027',
          href: '/calculator',
        },
        {
          id: 'switch_health',
          label: 'Krankenkasse wechseln',
          sub: 'Fristen 2027',
          href: '/advice/switch-health',
        },
        {
          id: 'family_children',
          label: 'Familien und Kinder',
          sub: 'Prämien für den ganzen Haushalt',
          href: '/calculator',
        },
        {
          id: 'health_quote',
          label: 'Offerte anfragen',
          sub: 'Persönliche Anfrage',
          href: '/advice/health-quote',
        },
        {
          id: 'general_health_question',
          label: 'Beratung anfragen',
          sub: 'Das Formular berechnet keinen Tarif',
          href: '/contact',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Warum COLOS',
      title: 'Worauf es bei Ihrer Krankenversicherung wirklich ankommt',
      description: 'Eine tiefere Prämie ist nicht automatisch die bessere Lösung für Sie. Stellen Sie sich vor einem Kassen- oder Modellwechsel diese Fragen.',
      cta: 'Meine Krankenversicherung besprechen',
      values: [
        {
          number: '01',
          title: 'Welches Versicherungsmodell passt zu mir?',
          body: 'Standard, Hausarzt, HMO oder Telmed: Die gesetzlichen Leistungen sind gleich, der Zugang zur Behandlung unterscheidet sich.',
        },
        {
          number: '02',
          title: 'Welche Franchise passt zu meinen Gesundheitskosten?',
          body: 'Eine hohe Franchise senkt die Prämie, erhöht aber Ihren Anteil bei einer Behandlung.',
        },
        {
          number: '03',
          title: 'Brauche ich die Unfalldeckung?',
          body: 'Wer mindestens 8 Stunden pro Woche beim gleichen Arbeitgeber arbeitet, ist in der Regel über diesen gegen Unfälle versichert.',
        },
        {
          number: '04',
          title: 'Welche Fristen gelten für den Wechsel?',
          body: 'Für den 1. Januar 2027 muss die Kündigung bis zum 30. November 2026 eintreffen. Für den Wechsel per 1. Juli gelten besondere Voraussetzungen.',
        },
        {
          number: '05',
          title: 'Sind meine Zusatzversicherungen betroffen?',
          body: 'Grund- und Zusatzversicherung sind getrennte Verträge mit eigenen Fristen und Aufnahmebedingungen.',
        },
      ],
      metrics: [
        {
          value: 'KVG',
          label: 'Grundversicherung',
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
      title: 'Transparenz bei der Krankenkassenberatung',
      description: 'Wenn Sie COLOS zu Ihrer Krankenversicherung kontaktieren, sollten Sie nachvollziehen können, welche Dienstleistungen angeboten werden und welche Versicherer und Produkte tatsächlich geprüft werden. Ob für Ihre Anfrage Kosten entstehen und wie eine allfällige Vermittlung vergütet wird, sollte vor einem verbindlichen Auftrag transparent erklärt werden.',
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
      title: 'Häufige Fragen zur Krankenversicherung',
      description: 'Konkrete Antworten auf Fragen, die sich vor der Prüfung der Krankenkasse in der Schweiz stellen.',
      footerText: 'COLOS nimmt Ihre Anfrage entgegen und kann Sie kontaktieren. Mit dem Formular kündigen oder schliessen Sie keinen Versicherungsvertrag ab. Welche Versicherer und Produkte einbezogen werden und welche Vergütung gilt, ist vor einer Beauftragung zu klären.',
      footerCta: 'Krankenkassenberatung anfragen',
      items: [
        {
          question: 'Was sollte ich beim Krankenkassenvergleich prüfen?',
          answer: 'Vergleichen Sie die Prämie für Ihren Wohnort, Franchise, Versicherungsmodell und Unfalldeckung. Die gesetzlichen Grundleistungen sind festgelegt; die Regeln für die erste Anlaufstelle können sich unterscheiden.',
        },
        {
          question: 'Bis wann muss ich für 2027 kündigen?',
          answer: 'Für den Wechsel per 1. Januar 2027 muss die Kündigung bis zum 30. November 2026 bei der bisherigen Kasse eintreffen. Warten Sie nicht auf ein Beratungsgespräch.',
          link: {
            label: 'FAQ von Priminfo (BAG) lesen',
            href: 'https://www.priminfo.admin.ch/de/faq',
          },
        },
        {
          question: 'Kann ich mit einer Franchise von CHF 2’500 die Krankenkasse wechseln?',
          answer: 'Ein ordentlicher Wechsel auf den 1. Januar ist grundsätzlich fristgerecht möglich. Der reguläre Wechsel per 1. Juli setzt die ordentliche Franchise und das Standardmodell mit freier Arztwahl voraus.',
        },
        {
          question: 'Darf mich eine Krankenkasse wegen Krankheit ablehnen?',
          answer: 'In der obligatorischen Grundversicherung besteht für versicherungspflichtige Personen innerhalb des Tätigkeitsgebiets grundsätzlich Aufnahmeverpflichtung. Bei Zusatzversicherungen gelten andere Regeln.',
        },
        {
          question: 'Muss ich meine Zusatzversicherung mitwechseln?',
          answer: 'Nein. Grund- und Zusatzversicherung können bei unterschiedlichen Anbietern geführt werden. Eine Zusatzversicherung sollte nicht ohne Prüfung und schriftliche Bestätigung einer neuen Deckung gekündigt werden.',
        },
        {
          question: 'Zeigt der Rechner einen verbindlichen Preis?',
          answer: 'Der Prämienrechner übernimmt die auf Priminfo (BAG) veröffentlichten Prämien der Grundversicherung für Ihren Wohnort, Jahrgang, Ihre Franchise und Unfalldeckung. Die Beträge sind unverbindlich; massgebend ist die Offerte des Versicherers.',
        },
        {
          question: 'Wechselt das Formular meine Krankenkasse automatisch?',
          answer: 'Nein. Das Formular übermittelt eine Anfrage und kündigt oder schliesst keine Police ab.',
        },
        {
          question: 'Vergleicht COLOS alle Krankenkassen?',
          answer: 'Der konkrete Umfang der berücksichtigten Versicherer und Produkte sollte mit COLOS geklärt werden. Ein vollständiger Marktvergleich darf nicht ungeprüft vorausgesetzt werden. Allfällige Gebühren und die Vergütung sind vor einer verbindlichen Beauftragung transparent zu klären.',
        },
      ],
    },
    footerSection: {
      heading: 'Sprechen wir über Ihre Krankenkasse.',
      description: 'Prämie, Franchise, Versicherungsmodell oder Kassenwechsel: Senden Sie uns Ihre Anfrage über das Formular. Bitte keine Diagnosen im Erstkontaktformular.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      officeLabel: 'Büro',
      officeValue: 'Hauptsitz · 1902 Evionnaz, Schweiz',
      officeSalesValue: 'Verkaufsbüro · Rue de Lausanne 75, 1020 Renens, Schweiz',
      formLabel: 'Wir sprechen über Ihre Krankenkasse',
      formDescription: 'Wählen Sie Ihr Anliegen und hinterlassen Sie Ihre Kontaktdaten, damit sich unser Team bei Ihnen melden kann.',
      fullNameLabel: 'Vollständiger Name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Telefon',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'E-Mail',
      emailFieldPlaceholder: 'marie@beispiel.ch',
      messageLabel: 'Ihr Anliegen (optional)',
      messagePlaceholder: 'Welche Frage haben Sie zu Ihrer Krankenversicherung? (ohne Diagnosen)',
      submitButton: 'Anfrage senden',
      sentTitle: 'Nachricht erhalten',
      sentDescription: 'Unser Team kann Sie zu Ihrer Anfrage kontaktieren.',
      linkCategories: { services: 'Dienstleistungen', company: 'Unternehmen', legal: 'Rechtliches' },
      serviceLinks: [
        {
          label: 'Krankenversicherung',
          href: '/services/assurance-sante',
        },
        {
          label: 'Prämienrechner',
          href: '/calculator',
        },
        {
          label: 'Krankenkasse wechseln',
          href: '/advice/switch-health',
        },
        {
          label: 'Krankenkassenofferte',
          href: '/advice/health-quote',
        },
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
      brandDescription: 'COLOS SA — Beratung zur Krankenversicherung in der Schweiz.',
      copyright: '© 2026 COLOS SA. Alle Rechte vorbehalten.',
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
      insuranceLabel: 'Ihr Anliegen',
      insurancePlaceholder: 'Thema wählen',
      otherInsurance: 'Andere Frage zur Krankenversicherung',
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
      subtitle: 'Praktische Ratgeber zur Krankenversicherung in der Schweiz.',
      heroTitlePrefix: 'Der',
      heroTitleHighlight: 'Blog',
      heroTitleSuffix: 'Krankenversicherung',
      heroSubtitle: 'Praktische Ratgeber zur Krankenversicherung in der Schweiz: Prämien, Franchise, Versicherungsmodelle und Kassenwechsel.',
      posts: [
        {
          id: 1,
          title: 'Krankenkasse wechseln für 2027',
          excerpt: 'Eingang der Kündigung bis 30. November 2026, Musterbrief, Wechsel per 1. Juli und Zusatzversicherungen: der Ratgeber Schritt für Schritt.',
          image: '/images/blog-family.webp',
          date: '',
          category: 'Kassenwechsel',
          readTime: '',
          href: '/advice/switch-health',
        },
        {
          id: 2,
          title: 'Krankenversicherung in der Schweiz: Franchise und Modelle',
          excerpt: 'Leistungen der Grundversicherung, Wahl der Franchise, alternative Modelle und Unfalldeckung verständlich erklärt.',
          image: '/images/blog-home.webp',
          date: '',
          category: 'Ratgeber',
          readTime: '',
          href: '/services/assurance-sante',
        },
        {
          id: 3,
          title: 'Prämien 2027 für die ganze Familie berechnen',
          excerpt: 'Fügen Sie Partner/in, Kinder oder Eltern hinzu und vergleichen Sie die auf Priminfo veröffentlichten Prämien der Grundversicherung.',
          image: '/images/blog-travel.webp',
          date: '',
          category: 'Prämien',
          readTime: '',
          href: '/calculator',
        },
      ],
      viewAll: 'Alle Ratgeber ansehen',
      readArticle: 'Ratgeber lesen',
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
      heroTitlePrefix: 'Die',
      heroTitleHighlight: 'Krankenversicherung',
      heroTitleSuffix: 'in der Schweiz',
      heroSubtitle: 'Grundversicherung (KVG), Prämien, Franchise, Versicherungsmodelle und Kassenwechsel: Wählen Sie das Thema, das Sie betrifft.',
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
