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
  }
  hero: {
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
    },
    hero: {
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
      startComparision: "Commencer la comparaison"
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
      phone: '+41786053758',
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
    },
    hero: {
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
      startComparision: "Start Comparison"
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
      phone: '+41786053758',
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
    },
    hero: {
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
      startComparision: "Vergleich starten"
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
      phone: '+41786053758',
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
