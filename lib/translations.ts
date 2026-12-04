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
}

const translations: Record<Language, Translation> = {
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
      titlePrefix: 'Vos assurances en Suisse,',
      titleHighlight: 'expliquées',
      titleSuffix: 'simplement.',
      description: 'Assurance maladie, voiture, ménage, responsabilité civile, prévoyance, protection juridique, voyage ou animaux : COLOS SA vous aide à comprendre vos contrats et à comparer les options. Pour l’assurance maladie, comparez les primes 2027 en ligne ; pour les autres assurances, envoyez une demande en quelques questions.',
      primaryCta: 'Découvrir nos assurances',
      secondaryCta: 'Demander un conseil',
      startComparision: 'Comparer les primes maladie',
      scrollIndicator: 'Défiler',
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
      description: 'COLOS SA vous accompagne dans l’examen de vos assurances en Suisse : assurance maladie, véhicule, ménage, responsabilité civile, prévoyance, protection juridique, voyage et animaux. Vous pouvez demander quels assureurs et quels produits sont pris en considération et comment la comparaison est réalisée.',
      detail: 'Et si votre assurance actuelle vous convient déjà ? Il n’est pas nécessaire de changer de contrat simplement parce qu’une autre offre existe. L’objectif reste le même : une assurance que vous comprenez et qui correspond à vos besoins.',
      cta: 'Faire le point sur mes assurances',
      imageAlt: 'Entretien de conseil en assurances',
      photoTitle: 'Un échange personnalisé',
      photoDescription: 'Pour mieux comprendre vos options',
      steps: [
        {
          number: '01',
          title: '« Ma prime maladie 2027 augmente. »',
          description: 'Comparez les primes de l’assurance de base avec notre calculateur, puis faites examiner franchise, modèle de soins et complémentaires.',
        },
        {
          number: '02',
          title: '« J’achète une voiture ou je déménage. »',
          description: 'Assurance véhicule, ménage ou responsabilité civile : décrivez votre situation en quelques questions et recevez un conseil adapté.',
        },
        {
          number: '03',
          title: '« Ma famille s’agrandit. »',
          description: 'Assurance du nouveau-né, prévoyance, protection juridique : certains changements de vie justifient de revoir plusieurs contrats à la fois.',
        },
        {
          number: '04',
          title: '« J’ai reçu une offre, mais j’hésite. »',
          description: 'Le prix ne dit pas tout. Franchise, exclusions, plafonds et délais de résiliation méritent d’être examinés avant de décider.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Assureurs du marché suisse cités à titre informatif — aucune relation de partenariat n’est sous-entendue',
      eyebrow: 'Nos assurances',
      title: 'Quelle assurance souhaitez-vous examiner ?',
      description: 'Assurance maladie avec calculateur de primes ; pour les autres assurances, une demande courte suffit.',
      linkLabel: 'Découvrir',
      cta: 'Poser ma question à COLOS',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Assurance maladie',
          sub: 'LAMal et complémentaires',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: 'Primes maladie 2027',
          sub: 'Calculateur en ligne',
          href: '/calculator',
        },
        {
          id: 'family_children',
          label: 'Familles et enfants',
          sub: 'Assurance maladie du foyer',
          href: '/advice/health-family',
        },
        {
          id: 'car',
          label: 'Assurance voiture',
          sub: 'RC et casco',
          href: '/services/assurance-voiture',
        },
        {
          id: 'household',
          label: 'Ménage et RC privée',
          sub: 'Biens et tiers',
          href: '/services/assurance-habitation',
        },
        {
          id: 'life_pension',
          label: 'Vie et prévoyance',
          sub: '3e pilier',
          href: '/services/assurance-vie',
        },
        {
          id: 'legal_protection',
          label: 'Protection juridique',
          sub: 'Privé et circulation',
          href: '/services/assurance-protection-juridique',
        },
        {
          id: 'travel',
          label: 'Assurance voyage',
          sub: 'Annulation et assistance',
          href: '/services/assurance-voyage',
        },
        {
          id: 'pets',
          label: 'Assurance animaux',
          sub: 'Chiens et chats',
          href: '/services/assurance-animaux',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Pourquoi COLOS',
      title: 'Ce qui compte vraiment dans un comparatif d’assurances',
      description: 'Une prime plus basse ne signifie pas forcément une meilleure assurance. Avant de changer de contrat, posez-vous ces questions.',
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
          body: 'Franchise, quote-part ou participation : ce montant fait une grande différence en cas de sinistre ou de soins.',
        },
        {
          number: '03',
          title: 'Quelles situations sont exclues ?',
          body: 'Une assurance peut couvrir certains événements, mais prévoir des exclusions ou des plafonds particuliers.',
        },
        {
          number: '04',
          title: 'Quand puis-je modifier ou résilier ?',
          body: 'Les délais varient selon l’assurance : 30 novembre pour l’assurance maladie de base, échéances contractuelles pour les autres.',
        },
        {
          number: '05',
          title: 'Ai-je déjà une couverture similaire ?',
          body: 'Certains risques sont parfois couverts deux fois, par exemple par l’assurance ménage et une autre police.',
        },
      ],
      metrics: [
        {
          value: '8',
          label: 'Types d’assurance',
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
          label: 'Formulaire de demande',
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
      title: 'Questions fréquentes avant de demander un conseil',
      description: 'Des réponses concrètes aux questions que l’on se pose avant de revoir ses assurances en Suisse.',
      footerText: 'COLOS reçoit votre demande et peut vous contacter pour examiner votre situation. Une demande n’annule ni ne conclut un contrat ; les assureurs et produits pris en considération sont à clarifier avant tout engagement.',
      footerCta: 'Demander un conseil en assurances',
      items: [
        {
          question: 'Pour quelles assurances puis-je demander un conseil ?',
          answer: 'Assurance maladie de base et complémentaires, assurance voiture et moto, ménage, responsabilité civile privée, vie et prévoyance (3e pilier), protection juridique, voyage et animaux. Vous pouvez mentionner plusieurs sujets dans une même demande.',
        },
        {
          question: 'Comment comparer les primes d’assurance maladie ?',
          answer: 'Notre calculateur reprend les primes de l’assurance de base publiées sur Priminfo (OFSP) pour votre localité, votre année de naissance, votre franchise et votre couverture accident. Les montants sont indicatifs : seule l’offre de l’assureur fait foi.',
        },
        {
          question: 'Comment obtenir une offre pour une assurance voiture, ménage ou voyage ?',
          answer: 'Choisissez l’assurance dans le formulaire et répondez à quelques questions (par exemple le type de véhicule ou de logement). COLOS vous recontacte : aucune prime n’est calculée automatiquement pour ces assurances.',
        },
        {
          question: 'Quelle est la date limite pour changer de caisse maladie ?',
          answer: 'Pour un changement au 1er janvier, votre assureur actuel doit recevoir la résiliation au plus tard le 30 novembre. Vérifiez les règles officielles de Priminfo et n’attendez pas la réponse à une demande de conseil.',
          link: {
            label: 'Consulter la FAQ Priminfo (OFSP)',
            href: 'https://www.priminfo.admin.ch/fr/faq',
          },
        },
        {
          question: 'La caisse maladie peut-elle me refuser en raison de mon état de santé ?',
          answer: 'L’assurance de base ne peut en principe pas refuser une personne soumise à l’obligation d’assurance dans sa zone d’activité. Les complémentaires, comme d’autres assurances privées, peuvent prévoir un questionnaire et des conditions d’admission.',
        },
        {
          question: 'Dois-je changer d’assurance si je contacte COLOS ?',
          answer: 'Non. Vous pouvez demander à comprendre une couverture ou à comparer des options. Une prise de contact ne résilie aucun contrat et ne vous oblige pas à en souscrire un nouveau.',
        },
        {
          question: 'Est-ce que COLOS compare toutes les compagnies ?',
          answer: 'Le périmètre des assureurs et des produits étudiés dépend de l’assurance et de votre situation ; il est à clarifier avec l’équipe. Il ne faut pas supposer automatiquement une couverture complète du marché.',
        },
        {
          question: 'Comment vérifier les informations légales de COLOS ?',
          answer: 'COLOS SA est inscrite au registre du commerce du canton du Valais (UID CHE-298.621.528). Ses coordonnées et son numéro FINMA figurent dans les mentions légales.',
          link: {
            label: 'Mentions légales',
            href: '/impressum',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Prenons le temps de parler de vos assurances.',
      description: 'Assurance maladie, véhicule, ménage, prévoyance ou toute autre assurance : envoyez votre demande depuis le formulaire. Ne communiquez pas de diagnostic médical dans ce formulaire.',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      officeLabel: 'Bureau',
      officeValue: 'Siège social · Route du Simplon 51, 1902 Evionnaz, Suisse',
      officeSalesValue: 'Bureau de vente · Rue de Lausanne 75, 1020 Renens, Suisse',
      formLabel: 'Votre demande de conseil',
      formDescription: 'Choisissez l’assurance concernée, répondez à quelques questions et laissez un moyen de contact.',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Téléphone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@exemple.ch',
      messageLabel: 'Votre demande (facultatif)',
      messagePlaceholder: 'Quelle question souhaitez-vous poser sur vos assurances ? (sans diagnostic médical)',
      submitButton: 'Envoyer ma demande',
      sentTitle: 'Message reçu',
      sentDescription: 'Notre équipe pourra vous contacter au sujet de votre demande.',
      linkCategories: { services: 'Services', company: 'Entreprise', legal: 'Légal' },
      companyLinks: [
        { label: 'À propos', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Politique de confidentialité', href: '/privacy' },
        { label: 'Mentions légales', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA — Courtage et conseil en assurances en Suisse.',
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
      insuranceLabel: 'Type d’assurance',
      insurancePlaceholder: 'Choisir une assurance',
      otherInsurance: 'Autre demande',
      formNote: 'En envoyant ce formulaire, vous acceptez que COLOS vous contacte au sujet de votre demande. L’envoi ne souscrit aucune assurance.',
      errorMessage: 'Votre demande n’a pas pu être envoyée. Réessayez ou contactez-nous par téléphone ou par e-mail.',
      sendingLabel: 'Envoi en cours…',
      finmaLinkLabel: 'Vérifier dans le registre officiel',
      finmaLink: 'https://www.finma.ch/fr/autorisation/intermediation-dassurance/registersuche/',
    },
    blog: {
      headerLabel: 'NOTRE BLOG',
      headingPrefix: 'Dernières nouvelles &',
      headingHighlight: 'mises à jour',
      headingSuffix: '',
      subtitle: 'Guides pratiques sur l’assurance maladie en Suisse.',
      heroTitlePrefix: 'Guides et conseils sur les assurances en Suisse',
      heroTitleHighlight: '',
      heroTitleSuffix: '',
      heroSubtitle: 'Retrouvez des informations pratiques pour mieux comprendre vos assurances, comparer vos besoins et préparer vos démarches. De l’assurance maladie à la mobilité, au logement et à la prévoyance, nos guides vous orientent vers les protections à examiner. Pour une offre adaptée à votre situation, contactez COLOS.',
      posts: [
        {
          id: 1,
          title: 'Changer de caisse maladie',
          excerpt: 'Délai de réception au 30 novembre, lettre de résiliation, règles du 1er juillet et assurances complémentaires : le guide étape par étape.',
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
    privacyPage: {
      backLabel: '← Retour',
      title: 'Politique de confidentialité',
      lastUpdated: 'Dernière mise à jour : novembre 2026',
      sections: [
        {
          heading: '1. Responsable du traitement',
          body: [
            'Le responsable du traitement des données personnelles collectées via ce site est :',
            'COLOS SA, société anonyme\nRoute du Simplon 51, 1902 Evionnaz, Suisse\ninfo@colos.ch',
            'Inscrite au registre du commerce du canton du Valais · UID CHE-298.621.528 · CH-ID CH-621-3010303-5. Extrait officiel : https://vb.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-298.621.528',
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
      title: 'Mentions légales',
      subtitle: 'COLOS SA',
      siteOwnerHeading: 'Responsable du site',
      hqLabel: 'Siège : Route du Simplon 51, 1902 Evionnaz',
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
      heroTitleHighlight: 'assurances',
      heroTitleSuffix: 'en Suisse',
      heroSubtitle: 'Assurance maladie avec calculateur de primes, et pour toutes les autres assurances – voiture, ménage, responsabilité civile, prévoyance, protection juridique, voyage, animaux – une demande en quelques questions.',
    },
  },
  en: {
    navigation: {
      home: 'HOME',
      about: 'ABOUT US',
      services: 'INSURANCE',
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
      titleHighlight: 'clearly',
      titleSuffix: 'explained.',
      description: 'Health, car, household, liability, pension, legal protection, travel or pet insurance: COLOS SA helps you understand your policies and compare options. Compare 2027 health insurance premiums online; for every other insurance, send a request with a few questions.',
      primaryCta: 'Our insurance',
      secondaryCta: 'Ask for advice',
      startComparision: 'Compare health premiums',
      scrollIndicator: 'Scroll',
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
      title: 'A question about your insurance? Let’s start there.',
      description: 'COLOS SA helps you review your insurance in Switzerland: health, vehicle, household, liability, pension, legal protection, travel and pets. You can ask which insurers and products are considered and how the comparison is made.',
      detail: 'What if your current insurance already suits you? There is no need to switch just because another offer exists. The goal stays the same: insurance you understand and that fits your needs.',
      cta: 'Review my insurance',
      imageAlt: 'Insurance advice meeting',
      photoTitle: 'A personal conversation',
      photoDescription: 'To help you understand your options',
      steps: [
        {
          number: '01',
          title: '“My 2027 health premium is going up.”',
          description: 'Compare basic health insurance premiums with our calculator, then have your deductible, care model and supplementary cover reviewed.',
        },
        {
          number: '02',
          title: '“I’m buying a car or moving home.”',
          description: 'Car, household or liability insurance: describe your situation with a few questions and get tailored advice.',
        },
        {
          number: '03',
          title: '“Our family is growing.”',
          description: 'Baby health insurance, pension, legal protection: some life events are a good moment to review several policies at once.',
        },
        {
          number: '04',
          title: '“I’ve received an offer but I’m not sure.”',
          description: 'Price is not everything. Deductibles, exclusions, limits and cancellation deadlines deserve a closer look before you decide.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Swiss insurers named for information only – no partnership is implied',
      eyebrow: 'Our insurance',
      title: 'Which insurance would you like to review?',
      description: 'Health insurance with a premium calculator; for every other insurance, a short request is enough.',
      linkLabel: 'Learn more',
      cta: 'Ask COLOS your question',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Health insurance',
          sub: 'Basic and supplementary',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: '2027 health premiums',
          sub: 'Online calculator',
          href: '/calculator',
        },
        {
          id: 'family_children',
          label: 'Families and children',
          sub: 'Household health insurance',
          href: '/advice/health-family',
        },
        {
          id: 'car',
          label: 'Car insurance',
          sub: 'Liability and comprehensive',
          href: '/services/assurance-voiture',
        },
        {
          id: 'household',
          label: 'Household and liability',
          sub: 'Belongings and third parties',
          href: '/services/assurance-habitation',
        },
        {
          id: 'life_pension',
          label: 'Life and pension',
          sub: 'Pillar 3',
          href: '/services/assurance-vie',
        },
        {
          id: 'legal_protection',
          label: 'Legal protection',
          sub: 'Private and traffic',
          href: '/services/assurance-protection-juridique',
        },
        {
          id: 'travel',
          label: 'Travel insurance',
          sub: 'Cancellation and assistance',
          href: '/services/assurance-voyage',
        },
        {
          id: 'pets',
          label: 'Pet insurance',
          sub: 'Dogs and cats',
          href: '/services/assurance-animaux',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Why COLOS',
      title: 'What really matters when comparing insurance',
      description: 'A lower premium is not automatically better insurance. Before switching, ask yourself these questions.',
      cta: 'Discuss my policies',
      values: [
        {
          number: '01',
          title: 'Which risks are actually covered?',
          body: 'Two products with the same name can offer different benefits.',
        },
        {
          number: '02',
          title: 'How much do I pay myself?',
          body: 'Deductibles, co-payments or excesses make a big difference when you claim or need treatment.',
        },
        {
          number: '03',
          title: 'Which situations are excluded?',
          body: 'A policy may cover certain events but still include exclusions or specific limits.',
        },
        {
          number: '04',
          title: 'When can I change or cancel?',
          body: 'Deadlines vary: 30 November for basic health insurance, contractual dates for other policies.',
        },
        {
          number: '05',
          title: 'Do I already have similar cover?',
          body: 'Some risks end up insured twice, for example by household insurance and another policy.',
        },
      ],
      metrics: [
        {
          value: '8',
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
          label: 'Request form',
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
      title: 'Frequently asked questions before asking for advice',
      description: 'Clear answers to the questions people ask before reviewing their insurance in Switzerland.',
      footerText: 'COLOS receives your enquiry and may contact you to discuss your needs. Submitting a form does not cancel or create insurance; the insurers and products considered should be clarified before you commit.',
      footerCta: 'Ask for insurance advice',
      items: [
        {
          question: 'Which types of insurance can I ask about?',
          answer: 'Basic and supplementary health insurance, car and motorbike, household contents, personal liability, life and pension (pillar 3), legal protection, travel and pets. You can mention several topics in one request.',
        },
        {
          question: 'How do I compare health insurance premiums?',
          answer: 'Our calculator uses the basic health insurance premiums published on Priminfo (FOPH) for your municipality, year of birth, deductible and accident cover. The amounts are indicative; only the insurer’s offer is binding.',
        },
        {
          question: 'How do I get an offer for car, household or travel insurance?',
          answer: 'Choose the insurance in the form and answer a few questions, such as your vehicle or home type. COLOS will get back to you; no premium is calculated automatically for these types of insurance.',
        },
        {
          question: 'What is the deadline to switch health insurer?',
          answer: 'For a switch effective 1 January, your current insurer must receive cancellation by 30 November. Do not delay official action while waiting for advice.',
          link: {
            label: 'Read the Priminfo FAQ (FOPH)',
            href: 'https://www.priminfo.admin.ch/en/faq',
          },
        },
        {
          question: 'Can a health insurer refuse me because of my health?',
          answer: 'Basic health insurers must generally accept eligible people in their area. Supplementary cover, like other private insurance, may involve health questions and acceptance conditions.',
        },
        {
          question: 'Do I have to change my insurance if I contact COLOS?',
          answer: 'No. You can ask to understand a policy or compare options. Getting in touch does not cancel any contract or commit you to a new one.',
        },
        {
          question: 'Does COLOS compare every insurer?',
          answer: 'Which insurers and products are considered depends on the type of insurance and your situation, and should be clarified with the team. Full-market coverage should not be assumed.',
        },
        {
          question: 'How can I check COLOS’s company details?',
          answer: 'COLOS SA is registered in the commercial register of the canton of Valais (UID CHE-298.621.528). Contact details and the FINMA number are in the legal notice.',
          link: {
            label: 'Legal notice',
            href: '/impressum',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Let’s talk about your insurance.',
      description: 'Health, vehicle, household, pension or any other insurance: send us your enquiry using the form. Please do not include medical diagnoses in the form.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      officeLabel: 'Office',
      officeValue: 'Registered office · Route du Simplon 51, 1902 Evionnaz, Switzerland',
      officeSalesValue: 'Sales office · Rue de Lausanne 75, 1020 Renens, Switzerland',
      formLabel: 'Your request for advice',
      formDescription: 'Choose the insurance, answer a few questions and leave a way to contact you.',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Phone',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'Email',
      emailFieldPlaceholder: 'marie@example.ch',
      messageLabel: 'Your enquiry (optional)',
      messagePlaceholder: 'What would you like to ask about your insurance? (no medical diagnoses)',
      submitButton: 'Send my request',
      sentTitle: 'Message received',
      sentDescription: 'Our team can get in touch about your request.',
      linkCategories: { services: 'Services', company: 'Company', legal: 'Legal' },
      companyLinks: [
        { label: 'About us', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Legal notice', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA — Insurance brokerage and advice in Switzerland.',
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
      insuranceLabel: 'Type of insurance',
      insurancePlaceholder: 'Choose an insurance',
      otherInsurance: 'Other request',
      formNote: 'By submitting this form, you agree that COLOS may contact you about your request. Submitting the form does not take out insurance.',
      errorMessage: 'Your request could not be sent. Please try again or contact us by phone or email.',
      sendingLabel: 'Sending…',
      finmaLinkLabel: 'Check the official register',
      finmaLink: 'https://www.finma.ch/en/authorisation/insurance-intermediaries/registersuche/',
    },
    blog: {
      headerLabel: 'OUR BLOG',
      headingPrefix: 'Latest news &',
      headingHighlight: 'updates',
      headingSuffix: '',
      subtitle: 'Practical guides to Swiss health insurance.',
      heroTitlePrefix: 'Insurance guides and advice for Switzerland',
      heroTitleHighlight: '',
      heroTitleSuffix: '',
      heroSubtitle: 'Find practical information to understand your insurance, assess your needs and prepare your next steps. From health insurance to motoring, household cover and pensions, our guides explain what to review. Contact COLOS for a quote tailored to your circumstances.',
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
    privacyPage: {
      backLabel: '← Back',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: November 2026',
      sections: [
        {
          heading: '1. Data Controller',
          body: [
            'The controller responsible for processing personal data collected via this site is:',
            'COLOS SA, public limited company (société anonyme)\nRoute du Simplon 51, 1902 Evionnaz, Switzerland\ninfo@colos.ch',
            'Registered in the commercial register of the canton of Valais · UID CHE-298.621.528 · CH-ID CH-621-3010303-5. Official extract: https://vb.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-298.621.528',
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
      hqLabel: 'Registered office: Route du Simplon 51, 1902 Evionnaz',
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
      heroTitleHighlight: 'insurance',
      heroTitleSuffix: 'in Switzerland',
      heroSubtitle: 'Health insurance with a premium calculator – and for every other insurance (car, household, liability, pension, legal protection, travel, pets) a request with a few questions.',
    },
  },
  de: {
    navigation: {
      home: 'STARTSEITE',
      about: 'ÜBER UNS',
      services: 'VERSICHERUNGEN',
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
      description: 'Krankenkasse, Auto, Hausrat, Haftpflicht, Vorsorge, Rechtsschutz, Reise oder Tiere: COLOS SA hilft Ihnen, Ihre Verträge zu verstehen und Möglichkeiten zu vergleichen. Die Krankenkassenprämien 2027 vergleichen Sie online; für alle anderen Versicherungen senden Sie eine Anfrage mit wenigen Fragen.',
      primaryCta: 'Unsere Versicherungen',
      secondaryCta: 'Beratung anfragen',
      startComparision: 'Krankenkassenprämien vergleichen',
      scrollIndicator: 'Scrollen',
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
      title: 'Eine Frage zu Ihren Versicherungen? Fangen wir dort an.',
      description: 'COLOS SA begleitet Sie bei der Prüfung Ihrer Versicherungen in der Schweiz: Krankenkasse, Fahrzeug, Hausrat, Haftpflicht, Vorsorge, Rechtsschutz, Reise und Tiere. Fragen Sie nach, welche Versicherer und Produkte berücksichtigt werden und wie der Vergleich erfolgt.',
      detail: 'Und wenn Ihre heutige Versicherung bereits passt? Ein Wechsel ist nicht nötig, nur weil es ein anderes Angebot gibt. Ziel bleibt eine Versicherung, die Sie verstehen und die zu Ihren Bedürfnissen passt.',
      cta: 'Meine Versicherungen prüfen',
      imageAlt: 'Beratungsgespräch zu Versicherungen',
      photoTitle: 'Persönliches Gespräch',
      photoDescription: 'Damit Sie Ihre Möglichkeiten besser verstehen',
      steps: [
        {
          number: '01',
          title: '«Meine Krankenkassenprämie 2027 steigt.»',
          description: 'Vergleichen Sie die Prämien der Grundversicherung mit unserem Rechner und lassen Sie Franchise, Modell und Zusatzversicherungen prüfen.',
        },
        {
          number: '02',
          title: '«Ich kaufe ein Auto oder ziehe um.»',
          description: 'Fahrzeug-, Hausrat- oder Haftpflichtversicherung: Beschreiben Sie Ihre Situation mit wenigen Fragen und erhalten Sie eine passende Beratung.',
        },
        {
          number: '03',
          title: '«Unsere Familie wächst.»',
          description: 'Versicherung fürs Baby, Vorsorge, Rechtsschutz: Manche Lebensereignisse sind ein guter Anlass, mehrere Verträge zugleich zu prüfen.',
        },
        {
          number: '04',
          title: '«Ich habe eine Offerte, bin aber unsicher.»',
          description: 'Der Preis sagt nicht alles. Franchise, Ausschlüsse, Höchstbeträge und Kündigungsfristen verdienen einen genauen Blick.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Versicherer auf dem Schweizer Markt zur Information genannt – keine Partnerschaft impliziert',
      eyebrow: 'Unsere Versicherungen',
      title: 'Welche Versicherung möchten Sie prüfen?',
      description: 'Krankenversicherung mit Prämienrechner; für alle anderen Versicherungen genügt eine kurze Anfrage.',
      linkLabel: 'Entdecken',
      cta: 'Frage an COLOS senden',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Krankenversicherung',
          sub: 'Grund- und Zusatzversicherung',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: 'Krankenkassenprämien 2027',
          sub: 'Online-Rechner',
          href: '/calculator',
        },
        {
          id: 'family_children',
          label: 'Familien und Kinder',
          sub: 'Krankenkasse für den Haushalt',
          href: '/advice/health-family',
        },
        {
          id: 'car',
          label: 'Autoversicherung',
          sub: 'Haftpflicht und Kasko',
          href: '/services/assurance-voiture',
        },
        {
          id: 'household',
          label: 'Hausrat und Privathaftpflicht',
          sub: 'Sachen und Dritte',
          href: '/services/assurance-habitation',
        },
        {
          id: 'life_pension',
          label: 'Leben und Vorsorge',
          sub: 'Säule 3',
          href: '/services/assurance-vie',
        },
        {
          id: 'legal_protection',
          label: 'Rechtsschutz',
          sub: 'Privat und Verkehr',
          href: '/services/assurance-protection-juridique',
        },
        {
          id: 'travel',
          label: 'Reiseversicherung',
          sub: 'Annullierung und Assistance',
          href: '/services/assurance-voyage',
        },
        {
          id: 'pets',
          label: 'Tierversicherung',
          sub: 'Hunde und Katzen',
          href: '/services/assurance-animaux',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Warum COLOS',
      title: 'Worauf es beim Versicherungsvergleich wirklich ankommt',
      description: 'Eine tiefere Prämie ist nicht automatisch die bessere Versicherung. Stellen Sie sich vor einem Wechsel diese Fragen.',
      cta: 'Meine Verträge besprechen',
      values: [
        {
          number: '01',
          title: 'Welche Risiken sind wirklich gedeckt?',
          body: 'Zwei Produkte mit demselben Namen können unterschiedliche Leistungen bieten.',
        },
        {
          number: '02',
          title: 'Welcher Betrag bleibt bei mir?',
          body: 'Franchise, Selbstbehalt oder Kostenbeteiligung machen im Schadenfall oder bei Behandlungen einen grossen Unterschied.',
        },
        {
          number: '03',
          title: 'Welche Situationen sind ausgeschlossen?',
          body: 'Eine Versicherung kann bestimmte Ereignisse decken und trotzdem Ausschlüsse oder Höchstbeträge vorsehen.',
        },
        {
          number: '04',
          title: 'Wann kann ich ändern oder kündigen?',
          body: 'Die Fristen unterscheiden sich: 30. November für die Grundversicherung, vertragliche Termine für die übrigen Versicherungen.',
        },
        {
          number: '05',
          title: 'Habe ich bereits eine ähnliche Deckung?',
          body: 'Manche Risiken sind doppelt versichert, etwa über die Hausratversicherung und eine andere Police.',
        },
      ],
      metrics: [
        {
          value: '8',
          label: 'Versicherungsarten',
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
          label: 'Anfrageformular',
        },
      ],
    },
    trustSection: {
      eyebrow: 'Vertrauen und Transparenz',
      title: 'Transparenz bei Beratung und Vermittlung',
      description: 'Wenn Sie COLOS kontaktieren, sollten Sie nachvollziehen können, welche Dienstleistungen angeboten werden und welche Versicherer und Produkte tatsächlich geprüft werden. Allfällige Kosten und die Vergütung einer Vermittlung sollten vor einem verbindlichen Auftrag transparent erklärt werden.',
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
      title: 'Häufige Fragen vor einer Versicherungsberatung',
      description: 'Konkrete Antworten auf Fragen, die sich vor der Prüfung der eigenen Versicherungen in der Schweiz stellen.',
      footerText: 'COLOS nimmt Ihre Anfrage entgegen und kann Sie kontaktieren. Mit dem Formular kündigen oder schliessen Sie keinen Vertrag ab; welche Versicherer und Produkte einbezogen werden, ist vor einer Beauftragung zu klären.',
      footerCta: 'Versicherungsberatung anfragen',
      items: [
        {
          question: 'Für welche Versicherungen kann ich eine Beratung anfragen?',
          answer: 'Grund- und Zusatzversicherung, Auto und Motorrad, Hausrat, Privathaftpflicht, Leben und Vorsorge (Säule 3), Rechtsschutz, Reise und Tiere. Sie können mehrere Themen in einer Anfrage nennen.',
        },
        {
          question: 'Wie vergleiche ich die Krankenkassenprämien?',
          answer: 'Unser Rechner übernimmt die auf Priminfo (BAG) veröffentlichten Prämien der Grundversicherung für Ihren Wohnort, Jahrgang, Ihre Franchise und Unfalldeckung. Die Beträge sind unverbindlich; massgebend ist die Offerte des Versicherers.',
        },
        {
          question: 'Wie erhalte ich eine Offerte für Auto, Hausrat oder Reise?',
          answer: 'Wählen Sie die Versicherung im Formular und beantworten Sie einige Fragen, etwa zu Fahrzeug oder Wohnung. COLOS meldet sich bei Ihnen; für diese Versicherungen wird keine Prämie automatisch berechnet.',
        },
        {
          question: 'Bis wann muss ich die Krankenkasse kündigen?',
          answer: 'Für den Wechsel per 1. Januar muss die Kündigung bis zum 30. November bei der bisherigen Kasse eintreffen. Warten Sie nicht auf ein Beratungsgespräch.',
          link: {
            label: 'FAQ von Priminfo (BAG) lesen',
            href: 'https://www.priminfo.admin.ch/de/faq',
          },
        },
        {
          question: 'Darf mich eine Krankenkasse wegen Krankheit ablehnen?',
          answer: 'In der Grundversicherung besteht grundsätzlich Aufnahmepflicht. Zusatzversicherungen können, wie andere Privatversicherungen, Gesundheitsfragen und Aufnahmebedingungen vorsehen.',
        },
        {
          question: 'Muss ich meine Versicherung wechseln, wenn ich COLOS kontaktiere?',
          answer: 'Nein. Sie können eine Deckung verstehen oder Möglichkeiten vergleichen lassen. Eine Kontaktaufnahme kündigt keinen Vertrag und verpflichtet zu keinem Abschluss.',
        },
        {
          question: 'Vergleicht COLOS alle Versicherer?',
          answer: 'Welche Versicherer und Produkte berücksichtigt werden, hängt von der Versicherung und Ihrer Situation ab und ist mit dem Team zu klären. Ein vollständiger Marktvergleich darf nicht vorausgesetzt werden.',
        },
        {
          question: 'Wie kann ich die Angaben zu COLOS prüfen?',
          answer: 'COLOS SA ist im Handelsregister des Kantons Wallis eingetragen (UID CHE-298.621.528). Kontaktdaten und FINMA-Nummer finden Sie im Impressum.',
          link: {
            label: 'Impressum',
            href: '/impressum',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Sprechen wir über Ihre Versicherungen.',
      description: 'Krankenkasse, Fahrzeug, Hausrat, Vorsorge oder eine andere Versicherung: Senden Sie uns Ihre Anfrage über das Formular. Bitte keine Diagnosen im Formular.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      officeLabel: 'Büro',
      officeValue: 'Hauptsitz · Route du Simplon 51, 1902 Evionnaz, Schweiz',
      officeSalesValue: 'Verkaufsbüro · Rue de Lausanne 75, 1020 Renens, Schweiz',
      formLabel: 'Ihre Beratungsanfrage',
      formDescription: 'Wählen Sie die Versicherung, beantworten Sie einige Fragen und hinterlassen Sie eine Kontaktmöglichkeit.',
      fullNameLabel: 'Vollständiger Name',
      fullNamePlaceholder: 'Marie Dupont',
      phoneFieldLabel: 'Telefon',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'E-Mail',
      emailFieldPlaceholder: 'marie@beispiel.ch',
      messageLabel: 'Ihr Anliegen (optional)',
      messagePlaceholder: 'Welche Frage haben Sie zu Ihren Versicherungen? (ohne Diagnosen)',
      submitButton: 'Anfrage senden',
      sentTitle: 'Nachricht erhalten',
      sentDescription: 'Unser Team kann Sie zu Ihrer Anfrage kontaktieren.',
      linkCategories: { services: 'Dienstleistungen', company: 'Unternehmen', legal: 'Rechtliches' },
      companyLinks: [
        { label: 'Über uns', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Kontakt', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Datenschutzrichtlinie', href: '/privacy' },
        { label: 'Impressum', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA — Versicherungsvermittlung und -beratung in der Schweiz.',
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
      insuranceLabel: 'Versicherungsart',
      insurancePlaceholder: 'Versicherung wählen',
      otherInsurance: 'Anderes Anliegen',
      formNote: 'Mit dem Absenden stimmen Sie zu, dass COLOS Sie zu Ihrer Anfrage kontaktiert. Sie schliessen damit keine Versicherung ab.',
      errorMessage: 'Ihre Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder kontaktieren Sie uns telefonisch oder per E-Mail.',
      sendingLabel: 'Wird gesendet…',
      finmaLinkLabel: 'Im offiziellen Register nachsehen',
      finmaLink: 'https://www.finma.ch/bewilligung/versicherungsvermittlung/registersuche/',
    },
    blog: {
      headerLabel: 'UNSER BLOG',
      headingPrefix: 'Neuigkeiten &',
      headingHighlight: 'Updates',
      headingSuffix: '',
      subtitle: 'Praktische Ratgeber zur Krankenversicherung in der Schweiz.',
      heroTitlePrefix: 'Ratgeber zu Versicherungen in der Schweiz',
      heroTitleHighlight: '',
      heroTitleSuffix: '',
      heroSubtitle: 'Hier finden Sie praktische Hinweise, um Ihre Versicherungen besser zu verstehen, Ihren Bedarf einzuschätzen und die nächsten Schritte vorzubereiten. Von der Krankenversicherung über Mobilität und Wohnen bis zur Vorsorge zeigen unsere Ratgeber, welchen Schutz Sie prüfen können. Kontaktieren Sie COLOS für eine passende Offerte.',
      posts: [
        {
          id: 1,
          title: 'Krankenkasse wechseln',
          excerpt: 'Eingang der Kündigung bis 30. November, Musterbrief, Wechsel per 1. Juli und Zusatzversicherungen: der Ratgeber Schritt für Schritt.',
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
    privacyPage: {
      backLabel: '← Zurück',
      title: 'Datenschutzrichtlinie',
      lastUpdated: 'Letzte Aktualisierung: November 2026',
      sections: [
        {
          heading: '1. Verantwortlicher für die Datenverarbeitung',
          body: [
            'Der Verantwortliche für die Verarbeitung der über diese Website erhobenen personenbezogenen Daten ist:',
            'COLOS SA, Aktiengesellschaft\nRoute du Simplon 51, 1902 Evionnaz, Schweiz\ninfo@colos.ch',
            'Eingetragen im Handelsregister des Kantons Wallis · UID CHE-298.621.528 · CH-ID CH-621-3010303-5. Offizieller Auszug: https://vb.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-298.621.528',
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
      hqLabel: 'Sitz: Route du Simplon 51, 1902 Evionnaz',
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
      heroSubtitle: 'Krankenversicherung mit Prämienrechner – und für alle anderen Versicherungen wie Auto, Hausrat, Haftpflicht, Vorsorge, Rechtsschutz, Reise und Tiere eine Anfrage mit wenigen Fragen.',
    },
  },
  it: {
    navigation: {
      home: 'HOME',
      about: 'CHI SIAMO',
      services: 'LE NOSTRE ASSICURAZIONI',
      blog: 'BLOG',
      contact: 'CONTATTI',
      signup: 'Iscriviti ora',
      calculator: 'CALCOLATORE',
      startComparison: 'Avvia il confronto',
      language: 'Lingua del sito',
      openMenu: 'Apri il menu',
      closeMenu: 'Chiudi il menu',
    },
    hero: {
      broker: 'Broker assicurativo · Svizzera',
      titlePrefix: 'Le Sue assicurazioni in Svizzera,',
      titleHighlight: 'spiegate',
      titleSuffix: 'in modo semplice.',
      description: 'Assicurazione malattia, auto, economia domestica, responsabilità civile, previdenza, protezione giuridica, viaggio o animali: COLOS SA La aiuta a capire i Suoi contratti e a confrontare le opzioni. Per l’assicurazione malattia confronti i premi 2027 online; per le altre assicurazioni invii una richiesta rispondendo a poche domande.',
      primaryCta: 'Scoprire le nostre assicurazioni',
      secondaryCta: 'Richiedere una consulenza',
      startComparision: 'Confrontare i premi malattia',
      scrollIndicator: 'Scorri',
    },
    calculatorWizard: {
      title: "Confronto delle assicurazioni malattia",
      stepCounter: "Passo {step} di {total}",
      next: "Continua",
      back: "Indietro",
      submit: "Inviare la mia richiesta",
      submitting: "Invio in corso...",
      trustLine: "I Suoi dati sono trattati in modo confidenziale.",
      savingsPreview: "Risparmio stimato",
      savingsPerYear: "all’anno",
      bestChoice: "Scelta migliore",
      perMonth: "al mese",
      step0: {
        heading: "Iniziamo dal Suo luogo di domicilio",
        subtext: "Indichi il Suo numero postale, il Suo anno di nascita e la Sua assicurazione attuale.",
        postcodeLabel: "NPA / località",
        postcodePlaceholder: "Es. 6900",
      },
      step1: {
        birthYearLabel: "Anno di nascita",
        birthYearPlaceholder: "AAAA",
      },
      step2: {
        heading: "Confronti i Suoi premi",
        subtext: "Scelga la Sua franchigia, trovi il premio più conveniente tra i risultati e indichi poi i Suoi dati di contatto.",
        insurerLabel: "La Sua assicurazione attuale",
        loadingInsurers: "Caricamento degli assicuratori...",
        insurerPlaceholder: "Scelga un assicuratore",
        modelLabel: "Modello assicurativo",
        modelHausarzt: "Medico di famiglia",
        modelHausarztDesc: "Modello con medico di famiglia",
        modelStandard: "Standard",
        modelStandardDesc: "Libera scelta del medico",
        modelHmo: "HMO",
        modelHmoDesc: "Rete di medici HMO",
        modelTelmed: "Telemedicina",
        modelTelmedDesc: "Consulenza medica telefonica",
        resultsHeading: "Tutti i premi trovati",
        rowsCount: "risultati",
        findCheapest: "Trovare il premio più conveniente",
        selectAnyOption: "Selezioni una riga per scegliere questo premio.",
        selectOption: "Scegliere questo premio",
        selectedChoice: "La Sua scelta",
        continueWithOffer: "Continuare con questa offerta",
        actionColumn: "Azione",
        insurerColumn: "Assicuratore",
        modelColumn: "Modello",
        monthlyGroup: "Al mese",
        monthlyTotalColumn: "Totale mensile",
        yearlyGroup: "All’anno",
        premiumColumn: "Premio",
        rebateColumn: "Sconto",
        totalColumn: "Totale",
        previousPage: "Precedente",
        nextPage: "Successiva",
        pageOf: "Pagina",
      },
      step3: {
        franchiseLabel: "Franchigia annua",
        loadingPremiums: "Calcolo dei premi...",
      },
      step4: {
        heading: "Riceva la Sua offerta personalizzata",
        firstNameLabel: "Nome",
        firstNamePlaceholder: "Il Suo nome",
        lastNameLabel: "Cognome",
        lastNamePlaceholder: "Il Suo cognome",
        phoneLabel: "Telefono",
        phonePlaceholder: "+41 79 000 00 00",
        emailLabel: "E-mail",
        emailPlaceholder: "lei@esempio.ch",
        privacyNote: "I Suoi dati sono utilizzati esclusivamente per trattare la Sua richiesta.",
      },
    },
    applicationModal: {
      selectPlanHint: "Selezionare",
      completeDetails: "Completi i Suoi dati",
      detailsSubtitle: "Abbiamo bisogno di alcune informazioni supplementari per completare la Sua richiesta.",
      firstName: "Nome",
      firstNamePlaceholder: "es. Ana",
      surname: "Cognome",
      surnamePlaceholder: "es. Berisha",
      dob: "Data di nascita",
      persons: "Persone nell’economia domestica",
      personsSelect: "Selezioni...",
      personsOption1: "1 — Solo io",
      personsOption2: "2 — Io + partner",
      personsOption3: "3 — Famiglia di 3",
      personsOption4: "4 — Famiglia di 4",
      personsOption5: "5+ — Economia domestica più grande",
      phone: "Numero di telefono",
      cancel: "Annulla",
      confirmApply: "Confermare e inviare →",
      applicationSentTitle: "Richiesta inviata!",
      applicationSentDescription: "La contatteremo prossimamente.",
      done: "Fatto",
      perMonth: "/mese"
    },
    howItWorks: {
      eyebrow: 'Il nostro approccio',
      title: 'Una domanda sulle Sue assicurazioni? Cominciamo da lì.',
      description: 'COLOS SA La accompagna nell’esame delle Sue assicurazioni in Svizzera: assicurazione malattia, veicoli, economia domestica, responsabilità civile, previdenza, protezione giuridica, viaggio e animali. Può chiedere quali assicuratori e quali prodotti vengono presi in considerazione e come viene svolto il confronto.',
      detail: 'E se la Sua assicurazione attuale Le va già bene? Non è necessario cambiare contratto solo perché esiste un’altra offerta. L’obiettivo resta lo stesso: un’assicurazione che Lei capisce e che corrisponde alle Sue esigenze.',
      cta: 'Fare il punto sulle mie assicurazioni',
      imageAlt: 'Colloquio di consulenza assicurativa',
      photoTitle: 'Un colloquio personalizzato',
      photoDescription: 'Per capire meglio le Sue opzioni',
      steps: [
        {
          number: '01',
          title: '«Il mio premio malattia 2027 aumenta.»',
          description: 'Confronti i premi dell’assicurazione di base con il nostro calcolatore e faccia poi esaminare franchigia, modello assicurativo e complementari.',
        },
        {
          number: '02',
          title: '«Compro un’auto o traslogo.»',
          description: 'Assicurazione veicoli, economia domestica o responsabilità civile: descriva la Sua situazione rispondendo a poche domande e riceva una consulenza adeguata.',
        },
        {
          number: '03',
          title: '«La mia famiglia si allarga.»',
          description: 'Assicurazione del neonato, previdenza, protezione giuridica: alcuni cambiamenti di vita giustificano la revisione di più contratti contemporaneamente.',
        },
        {
          number: '04',
          title: '«Ho ricevuto un’offerta, ma sono indeciso.»',
          description: 'Il prezzo non dice tutto. Franchigia, esclusioni, massimali e termini di disdetta meritano di essere esaminati prima di decidere.',
        },
      ],
    },
    insurerLogos: {
      tagline: 'Assicuratori del mercato svizzero citati a titolo informativo — non è sottintesa alcuna relazione di partenariato',
      eyebrow: 'Le nostre assicurazioni',
      title: 'Quale assicurazione desidera esaminare?',
      description: 'Assicurazione malattia con calcolatore dei premi; per le altre assicurazioni basta una breve richiesta.',
      linkLabel: 'Scoprire',
      cta: 'Porre la mia domanda a COLOS',
      coverageTypes: [
        {
          id: 'basic_health',
          label: 'Assicurazione malattia',
          sub: 'LAMal e complementari',
          href: '/services/assurance-sante',
        },
        {
          id: 'premium_review',
          label: 'Premi malattia 2027',
          sub: 'Calcolatore online',
          href: '/calculator',
        },
        {
          id: 'family_children',
          label: 'Famiglie e figli',
          sub: 'Assicurazione malattia della famiglia',
          href: '/advice/health-family',
        },
        {
          id: 'car',
          label: 'Assicurazione auto',
          sub: 'RC e casco',
          href: '/services/assurance-voiture',
        },
        {
          id: 'household',
          label: 'Economia domestica e RC privata',
          sub: 'Beni e terzi',
          href: '/services/assurance-habitation',
        },
        {
          id: 'life_pension',
          label: 'Vita e previdenza',
          sub: '3° pilastro',
          href: '/services/assurance-vie',
        },
        {
          id: 'legal_protection',
          label: 'Protezione giuridica',
          sub: 'Privata e circolazione',
          href: '/services/assurance-protection-juridique',
        },
        {
          id: 'travel',
          label: 'Assicurazione viaggio',
          sub: 'Annullamento e assistenza',
          href: '/services/assurance-voyage',
        },
        {
          id: 'pets',
          label: 'Assicurazione animali',
          sub: 'Cani e gatti',
          href: '/services/assurance-animaux',
        },
      ],
    },
    whyColos: {
      eyebrow: 'Perché COLOS',
      title: 'Ciò che conta davvero in un confronto assicurativo',
      description: 'Un premio più basso non significa necessariamente un’assicurazione migliore. Prima di cambiare contratto, si ponga queste domande.',
      cta: 'Discutere dei miei contratti',
      values: [
        {
          number: '01',
          title: 'Quali rischi sono realmente coperti?',
          body: 'Due prodotti con lo stesso nome possono offrire prestazioni diverse.',
        },
        {
          number: '02',
          title: 'Quale importo resta a mio carico?',
          body: 'Franchigia, aliquota percentuale o partecipazione: questo importo fa una grande differenza in caso di sinistro o di cure.',
        },
        {
          number: '03',
          title: 'Quali situazioni sono escluse?',
          body: 'Un’assicurazione può coprire determinati eventi, ma prevedere esclusioni o massimali particolari.',
        },
        {
          number: '04',
          title: 'Quando posso modificare o disdire?',
          body: 'I termini variano a seconda dell’assicurazione: 30 novembre per l’assicurazione malattia di base, scadenze contrattuali per le altre.',
        },
        {
          number: '05',
          title: 'Ho già una copertura simile?',
          body: 'Alcuni rischi sono talvolta coperti due volte, per esempio dall’assicurazione economia domestica e da un’altra polizza.',
        },
      ],
      metrics: [
        {
          value: '8',
          label: 'Tipi di assicurazione',
        },
        {
          value: '2',
          label: 'Sedi in Svizzera',
        },
        {
          value: 'CH',
          label: 'Società svizzera',
        },
        {
          value: '1',
          label: 'Modulo di richiesta',
        },
      ],
    },
    trustSection: {
      eyebrow: 'Fiducia e trasparenza',
      title: 'COLOS SA: un interlocutore in Svizzera',
      description: 'Quando chiede una consulenza assicurativa, è importante sapere a quale azienda trasmette le Sue informazioni. COLOS SA pubblica i propri recapiti e le informazioni legali, tra cui il numero FINMA F01459929. Per un appuntamento nei nostri uffici, contatti prima il team.',
      cards: [
        {
          title: 'Una società registrata in Svizzera',
          description: 'COLOS SA pubblica le informazioni societarie e il numero IDI nelle note legali.',
          label: 'Vedere le note legali',
          href: '/impressum',
        },
        {
          title: 'Recapiti accessibili',
          description: 'Può raggiungere COLOS per telefono o per e-mail e consultare gli indirizzi della sede e dell’ufficio vendite.',
          label: 'Vedere i recapiti',
          href: '#contact',
        },
        {
          title: 'I Suoi dati personali',
          description: 'L’informativa sulla protezione dei dati spiega come vengono utilizzati i Suoi dati quando contatta COLOS.',
          label: 'Leggere l’informativa sulla protezione dei dati',
          href: '/privacy',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Domande frequenti',
      title: 'Domande frequenti prima di chiedere una consulenza',
      description: 'Risposte concrete alle domande che ci si pone prima di rivedere le proprie assicurazioni in Svizzera.',
      footerText: 'COLOS riceve la Sua richiesta e può contattarLa per esaminare la Sua situazione. Una richiesta non disdice né conclude alcun contratto; gli assicuratori e i prodotti presi in considerazione vanno chiariti prima di qualsiasi impegno.',
      footerCta: 'Richiedere una consulenza assicurativa',
      items: [
        {
          question: 'Per quali assicurazioni posso chiedere una consulenza?',
          answer: 'Assicurazione malattia di base e complementari, assicurazione auto e moto, economia domestica, responsabilità civile privata, vita e previdenza (3° pilastro), protezione giuridica, viaggio e animali. Può indicare più temi nella stessa richiesta.',
        },
        {
          question: 'Come confrontare i premi dell’assicurazione malattia?',
          answer: 'Il nostro calcolatore riprende i premi dell’assicurazione di base pubblicati su Priminfo (UFSP) per la Sua località, il Suo anno di nascita, la Sua franchigia e la copertura infortuni. Gli importi sono indicativi: fa fede solo l’offerta dell’assicuratore.',
        },
        {
          question: 'Come ottenere un’offerta per un’assicurazione auto, economia domestica o viaggio?',
          answer: 'Scelga l’assicurazione nel modulo e risponda a qualche domanda (per esempio sul tipo di veicolo o di abitazione). COLOS La ricontatta: per queste assicurazioni non viene calcolato automaticamente alcun premio.',
        },
        {
          question: 'Qual è il termine per cambiare cassa malati?',
          answer: 'Per un cambiamento al 1° gennaio, il Suo assicuratore attuale deve ricevere la disdetta al più tardi il 30 novembre. Verifichi le regole ufficiali di Priminfo e non attenda la risposta a una richiesta di consulenza.',
          link: {
            label: 'Consultare le FAQ di Priminfo (UFSP)',
            href: 'https://www.priminfo.admin.ch/it/faq',
          },
        },
        {
          question: 'La cassa malati può rifiutarmi a causa del mio stato di salute?',
          answer: 'Di principio l’assicurazione di base non può rifiutare una persona soggetta all’obbligo d’assicurazione nella propria regione di attività. Le complementari, come altre assicurazioni private, possono prevedere un questionario e condizioni di ammissione.',
        },
        {
          question: 'Devo cambiare assicurazione se contatto COLOS?',
          answer: 'No. Può chiedere di capire una copertura o di confrontare delle opzioni. Una presa di contatto non disdice alcun contratto e non La obbliga a stipularne uno nuovo.',
        },
        {
          question: 'COLOS confronta tutte le compagnie?',
          answer: 'Il perimetro degli assicuratori e dei prodotti esaminati dipende dall’assicurazione e dalla Sua situazione; va chiarito con il team. Non si deve presumere automaticamente una copertura completa del mercato.',
        },
        {
          question: 'Come verificare le informazioni legali di COLOS?',
          answer: 'COLOS SA è iscritta nel registro di commercio del Cantone Vallese (IDI CHE-298.621.528). I suoi recapiti e il numero FINMA figurano nelle note legali.',
          link: {
            label: 'Note legali',
            href: '/impressum',
          },
        },
      ],
    },
    footerSection: {
      heading: 'Prendiamoci il tempo di parlare delle Sue assicurazioni.',
      description: 'Assicurazione malattia, veicoli, economia domestica, previdenza o qualsiasi altra assicurazione: invii la Sua richiesta tramite il modulo. Non indichi diagnosi mediche in questo modulo.',
      phoneLabel: 'Telefono',
      emailLabel: 'E-mail',
      officeLabel: 'Ufficio',
      officeValue: 'Sede · Route du Simplon 51, 1902 Evionnaz, Svizzera',
      officeSalesValue: 'Ufficio vendite · Rue de Lausanne 75, 1020 Renens, Svizzera',
      formLabel: 'La Sua richiesta di consulenza',
      formDescription: 'Scelga l’assicurazione interessata, risponda a qualche domanda e lasci un recapito.',
      fullNameLabel: 'Nome e cognome',
      fullNamePlaceholder: 'Maria Rossi',
      phoneFieldLabel: 'Telefono',
      phoneFieldPlaceholder: '+41 21 552 60 22',
      emailFieldLabel: 'E-mail',
      emailFieldPlaceholder: 'maria@esempio.ch',
      messageLabel: 'La Sua richiesta (facoltativo)',
      messagePlaceholder: 'Quale domanda desidera porre sulle Sue assicurazioni? (senza diagnosi mediche)',
      submitButton: 'Inviare la mia richiesta',
      sentTitle: 'Messaggio ricevuto',
      sentDescription: 'Il nostro team potrà contattarLa in merito alla Sua richiesta.',
      linkCategories: { services: 'Servizi', company: 'Azienda', legal: 'Note legali' },
      companyLinks: [
        { label: 'Chi siamo', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contatti', href: '/contact' },
      ],
      legalLinks: [
        { label: 'Protezione dei dati', href: '/privacy' },
        { label: 'Note legali', href: '/impressum' },
      ],
      brandDescription: 'COLOS SA — Intermediazione e consulenza assicurativa in Svizzera.',
      copyright: '© 2026 COLOS SA. Tutti i diritti riservati.',
      finma: 'Numero di registrazione FINMA: F01459929.',
      finmaLabel: 'Numero di registrazione FINMA',
      referralSource: 'Come ci ha conosciuti',
      referralOptions: {
        select: 'Selezioni un’opzione',
        facebook: 'Facebook',
        instagram: 'Instagram',
        website: 'Sito web',
        friend: 'Amico/a',
        company: 'Azienda',
        other: 'Altro',
      },
      insuranceLabel: 'Tipo di assicurazione',
      insurancePlaceholder: 'Scegliere un’assicurazione',
      otherInsurance: 'Altra richiesta',
      formNote: 'Inviando questo modulo accetta che COLOS La contatti in merito alla Sua richiesta. L’invio non comporta la stipulazione di alcuna assicurazione.',
      errorMessage: 'Non è stato possibile inviare la Sua richiesta. Riprovi o ci contatti per telefono o per e-mail.',
      sendingLabel: 'Invio in corso…',
      finmaLinkLabel: 'Verificare nel registro ufficiale',
      finmaLink: 'https://www.finma.ch/it/autorizzazione/intermediazione-assicurativa/registersuche/',
    },
    blog: {
      headerLabel: 'IL NOSTRO BLOG',
      headingPrefix: 'Ultime notizie e',
      headingHighlight: 'aggiornamenti',
      headingSuffix: '',
      subtitle: 'Guide pratiche sull’assicurazione malattia in Svizzera.',
      heroTitlePrefix: 'Guide e consigli sulle assicurazioni in Svizzera',
      heroTitleHighlight: '',
      heroTitleSuffix: '',
      heroSubtitle: 'Trovi informazioni pratiche per capire meglio le Sue assicurazioni, valutare le Sue esigenze e preparare le prossime pratiche. Dalla cassa malati alla mobilità, all’abitazione e alla previdenza, le nostre guide Le indicano quali coperture esaminare. Contatti COLOS per un preventivo adatto alla Sua situazione.',
      posts: [
        {
          id: 1,
          title: 'Cambiare cassa malati',
          excerpt: 'Ricezione della disdetta entro il 30 novembre, lettera di disdetta, regole del 1° luglio e assicurazioni complementari: la guida passo dopo passo.',
          image: '/images/blog-family.webp',
          date: '',
          category: 'Cambio di cassa',
          readTime: '',
          href: '/advice/switch-health',
        },
        {
          id: 2,
          title: 'Assicurazione malattia in Svizzera: franchigia e modelli assicurativi',
          excerpt: 'Prestazioni dell’assicurazione di base, scelta della franchigia, modelli alternativi e copertura infortuni spiegati in modo semplice.',
          image: '/images/blog-home.webp',
          date: '',
          category: 'Guida',
          readTime: '',
          href: '/services/assurance-sante',
        },
        {
          id: 3,
          title: 'Calcolare i premi 2027 per tutta la famiglia',
          excerpt: 'Aggiunga il Suo partner, i Suoi figli o i Suoi genitori e confronti i premi dell’assicurazione di base pubblicati su Priminfo.',
          image: '/images/blog-travel.webp',
          date: '',
          category: 'Premi',
          readTime: '',
          href: '/calculator',
        },
      ],
      viewAll: 'Vedere tutte le guide',
      readArticle: 'Leggere la guida',
      readTimeSuffix: 'di lettura',
    },
    privacyPage: {
      backLabel: '← Indietro',
      title: 'Informativa sulla protezione dei dati',
      lastUpdated: 'Ultimo aggiornamento: novembre 2026',
      sections: [
        {
          heading: '1. Titolare del trattamento',
          body: [
            'Il titolare del trattamento dei dati personali raccolti tramite questo sito è:',
            'COLOS SA, società anonima\nRoute du Simplon 51, 1902 Evionnaz, Svizzera\ninfo@colos.ch',
            'Iscritta nel registro di commercio del Cantone Vallese · IDI CHE-298.621.528 · CH-ID CH-621-3010303-5. Estratto ufficiale: https://vb.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-298.621.528',
          ],
        },
        {
          heading: '2. Dati raccolti',
          body: [
            'Raccogliamo i seguenti dati quando compila il nostro modulo di contatto o di iscrizione alla newsletter: nome e cognome, indirizzo e-mail, numero di telefono (facoltativo).',
            'Per attribuire una richiesta conserviamo la pagina d’ingresso, la pagina del modulo, la sua lingua e i parametri della campagna. Un identificativo della richiesta permette di contare gli invii confermati.',
          ],
        },
        {
          heading: '3. Finalità del trattamento',
          body: [
            'I Suoi dati sono utilizzati per rispondere alle Sue richieste di contatto o di informazioni, per inviarLe la nostra newsletter (con il Suo consenso) e per migliorare i nostri servizi e l’esperienza degli utenti.',
          ],
        },
        {
          heading: '4. Base giuridica',
          body: [
            'Il trattamento si basa sul Suo consenso esplicito (art. 6 nLPD), dato al momento dell’invio del modulo. Può revocare questo consenso in qualsiasi momento contattandoci.',
          ],
        },
        {
          heading: '5. Conservazione dei dati',
          body: [
            'I Suoi dati sono conservati per il tempo necessario alle finalità descritte sopra e al massimo per 3 anni dopo il Suo ultimo contatto con noi, salvo diverso obbligo di legge.',
          ],
        },
        {
          heading: '6. Comunicazione dei dati',
          body: [
            'Non vendiamo i Suoi dati personali. Possono essere trasmessi a fornitori tecnici (hosting, servizio di invio e-mail) esclusivamente nell’ambito dell’esecuzione dei nostri servizi, con un accordo di confidenzialità. Nessun trasferimento avviene al di fuori della Svizzera o dello Spazio economico europeo senza garanzie adeguate.',
          ],
        },
        {
          heading: '7. I Suoi diritti',
          body: [
            'Conformemente alla legge federale sulla protezione dei dati (nLPD), dispone dei seguenti diritti: diritto di accesso ai Suoi dati, diritto di rettifica in caso di inesattezza, diritto alla cancellazione dei Suoi dati, diritto alla portabilità dei Suoi dati, diritto di opposizione al trattamento.',
            'Per esercitare questi diritti ci contatti all’indirizzo info@colos.ch.',
          ],
        },
        {
          heading: '8. Cookie',
          body: [
            'Questo sito può utilizzare cookie tecnici necessari al suo corretto funzionamento. Nessun cookie pubblicitario o di tracciamento di terzi viene utilizzato senza il Suo consenso preventivo.',
          ],
        },
        {
          heading: '9. Sicurezza',
          body: [
            'Adottiamo misure tecniche e organizzative adeguate per proteggere i Suoi dati da accessi non autorizzati, perdita o divulgazione.',
          ],
        },
        {
          heading: '10. Modifiche',
          body: [
            'Ci riserviamo il diritto di modificare la presente informativa in qualsiasi momento. Fa fede la versione pubblicata su questa pagina, con la data di aggiornamento indicata in alto.',
          ],
        },
      ],
    },
    impressumPage: {
      backLabel: '← Indietro',
      title: 'Note legali',
      subtitle: 'Impressum',
      siteOwnerHeading: 'Responsabile del sito',
      hqLabel: 'Sede: Route du Simplon 51, 1902 Evionnaz',
      salesOfficeLabel: 'Ufficio vendite: Rue de Lausanne 75, 1020 Renens',
      countryLabel: 'Svizzera',
      contactHeading: 'Contatti',
      phoneLabel: 'Telefono',
      emailLabel: 'E-mail',
      legalIdHeading: 'Identificazione legale',
      legalFormLabel: 'Forma giuridica',
      legalForm: 'Società anonima (SA)',
      uidLabel: 'Numero IDI',
      finmaRegistryLabel: 'Registro FINMA',
      supervisoryHeading: 'Autorità di vigilanza',
      supervisoryBody:
        'COLOS SA è registrata presso la FINMA (Autorità federale di vigilanza sui mercati finanziari) in qualità di intermediario assicurativo.',
      supervisoryAddress: 'FINMA, Laupenstrasse 27, 3003 Berna',
      liabilityHeading: 'Esclusione di responsabilità',
      liabilityBody:
        'Le informazioni pubblicate su questo sito sono fornite a titolo puramente informativo. COLOS SA si impegna a garantirne l’esattezza ma non può garantire l’assenza di errori o omissioni. COLOS SA declina ogni responsabilità per danni diretti o indiretti derivanti dall’utilizzo di questo sito.',
      ipHeading: 'Proprietà intellettuale',
      ipBody:
        'Tutti i contenuti di questo sito (testi, immagini, loghi, grafici) sono di proprietà di COLOS SA o sono utilizzati con l’autorizzazione dei rispettivi titolari. È vietata qualsiasi riproduzione, anche parziale, senza previo consenso scritto.',
      lawHeading: 'Diritto applicabile',
      lawBody:
        'Questo sito è soggetto al diritto svizzero. In caso di controversia sono competenti i tribunali del Cantone Vallese.',
    },
    servicesPage: {
      heroTitlePrefix: 'Le nostre',
      heroTitleHighlight: 'assicurazioni',
      heroTitleSuffix: 'in Svizzera',
      heroSubtitle: 'Assicurazione malattia con calcolatore dei premi e, per tutte le altre assicurazioni – auto, economia domestica, responsabilità civile, previdenza, protezione giuridica, viaggio, animali – una richiesta in poche domande.',
    },
  },
}

export function existingTranslation(lang: Language) {
  return translations[lang]
}
export default translations
