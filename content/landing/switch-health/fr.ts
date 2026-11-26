import type { LandingBody } from '../types'

// Source: FR-03 « changer caisse maladie » (supplied editorial document, fr-CH).
const body: LandingBody = {
  h1: 'Changer de caisse maladie en Suisse : comment faire sans erreur ?',
  intro: [
    {
      p: "Vous avez reçu votre nouvelle prime d'assurance maladie et vous trouvez qu'elle est trop élevée ?",
    },
    {
      p: 'Bonne nouvelle : vous pouvez changer de caisse maladie sans perdre les prestations obligatoires prévues par la LAMal. Mais il faut respecter les délais et quelques étapes importantes.',
    },
    {
      p: '**Pour changer de caisse maladie au 1er janvier, votre résiliation doit parvenir à votre assureur actuel au plus tard le 30 novembre.**',
    },
    {
      p: 'Vous ne savez pas quelle caisse choisir, comment résilier ou quoi faire avec votre assurance complémentaire ? Retrouvez les réponses ci-dessous.',
    },
    { cta: 'Je souhaite changer de caisse maladie' },
    { note: "Vérifiez les délais de réception et les exceptions auprès de l’[OFSP](https://www.bag.admin.ch/fr/primes-et-couts-reponses-aux-questions-frequentes)." },
    {
      note: "Vous pouvez demander conseil à COLOS, mais n'attendez pas une réponse pour respecter le délai légal de résiliation.",
    },
  ],
  sections: [
    {
      h2: 'Changer de caisse maladie : les 4 étapes',
      blocks: [
        { p: "Le changement d'assurance de base est plus simple qu'il n'y paraît." },
        { h3: 'Étape 1 — Comparez les primes' },
        {
          p: 'Avant de choisir une nouvelle caisse, comparez les offres correspondant à votre domicile et à votre situation.',
        },
        { p: 'Regardez notamment :' },
        {
          ul: [
            'La prime mensuelle',
            'La franchise',
            "Le modèle d'assurance",
            'La couverture accident',
            "Les conditions d'accès aux soins",
          ],
        },
        {
          p: "Le site officiel [Priminfo](https://www.priminfo.admin.ch/fr/praemien) permet de consulter les primes approuvées par l'Office fédéral de la santé publique.",
        },
        {
          p: 'Comparez toujours des offres équivalentes. Une caisse moins chère avec un modèle de soins différent ne répond pas forcément aux mêmes besoins.',
        },
        { h3: 'Étape 2 — Choisissez votre nouvelle assurance de base' },
        {
          p: "Vous pouvez vous inscrire auprès d'une autre caisse maladie, même si vous êtes malade ou suivez déjà un traitement.",
        },
        {
          p: "Les assureurs pratiquant l'assurance obligatoire des soins doivent accepter les personnes soumises à cette assurance dans leur zone d'activité, sans sélection médicale.",
        },
        {
          p: "Vous n'avez pas besoin de souscrire une nouvelle assurance complémentaire pour changer votre assurance de base.",
        },
        { h3: 'Étape 3 — Résiliez votre assurance actuelle' },
        {
          p: "Envoyez votre résiliation suffisamment tôt pour qu'elle soit reçue avant la date limite.",
        },
        {
          p: 'Pour un changement au 1er janvier, le délai est fixé au **30 novembre**.',
        },
        {
          p: "Un courrier recommandé ou A Plus permet de conserver une preuve de l'envoi et de la distribution.",
        },
        {
          p: 'Attention : le cachet de la poste ne suffit pas. Votre caisse doit avoir reçu la résiliation dans les délais.',
        },
        { h3: 'Étape 4 — Vérifiez la confirmation du changement' },
        {
          p: 'La nouvelle caisse informe votre ancien assureur de votre affiliation.',
        },
        {
          p: 'Conservez les confirmations et vérifiez que votre nouveau contrat commence bien le 1er janvier.',
        },
        {
          p: "Vous restez couvert par l'ancienne caisse jusqu'à la prise d'effet du changement. Il ne doit pas y avoir d'interruption de l'assurance obligatoire.",
        },
        { cta: "Besoin d'aide pour comparer les caisses ?" },
      ],
    },
    {
      h2: 'Lettre de résiliation de caisse maladie : modèle à copier',
      blocks: [
        { p: 'Vous souhaitez résilier uniquement votre assurance de base ?' },
        { p: 'Voici un modèle simple à personnaliser.' },
        {
          letter: [
            '[Prénom et nom]',
            '[Adresse complète]',
            '[NPA et localité]',
            "[Numéro d'assuré ou numéro de police]",
            '',
            "À l'attention de : [Nom de votre caisse maladie]",
            '',
            '[Lieu], le [date]',
            '',
            'Objet : Résiliation de mon assurance obligatoire des soins (LAMal)',
            '',
            'Madame, Monsieur,',
            '',
            'Par la présente, je vous informe de ma décision de résilier mon assurance obligatoire des soins (LAMal) auprès de votre caisse avec effet au 31 décembre [année].',
            '',
            'Cette résiliation concerne exclusivement mon assurance de base. Je souhaite conserver mes éventuelles assurances complémentaires auprès de votre compagnie.',
            '',
            'Je vous remercie de bien vouloir confirmer la réception de ma demande ainsi que la résiliation de mon contrat par écrit, sous réserve des conditions légales applicables.',
            '',
            'Avec mes salutations distinguées,',
            '',
            '[Signature]',
            '[Prénom et nom]',
          ],
        },
        {
          p: "Ce modèle concerne un changement au 1er janvier. Adaptez les dates si vous l'utilisez pour une autre année.",
        },
        {
          p: 'Envoyez votre lettre à l\'adresse de résiliation communiquée par votre assureur. Vérifiez aussi si votre caisse accepte une résiliation par son portail ou par un autre canal écrit.',
        },
        {
          p: 'Vous pouvez retrouver les [lettres types officielles de Priminfo](https://www.priminfo.admin.ch/fr/downloads/musterbriefe).',
        },
      ],
    },
    {
      h2: 'Peut-on changer de caisse maladie sans perdre son assurance complémentaire ?',
      blocks: [
        { p: "Oui. Et c'est une distinction très importante." },
        {
          p: 'Votre assurance de base et vos assurances complémentaires sont deux contrats différents.',
        },
        { h3: 'Assurance de base (LAMal)' },
        { p: 'Les prestations obligatoires sont définies par la loi.' },
        {
          p: "La caisse maladie ne peut pas refuser votre affiliation à l'assurance de base en raison de votre âge ou de votre état de santé.",
        },
        { h3: 'Assurance complémentaire (LCA)' },
        {
          p: 'Les garanties dépendent du contrat : hospitalisation, prestations dentaires, certaines médecines complémentaires ou autres couvertures.',
        },
        {
          p: 'Un nouvel assureur peut demander des renseignements médicaux, prévoir des réserves ou refuser une demande.',
        },
        {
          callout:
            "Ne résiliez donc jamais une assurance complémentaire existante avant d'avoir reçu une confirmation écrite d'admission pour la nouvelle couverture souhaitée.",
        },
        {
          p: 'Vous pouvez aussi conserver votre complémentaire auprès de votre ancienne caisse et prendre votre assurance de base ailleurs.',
        },
        {
          p: 'Pour mieux comprendre les deux types de couverture, consultez notre page [assurance maladie en Suisse](page:health).',
        },
      ],
    },
    {
      h2: 'Faut-il choisir la caisse maladie la moins chère ?',
      blocks: [
        { p: 'Pas nécessairement.' },
        {
          p: "Dans l'assurance de base, les prestations légales sont les mêmes, mais votre manière d'accéder aux soins peut changer selon le modèle.",
        },
        { p: 'Par exemple :' },
        {
          ul: [
            '**Modèle standard :** vous bénéficiez en principe du libre choix du médecin.',
            '**Médecin de famille :** vous devez généralement consulter votre médecin de famille en premier.',
            '**HMO :** votre premier contact est habituellement un centre médical ou un réseau désigné.',
            '**Télémédecine :** une consultation téléphonique ou numérique est normalement prévue avant certaines prises en charge.',
          ],
        },
        {
          p: 'Ces modèles comportent des règles et des exceptions qui varient selon les contrats.',
        },
        {
          p: 'Si vous tenez à conserver votre médecin ou souhaitez consulter directement certains spécialistes, vérifiez les conditions avant de changer.',
        },
        {
          p: 'Une prime plus basse ne doit pas vous faire découvrir après coup des restrictions qui compliquent votre quotidien.',
        },
      ],
    },
    {
      h2: 'Comment réduire sa prime sans changer de caisse maladie ?',
      blocks: [
        { p: "Changer d'assureur n'est pas la seule possibilité." },
        {
          p: 'Vous pouvez examiner votre franchise, votre modèle de soins ou votre couverture accident.',
        },
        { h3: 'Modifier votre franchise' },
        {
          p: 'Une franchise plus élevée permet généralement de réduire la prime mensuelle.',
        },
        {
          p: "En contrepartie, vous devrez payer davantage de frais de santé avant la participation de l'assureur.",
        },
        {
          p: "La franchise maximale de 2'500 CHF n'est donc pas forcément adaptée à toutes les situations.",
        },
        { h3: 'Choisir un autre modèle' },
        {
          p: "Passer d'un modèle standard à un modèle de médecin de famille, HMO ou télémédecine peut réduire votre prime.",
        },
        { p: 'Vérifiez les démarches et les conditions auprès de votre caisse.' },
        { h3: 'Vérifier la couverture accident' },
        {
          p: 'Si vous êtes salarié et couvert contre les accidents professionnels et non professionnels par votre employeur, vous pouvez, sous certaines conditions, exclure la couverture accident de votre assurance maladie de base.',
        },
        { p: 'Cela peut diminuer votre prime.' },
        {
          p: '**Vous hésitez entre changer de caisse et modifier votre contrat actuel ?**',
        },
        { cta: 'Faire le point sur mon assurance maladie' },
      ],
    },
  ],
  form: {
    id: 'demande-changement-caisse',
    heading: 'Votre demande de changement de caisse maladie',
    intro: [
      'Vous souhaitez comparer vos possibilités sans remplir immédiatement un long questionnaire ?',
      "Expliquez-nous simplement votre besoin. L'équipe COLOS pourra prendre contact avec vous.",
    ],
    title: 'Vous souhaitez changer de caisse maladie ?',
    description:
      'Indiquez votre situation et vos coordonnées. Nous pourrons vous contacter pour discuter des prochaines étapes.',
    topicLabel: 'Votre situation',
    topics: [
      'Je souhaite changer de caisse maladie',
      'Je veux comparer les primes',
      'Je souhaite réduire ma prime actuelle',
      "J'ai des questions sur ma complémentaire",
      'Je ne sais pas quelle franchise choisir',
    ],
    postcode: true,
    submit: 'Envoyer ma demande',
    disclaimer: [
      "Le formulaire transmet une demande de contact à COLOS SA. Il ne résilie pas votre assurance actuelle, ne garantit pas un changement avant l'échéance et ne constitue pas une nouvelle affiliation.",
    ],
  },
  faq: {
    h2: 'Questions fréquentes sur le changement de caisse maladie',
    items: [
      [
        "Jusqu'à quand peut-on changer de caisse maladie ?",
        [
          "Pour changer l'assurance de base au 1er janvier, votre résiliation doit parvenir à votre caisse actuelle au plus tard le 30 novembre.",
          'Il ne suffit pas de poster la lettre ce jour-là.',
        ],
      ],
      [
        'Peut-on changer de caisse maladie après le 30 novembre ?',
        [
          "Si le délai ordinaire est dépassé, un changement au 1er janvier n'est normalement plus possible.",
          'Il existe certaines situations particulières prévues par la loi, mais une simple envie de payer moins cher ne permet pas de dépasser la date limite.',
        ],
      ],
      [
        'Peut-on résilier sa caisse maladie par e-mail ?',
        [
          'Cela dépend des modalités acceptées par votre assureur.',
          "Certaines caisses permettent une résiliation numérique, d'autres exigent des formalités particulières.",
          'Vérifiez les instructions de votre caisse et demandez une confirmation écrite.',
        ],
      ],
      [
        "Peut-on changer de caisse maladie en cours d'année ?",
        [
          'Oui, mais uniquement sous certaines conditions.',
          'Un changement au 1er juillet est en principe possible avec le modèle standard, la franchise ordinaire de 300 CHF pour les adultes ou 0 CHF pour les enfants, et le libre choix des fournisseurs de prestations.',
          'La résiliation doit alors être reçue au plus tard le 31 mars.',
        ],
      ],
      [
        "Puis-je changer de caisse maladie avec une franchise de 2'500 CHF ?",
        [
          'Oui, pour un changement au 1er janvier en respectant les conditions légales.',
          "En revanche, une franchise de 2'500 CHF ne permet normalement pas le changement ordinaire au 1er juillet.",
        ],
      ],
      [
        "Une caisse maladie peut-elle refuser de m'accepter si je suis malade ?",
        [
          "Non, pas pour l'assurance obligatoire de base, dès lors que vous remplissez les conditions légales d'affiliation.",
          'Les règles sont différentes pour les assurances complémentaires.',
        ],
      ],
      [
        "Que se passe-t-il si j'ai des primes impayées ?",
        [
          'Certaines dettes échues envers votre assureur actuel peuvent empêcher le changement de caisse.',
          "Cela concerne notamment des primes ou participations aux coûts ayant fait l'objet des rappels prévus par la loi.",
          "Vérifiez votre situation directement avec l'assureur.",
        ],
      ],
      [
        'Dois-je changer de caisse maladie pour toute ma famille ?',
        [
          "Non. Les membres d'une famille peuvent être assurés auprès de différentes caisses.",
          'Il peut être utile de comparer les primes et les besoins de chaque personne séparément.',
        ],
      ],
      [
        'Vais-je perdre mes traitements en changeant de caisse maladie ?',
        [
          "Les prestations de l'assurance obligatoire restent définies par la LAMal.",
          'Cependant, selon le modèle choisi, les règles concernant votre premier interlocuteur médical ou certains fournisseurs de prestations peuvent changer.',
          'Vérifiez notamment la situation de votre médecin avant de choisir.',
        ],
      ],
      [
        'Dois-je prévenir personnellement mon ancienne caisse ?',
        [
          "Oui. Vous devez veiller à ce que la résiliation de votre assurance de base lui parvienne dans les délais et effectuer votre affiliation auprès de la nouvelle caisse.",
          "La nouvelle caisse doit ensuite notifier l'ancienne de la reprise de la couverture.",
        ],
      ],
      [
        "Peut-on changer de caisse maladie si la prime n'a pas augmenté ?",
        [
          "Oui. Le changement ordinaire de l'assurance de base pour le 1er janvier n'exige pas une augmentation individuelle de prime.",
          'Les délais légaux restent applicables.',
        ],
      ],
      [
        'Comment savoir si je peux vraiment économiser ?',
        [
          'Comparez les primes approuvées correspondant à votre code postal, votre âge, votre franchise, votre couverture accident et votre modèle.',
          'Une économie annoncée sans ces informations ne correspond pas nécessairement à votre situation.',
        ],
      ],
      [
        'COLOS peut-il résilier ma caisse maladie à ma place ?',
        [
          "Vous pouvez contacter COLOS pour demander quels services d'accompagnement sont disponibles.",
          "Toute démarche administrative éventuelle doit être clarifiée avec l'équipe et, si nécessaire, expressément autorisée.",
          'Le simple envoi du formulaire de contact ne constitue pas une résiliation.',
        ],
      ],
    ],
  },
  closing: {
    h2: 'Avant le 30 novembre, prenez une décision éclairée',
    blocks: [
      {
        p: "Vous n'êtes pas obligé de choisir une autre caisse simplement parce que votre prime augmente.",
      },
      {
        p: "Mais si vous souhaitez comparer les offres, changer de modèle ou comprendre les conséquences d'un changement, mieux vaut disposer des bonnes informations.",
      },
      { cta: 'Demander un conseil à COLOS' },
      {
        note: "Attention : si vous souhaitez changer d'assureur au 1er janvier, envoyez votre résiliation dans les délais indépendamment de votre demande de conseil.",
      },
    ],
  },
  more: {
    h2: 'Pour aller plus loin',
    links: [
      ['Assurance maladie en Suisse — COLOS', 'page:health'],
      ['Découvrir les assurances proposées par COLOS', 'page:services'],
      ['Contacter COLOS', 'page:contact'],
      ['Informations légales', 'page:legal'],
    ],
  },
}

export default body
