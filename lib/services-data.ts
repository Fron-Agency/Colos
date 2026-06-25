export type ServiceData = {
  slug: string
  id: string
  titleFr: string
  titleEn: string
  titleDe: string
  metaTitleFr: string
  metaDescFr: string
  keywordsFr: string[]
  h1Fr: string
  introParagraphFr: string
  benefitsFr: string[]
  ctaTextFr: string
  schemaServiceType: string
  schemaDescription: string
  faqFr: Array<{ question: string; answer: string }>
  relatedSlugs: string[]
  lastModified: string
}

export const servicesData: ServiceData[] = [
  {
    slug: 'assurance-sante',
    id: 'sante',
    titleFr: 'Assurance santé',
    titleEn: 'Health insurance',
    titleDe: 'Krankenversicherung',
    metaTitleFr: 'Assurance Santé en Suisse — Comparez les Primes LAMal | COLOS SA',
    metaDescFr:
      "Trouvez la meilleure assurance maladie en Suisse. Comparez les primes LAMal par âge, code postal et franchise. Nouveaux arrivants : 3 mois pour s'inscrire. Devis gratuit COLOS SA.",
    keywordsFr: [
      'assurance santé Suisse',
      'assurance maladie Suisse',
      'LAMal',
      'primes assurance maladie',
      'franchise assurance santé',
      'comparateur assurance maladie',
      'nouvel arrivant Suisse assurance',
    ],
    h1Fr: 'Assurance Santé en Suisse — Comparez et Économisez sur vos Primes LAMal',
    introParagraphFr:
      "En Suisse, l'assurance maladie de base (LAMal) est obligatoire pour tous les résidents. Dès votre arrivée, vous disposez de trois mois pour choisir votre caisse maladie. COLOS SA vous accompagne pour comparer les primes, choisir la bonne franchise et trouver la couverture complémentaire (LCA) adaptée à votre situation.",
    benefitsFr: [
      'Comparaison gratuite des primes par caisse maladie',
      'Conseil personnalisé pour le choix de la franchise (300 CHF à 2 500 CHF)',
      'Accompagnement pour les nouveaux arrivants en Suisse',
      'Optimisation de votre couverture complémentaire (dentaire, hospitalière)',
      'Gestion des changements d\'assureur au 30 novembre',
    ],
    ctaTextFr: 'Calculer mes primes gratuitement',
    schemaServiceType: 'Health Insurance',
    schemaDescription:
      'Comparaison et souscription d\'assurance maladie obligatoire (LAMal) et complémentaire (LCA) en Suisse.',
    faqFr: [
      {
        question: "Quand dois-je souscrire une assurance maladie en Suisse ?",
        answer:
          "Toute personne s'installant en Suisse doit s'affilier à une caisse maladie dans les 3 mois suivant son arrivée ou l'obtention d'un permis de séjour. La couverture est rétroactive au premier jour de résidence.",
      },
      {
        question: "Quelle franchise choisir pour mon assurance maladie ?",
        answer:
          "La franchise minimale est de 300 CHF (adultes). En choisissant une franchise plus élevée (jusqu'à 2 500 CHF), vous réduisez votre prime mensuelle. Ce choix est avantageux si vous êtes en bonne santé et consultez peu le médecin.",
      },
      {
        question: "Puis-je changer d'assureur maladie chaque année ?",
        answer:
          "Oui, vous pouvez changer de caisse maladie chaque année avant le 30 novembre pour le 1er janvier suivant. Avec une franchise de 2 500 CHF, vous pouvez également changer avant le 30 juin pour le 1er juillet.",
      },
    ],
    relatedSlugs: ['assurance-vie', 'assurance-voyage', 'assurance-protection-juridique'],
    lastModified: '2026-05-01',
  },
  {
    slug: 'assurance-vie',
    id: 'vie',
    titleFr: 'Assurance-vie',
    titleEn: 'Life insurance',
    titleDe: 'Lebensversicherung',
    metaTitleFr: 'Assurance-Vie & 3ème Pilier en Suisse — Préparez votre Retraite | COLOS SA',
    metaDescFr:
      "Découvrez l'assurance-vie et le 3ème pilier en Suisse. Sécurisez votre retraite, bénéficiez d'avantages fiscaux jusqu'à 7 258 CHF/an. Conseil gratuit avec COLOS SA, courtier FINMA.",
    keywordsFr: [
      'assurance vie Suisse',
      'troisième pilier Suisse',
      '3ème pilier',
      'pilier 3a Suisse',
      'retraite Suisse',
      'avantage fiscal assurance vie',
      'prévoyance privée Suisse',
    ],
    h1Fr: 'Assurance-Vie & 3ème Pilier en Suisse — Sécurisez votre Avenir',
    introParagraphFr:
      "Le système de retraite suisse repose sur trois piliers. Le 3ème pilier (prévoyance privée) vous permet de compléter votre rente AVS/AI et LPP tout en bénéficiant d'une déduction fiscale annuelle significative. COLOS SA vous aide à choisir la solution d'assurance-vie adaptée à vos objectifs.",
    benefitsFr: [
      'Déduction fiscale jusqu\'à 7 258 CHF/an (pilier 3a, 2025)',
      'Capital garanti pour votre famille en cas de décès',
      'Couverture invalidité incluse dans certains contrats',
      'Rachat possible selon les contrats',
      'Conseils personnalisés selon votre situation familiale et fiscale',
    ],
    ctaTextFr: 'Obtenir un conseil gratuit',
    schemaServiceType: 'Life Insurance',
    schemaDescription:
      'Assurance-vie et prévoyance privée (3ème pilier) pour les résidents suisses. Optimisation fiscale et protection famille.',
    faqFr: [
      {
        question: "Qu'est-ce que le 3ème pilier suisse ?",
        answer:
          "Le 3ème pilier est la prévoyance individuelle facultative qui complète l'AVS (1er pilier) et la LPP (2ème pilier). Il existe en deux formes : le pilier 3a (lié, avec avantages fiscaux) et le pilier 3b (libre, plus flexible).",
      },
      {
        question: "Combien puis-je déduire avec un pilier 3a en 2025 ?",
        answer:
          "En 2025, les salariés affiliés à une caisse de pension (LPP) peuvent déduire jusqu'à 7 258 CHF par an. Les indépendants sans 2ème pilier peuvent déduire jusqu'à 20% du revenu net (max. 36 288 CHF).",
      },
      {
        question: "Quelle différence entre assurance-vie risque pur et assurance-vie épargne ?",
        answer:
          "L'assurance risque pur couvre uniquement le décès ou l'invalidité (prime plus basse, pas de valeur de rachat). L'assurance vie épargne combine capital garanti à terme et protection. Le choix dépend de vos objectifs : protection famille vs constitution d'épargne.",
      },
    ],
    relatedSlugs: ['assurance-sante', 'assurance-protection-juridique', 'assurance-habitation'],
    lastModified: '2026-05-01',
  },
  {
    slug: 'assurance-protection-juridique',
    id: 'juridique',
    titleFr: 'Assurance protection juridique',
    titleEn: 'Legal protection insurance',
    titleDe: 'Rechtsschutzversicherung',
    metaTitleFr: 'Assurance Protection Juridique en Suisse — Défendez vos Droits | COLOS SA',
    metaDescFr:
      "Protégez vos droits avec une assurance protection juridique en Suisse. Couverture des frais d'avocat, litiges locatifs, conflits de travail et droit de la route. Devis gratuit COLOS SA.",
    keywordsFr: [
      'assurance protection juridique Suisse',
      'assurance frais avocat',
      'protection juridique locataire',
      'litige travail Suisse',
      'assurance juridique famille',
      'défense juridique Suisse',
    ],
    h1Fr: 'Assurance Protection Juridique en Suisse — Votre Défense, Notre Priorité',
    introParagraphFr:
      "Les litiges juridiques peuvent survenir dans de nombreux aspects de la vie : conflit avec un employeur, litige locatif, accident de la route, problème de voisinage. L'assurance protection juridique vous garantit un accès à un avocat compétent sans vous soucier des coûts, qui peuvent rapidement atteindre plusieurs milliers de francs.",
    benefitsFr: [
      'Prise en charge des honoraires d\'avocat et frais de justice',
      'Couverture des litiges : travail, location, route, consommation',
      'Assistance téléphonique juridique 24h/24',
      'Médiation avant procédure judiciaire',
      'Protection pour toute la famille incluse dans certains contrats',
    ],
    ctaTextFr: 'Comparer les offres protection juridique',
    schemaServiceType: 'Legal Expenses Insurance',
    schemaDescription:
      'Assurance protection juridique couvrant les frais d\'avocat et de justice pour les particuliers et familles en Suisse.',
    faqFr: [
      {
        question: "Qu'est-ce que couvre l'assurance protection juridique ?",
        answer:
          "Elle couvre généralement les frais d'avocat, d'expertise et de procédure judiciaire en cas de litiges liés au droit du travail, aux baux à loyer, à la circulation routière, aux contrats de consommation et au droit de la famille.",
      },
      {
        question: "Y a-t-il un délai de carence pour l'assurance protection juridique ?",
        answer:
          "Oui, la plupart des assureurs appliquent un délai de carence de 3 mois. Les litiges antérieurs à la souscription ou en cours au moment de la souscription ne sont pas couverts.",
      },
      {
        question: "Ai-je besoin d'une protection juridique si j'ai déjà un syndicat ?",
        answer:
          "Les syndicats offrent une protection limitée aux conflits du travail. Une assurance protection juridique couvre un spectre bien plus large (contrats, location, route), elle est donc complémentaire et non redondante.",
      },
    ],
    relatedSlugs: ['assurance-habitation', 'assurance-voiture', 'assurance-sante'],
    lastModified: '2026-05-01',
  },
  {
    slug: 'assurance-habitation',
    id: 'habitation',
    titleFr: 'Assurance habitation',
    titleEn: 'Home insurance',
    titleDe: 'Hausratversicherung',
    metaTitleFr: 'Assurance Habitation & Ménage en Suisse — Protégez votre Logement | COLOS SA',
    metaDescFr:
      "Assurance habitation et ménage en Suisse : protection contre le vol, l'incendie, les dégâts des eaux et la responsabilité civile. Couverture complète pour locataires et propriétaires. Devis gratuit.",
    keywordsFr: [
      'assurance habitation Suisse',
      'assurance ménage Suisse',
      'assurance logement',
      'assurance vol incendie Suisse',
      'responsabilité civile privée',
      'assurance locataire Suisse',
      'assurance propriétaire Suisse',
    ],
    h1Fr: 'Assurance Habitation en Suisse — Protégez votre Foyer et vos Biens',
    introParagraphFr:
      "L'assurance ménage (mobilier) et la responsabilité civile privée sont deux piliers essentiels de la protection du logement en Suisse. Bien que non obligatoires pour les locataires, elles sont vivement recommandées et souvent exigées par les propriétaires. COLOS SA compare les offres pour vous offrir la meilleure protection au meilleur prix.",
    benefitsFr: [
      'Couverture vol, incendie, dégâts des eaux et bris de glace',
      'Responsabilité civile privée (jusqu\'à plusieurs millions CHF)',
      'Protection des objets de valeur (bijoux, électronique)',
      'Couverture pendant les voyages à l\'étranger',
      'Assistance en cas de sinistre 24h/24',
    ],
    ctaTextFr: 'Obtenir mon devis habitation',
    schemaServiceType: 'Home Insurance',
    schemaDescription:
      'Assurance ménage et responsabilité civile privée pour locataires et propriétaires en Suisse.',
    faqFr: [
      {
        question: "L'assurance ménage est-elle obligatoire en Suisse ?",
        answer:
          "Elle n'est pas légalement obligatoire, mais de nombreux bailleurs l'exigent dans le contrat de bail. Elle est fortement conseillée pour tous, car un sinistre non assuré peut coûter plusieurs dizaines de milliers de francs.",
      },
      {
        question: "Quelle différence entre assurance ménage et assurance bâtiment ?",
        answer:
          "L'assurance ménage couvre le contenu (mobilier, effets personnels, électroménager) et la responsabilité civile. L'assurance bâtiment couvre la structure de l'immeuble (murs, toiture) et relève généralement du propriétaire ou du canton.",
      },
      {
        question: "Ma responsabilité civile couvre-t-elle mes enfants ?",
        answer:
          "Oui, en général la responsabilité civile privée couvre tous les membres du ménage vivant sous le même toit, y compris les enfants mineurs. Vérifiez les conditions générales car certains assureurs fixent une limite d'âge.",
      },
    ],
    relatedSlugs: ['assurance-protection-juridique', 'assurance-voiture', 'assurance-animaux'],
    lastModified: '2026-05-01',
  },
  {
    slug: 'assurance-voyage',
    id: 'voyage',
    titleFr: 'Assurance voyage',
    titleEn: 'Travel insurance',
    titleDe: 'Reiseversicherung',
    metaTitleFr: 'Assurance Voyage Suisse — Annulation, Médical & Bagages | COLOS SA',
    metaDescFr:
      "Partez l'esprit libre avec une assurance voyage en Suisse. Couverture annulation, frais médicaux à l'étranger, bagages perdus et rapatriement. Abonnement annuel ou par voyage. Devis gratuit.",
    keywordsFr: [
      'assurance voyage Suisse',
      'assurance annulation voyage',
      'assurance médicale voyage étranger',
      'assurance bagages voyage',
      'rapatriement assurance',
      'assurance voyage annuelle Suisse',
    ],
    h1Fr: 'Assurance Voyage en Suisse — Partez l\'Esprit Libre',
    introParagraphFr:
      "Même les voyages les mieux planifiés peuvent être affectés par des imprévus : maladie soudaine, bagages perdus, grève aérienne ou urgence médicale à l'étranger. L'assurance voyage vous protège contre ces risques financiers, souvent considérables. COLOS SA vous aide à choisir la formule adaptée : couverture annuelle pour les grands voyageurs ou police par voyage.",
    benefitsFr: [
      'Remboursement frais d\'annulation jusqu\'à 100% du voyage',
      'Couverture médicale à l\'étranger (hospitalisation, médecin)',
      'Rapatriement sanitaire organisé et financé',
      'Indemnisation bagages perdus ou détériorés',
      'Assistance 24h/24 en cas d\'urgence à l\'étranger',
    ],
    ctaTextFr: 'Comparer les assurances voyage',
    schemaServiceType: 'Travel Insurance',
    schemaDescription:
      'Assurance voyage couvrant l\'annulation, les frais médicaux à l\'étranger, les bagages et le rapatriement pour les résidents suisses.',
    faqFr: [
      {
        question: "Ai-je besoin d'une assurance voyage si j'ai déjà une assurance maladie ?",
        answer:
          "Oui. Votre assurance maladie suisse (LAMal) ne couvre les soins à l'étranger qu'au tarif suisse en urgence, souvent insuffisant. L'assurance voyage complète cette couverture et inclut l'annulation et les bagages, non couverts par la LAMal.",
      },
      {
        question: "Quelle est la différence entre assurance voyage annuelle et par voyage ?",
        answer:
          "L'assurance annuelle couvre tous vos voyages sur 12 mois (souvent plus économique dès 2-3 voyages par an). La police par voyage est idéale pour un voyage unique ou des déplacements rares.",
      },
      {
        question: "L'assurance voyage couvre-t-elle les sports d'hiver ?",
        answer:
          "La plupart des assurances voyage de base excluent les sports à risque. Il faut souscrire une extension sports d'hiver ou d'aventure pour être couvert en cas d'accident sur les pistes.",
      },
    ],
    relatedSlugs: ['assurance-sante', 'assurance-habitation', 'assurance-animaux'],
    lastModified: '2026-05-01',
  },
  {
    slug: 'assurance-animaux',
    id: 'animaux',
    titleFr: 'Assurance pour animaux de compagnie',
    titleEn: 'Pet insurance',
    titleDe: 'Haustierversicherung',
    metaTitleFr: 'Assurance Animaux de Compagnie en Suisse — Chien, Chat | COLOS SA',
    metaDescFr:
      "Protégez votre animal avec une assurance vétérinaire en Suisse. Remboursement soins vétérinaires, opérations chirurgicales, maladies chroniques. Couverture chien et chat. Devis gratuit COLOS SA.",
    keywordsFr: [
      'assurance animaux Suisse',
      'assurance vétérinaire Suisse',
      'assurance chien Suisse',
      'assurance chat Suisse',
      'frais vétérinaires Suisse',
      'assurance maladie animal',
    ],
    h1Fr: 'Assurance pour Animaux de Compagnie en Suisse — Soins Vétérinaires Couverts',
    introParagraphFr:
      "Les soins vétérinaires en Suisse figurent parmi les plus coûteux en Europe. Une opération chirurgicale pour un animal peut facilement dépasser 3 000 à 5 000 CHF. L'assurance pour animaux de compagnie vous protège contre ces dépenses imprévues et vous permet de prendre les meilleures décisions médicales pour votre compagnon sans contrainte financière.",
    benefitsFr: [
      'Remboursement des frais vétérinaires (consultation, opération, médicaments)',
      'Couverture des maladies chroniques et héréditaires',
      'Assurance responsabilité civile chien incluse dans certains contrats',
      'Assistance en cas de perte ou vol de l\'animal',
      'Indemnisation en cas de décès de l\'animal',
    ],
    ctaTextFr: 'Assurer mon animal',
    schemaServiceType: 'Pet Insurance',
    schemaDescription:
      'Assurance santé et responsabilité civile pour animaux de compagnie en Suisse. Couverture chien et chat.',
    faqFr: [
      {
        question: "À quel âge puis-je assurer mon animal en Suisse ?",
        answer:
          "La plupart des assureurs acceptent les animaux de 8 semaines à 8-10 ans selon les contrats. Il est préférable de souscrire jeune pour éviter les exclusions liées aux maladies préexistantes et pour bénéficier de primes plus basses.",
      },
      {
        question: "L'assurance animaux couvre-t-elle les maladies préexistantes ?",
        answer:
          "Non, les maladies diagnostiquées avant la souscription sont généralement exclues. Certains assureurs peuvent inclure les maladies chroniques moyennant une surprime. Il est crucial de lire les conditions générales.",
      },
      {
        question: "Est-ce que la responsabilité civile est incluse dans l'assurance animaux ?",
        answer:
          "Cela dépend du contrat. Pour les chiens, la responsabilité civile est obligatoire dans certains cantons suisses. Certaines polices l'incluent, d'autres non. Vérifiez avec votre courtier COLOS.",
      },
    ],
    relatedSlugs: ['assurance-habitation', 'assurance-voyage', 'assurance-sante'],
    lastModified: '2026-05-01',
  },
  {
    slug: 'assurance-voiture',
    id: 'voiture',
    titleFr: 'Assurance voiture',
    titleEn: 'Car insurance',
    titleDe: 'Auto-Versicherung',
    metaTitleFr: 'Assurance Voiture en Suisse — RC, Casco & Garantie | COLOS SA',
    metaDescFr:
      "Comparez les assurances voiture en Suisse : responsabilité civile obligatoire, casco partielle et casco complète. Économisez jusqu'à 30% sur vos primes. Devis gratuit et rapide — COLOS SA.",
    keywordsFr: [
      'assurance voiture Suisse',
      'assurance auto Suisse',
      'responsabilité civile voiture',
      'casco partielle Suisse',
      'casco complète Suisse',
      'comparateur assurance voiture',
      'assurance moto Suisse',
    ],
    h1Fr: 'Assurance Voiture en Suisse — Comparez RC, Casco Partielle et Casco Complète',
    introParagraphFr:
      "En Suisse, la responsabilité civile (RC) automobile est obligatoire pour tout véhicule immatriculé. La casco partielle et la casco complète sont des couvertures complémentaires qui vous protègent contre le vol, la grêle, les collisions et les dégâts causés à votre propre véhicule. COLOS SA compare les offres de tous les grands assureurs pour vous garantir la meilleure protection au meilleur tarif.",
    benefitsFr: [
      'Comparaison gratuite de toutes les formules RC, casco partielle, casco complète',
      'Assistance en cas de panne et rapatriement du véhicule',
      'Couverture conducteur additionnel incluse',
      'Protection contre le vol, l\'incendie et les catastrophes naturelles',
      'Bonus-malus optimisé selon votre historique de sinistres',
    ],
    ctaTextFr: 'Comparer les assurances voiture',
    schemaServiceType: 'Motor Insurance',
    schemaDescription:
      'Assurance automobile en Suisse : responsabilité civile obligatoire, casco partielle et casco complète pour voitures et motos.',
    faqFr: [
      {
        question: "Quelle est la différence entre casco partielle et casco complète ?",
        answer:
          "La casco partielle couvre les dommages non causés par une collision : vol, incendie, grêle, tempête, dégâts causés par des animaux et bris de glace. La casco complète y ajoute les dommages causés à votre propre véhicule lors d'une collision, y compris si vous êtes responsable.",
      },
      {
        question: "La RC automobile est-elle obligatoire en Suisse ?",
        answer:
          "Oui, la responsabilité civile (RC) est obligatoire pour tout véhicule immatriculé en Suisse. Elle couvre les dommages corporels et matériels que vous causez à des tiers. Sans RC, votre véhicule ne peut pas être mis en circulation.",
      },
      {
        question: "Comment fonctionne le bonus-malus en Suisse ?",
        answer:
          "Le système de bonus-malus récompense les conducteurs sans sinistre (réduction de prime) et pénalise les conducteurs responsables de sinistres (augmentation de prime). Chaque assureur a son propre barème. Un bon historique peut réduire votre prime jusqu'à 70%.",
      },
    ],
    relatedSlugs: ['assurance-protection-juridique', 'assurance-habitation', 'assurance-voyage'],
    lastModified: '2026-05-01',
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find((s) => s.slug === slug)
}

export function getRelatedServices(service: ServiceData): ServiceData[] {
  return service.relatedSlugs
    .map((slug) => servicesData.find((s) => s.slug === slug))
    .filter((s): s is ServiceData => s !== undefined)
}
