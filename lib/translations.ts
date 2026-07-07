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
    posts: Array<{ id: number; title: string; excerpt: string; image: string; date: string; category: string; href: string }>
    viewAll: string
    readArticle: string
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
    serviceLinks: string[]
    companyLinks: string[]
    legalLinks: string[]
    brandDescription: string
    copyright: string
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
      titlePrefix: 'Couverture colossale pour votre',
      titleHighlight: 'incroyable',
      titleSuffix: 'parcours de vie',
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
      detail2: "\"Calculer les primes\" pour afficher les résultats."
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
      tagline: 'Nous comparons toutes les caisses maladie agréées en Suisse',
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
      officeValue: '1902 Evionnaz',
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
      serviceLinks: ['Assurance maladie', 'Assurance vie', 'Assurance habitation', 'Assurance voiture', 'Assurance voyage'],
      companyLinks: ['À propos', 'Notre équipe', 'Blog', 'Carrières', 'Presse'],
      legalLinks: ['Politique de confidentialité', "Conditions d'utilisation", 'Mentions légales', 'Disclosure FINMA'],
      brandDescription:
        'Courtier en assurances indépendant, certifié FINMA. Au service des particuliers, familles et entreprises en Suisse depuis 2009.',
      copyright: '© 2025 COLOS SA. Tous droits réservés. Inscription FINMA n° F00000000.',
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
      posts: [
        {
          id: 1,
          title: "Naviguer l'esprit tranquille : l'importance de l'assurance voyage en Suisse",
          excerpt:
            "Découvrez pourquoi une assurance voyage est indispensable pour tout résident suisse qui part à l'étranger.",
          image: '/images/blog-travel.webp',
          date: '15 Nov 2024',
          category: 'Voyage',
          href: '/services/assurance-voyage',
        },
        {
          id: 2,
          title: 'Préserver votre avenir : votre partenaire de confiance en assurance',
          excerpt:
            "Comment choisir la bonne assurance-vie pour sécuriser l'avenir de votre famille en Suisse.",
          image: '/images/blog-family.webp',
          date: '02 Oct 2024',
          category: 'Famille',
          href: '/services/assurance-vie',
        },
        {
          id: 3,
          title: "Gardien de votre paradis suisse : dévoiler l'essence de l'assurance de biens avec Colos",
          excerpt:
            "Tout ce que vous devez savoir sur la protection de votre domicile avec une assurance habitation adaptée.",
          image: '/images/blog-home.webp',
          date: '18 Sep 2024',
          category: 'Habitation',
          href: '/services/assurance-habitation',
        },
      ],
      viewAll: 'Voir tous les articles',
      readArticle: 'Lire l article',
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
      subject: 'Sujet',
      message: 'Message',
      emailInputLabel: 'Votre adresse e-mail',
      phoneInputLabel: 'Votre numéro de téléphone',
      send: 'Envoyer',
      addressInfo: "Adresse"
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
      titlePrefix: 'Gigantic coverage for your',
      titleHighlight: 'incredible',
      titleSuffix: 'life journey',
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
      detail2: 'Calculate premiums" to display the results.'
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
      tagline: 'We compare all approved health insurers in Switzerland',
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
      officeValue: '1902 Evionnaz',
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
      serviceLinks: ['Health insurance', 'Life insurance', 'Home insurance', 'Car insurance', 'Travel insurance'],
      companyLinks: ['About us', 'Our team', 'Blog', 'Careers', 'Press'],
      legalLinks: ['Privacy policy', 'Terms of use', 'Legal notice', 'FINMA disclosure'],
      brandDescription:
        'Independent, FINMA-certified insurance broker. Serving individuals, families, and businesses in Switzerland since 2009.',
      copyright: '© 2025 COLOS SA. All rights reserved. FINMA registration no. F00000000.',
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
      posts: [
        {
          id: 1,
          title: 'Travel with peace of mind: why travel insurance is essential in Switzerland',
          excerpt:
            'Learn why travel insurance is a must for any Swiss resident heading abroad.',
          image: '/images/blog-travel.webp',
          date: '15 Nov 2024',
          category: 'Travel',
          href: '/services/assurance-voyage',
        },
        {
          id: 2,
          title: 'Protect your future: your trusted life insurance partner',
          excerpt:
            "How to choose the right life insurance to safeguard your family's future in Switzerland.",
          image: '/images/blog-family.webp',
          date: '02 Oct 2024',
          category: 'Family',
          href: '/services/assurance-vie',
        },
        {
          id: 3,
          title: 'Protecting your Swiss home: why home insurance matters',
          excerpt:
            'Everything you need to know about protecting your home with the right insurance.',
          image: '/images/blog-home.webp',
          date: '18 Sep 2024',
          category: 'Home',
          href: '/services/assurance-habitation',
        },
      ],
      viewAll: 'View all posts',
      readArticle: 'Read article',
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
        { label: 'Car insurance', href: '/services/assurance-voiture' },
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
      subject: 'Subject',
      message: 'Message',
      emailInputLabel: 'Your email address',
      phoneInputLabel: 'Your phone number',
      addressInfo: 'Address',
      send: 'Send',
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
      titlePrefix: 'Gigantischer Schutz für Ihre',
      titleHighlight: 'unglaubliche',
      titleSuffix: 'Lebensreise',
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
      detail2: "\"Prämien berechnen\", um die Ergebnisse anzuzeigen."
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
      tagline: 'Wir vergleichen alle zugelassenen Krankenkassen in der Schweiz',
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
      officeValue: '1902 Evionnaz',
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
      serviceLinks: ['Krankenversicherung', 'Lebensversicherung', 'Hausratversicherung', 'Autoversicherung', 'Reiseversicherung'],
      companyLinks: ['Über uns', 'Unser Team', 'Blog', 'Karriere', 'Presse'],
      legalLinks: ['Datenschutzrichtlinie', 'Nutzungsbedingungen', 'Impressum', 'FINMA-Offenlegung'],
      brandDescription:
        'Unabhängiger, FINMA-zertifizierter Versicherungsmakler. Seit 2009 im Dienst von Privatpersonen, Familien und Unternehmen in der Schweiz.',
      copyright: '© 2025 COLOS SA. Alle Rechte vorbehalten. FINMA-Registrierung Nr. F00000000.',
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
      posts: [
        {
          id: 1,
          title: 'Mit ruhigem Gewissen reisen: Warum Reiseversicherung in der Schweiz wichtig ist',
          excerpt:
            'Erfahren Sie, warum Reiseversicherung für jeden Schweizer, der ins Ausland fährt, unverzichtbar ist.',
          image: '/images/blog-travel.webp',
          date: '15 Nov 2024',
          category: 'Reise',
          href: '/services/assurance-voyage',
        },
        {
          id: 2,
          title: 'Sichern Sie Ihre Zukunft: Ihr vertrauenswürdiger Lebensversicherungspartner',
          excerpt:
            'Wie Sie die richtige Lebensversicherung wählen, um die Zukunft Ihrer Familie in der Schweiz abzusichern.',
          image: '/images/blog-family.webp',
          date: '02 Oct 2024',
          category: 'Familie',
          href: '/services/assurance-vie',
        },
        {
          id: 3,
          title: 'Ihr Schweizer Zuhause schützen: Warum Hausratversicherung wichtig ist',
          excerpt:
            'Alles, was Sie über den Schutz Ihres Zuhauses mit der richtigen Versicherung wissen müssen.',
          image: '/images/blog-home.webp',
          date: '18 Sep 2024',
          category: 'Wohnen',
          href: '/services/assurance-habitation',
        },
      ],
      viewAll: 'Alle Beiträge anzeigen',
      readArticle: 'Artikel lesen',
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
        { label: 'Auto-Versicherung', href: '/services/assurance-voiture' },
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
      subject: 'Betreff',
      message: 'Nachricht',
      emailInputLabel: 'Ihre E-Mail-Adresse',
      phoneInputLabel: 'Ihre Telefonnummer',
      send: 'Senden',
      addressInfo: 'Adresse',
    },
  },
}

export default translations
