import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assurance dentaire en Suisse : soins et orthodontie",
  intro: md("Un appareil orthodontique, une couronne ou des soins courants représentent des dépenses différentes. Pour comparer une complémentaire dentaire, partez du traitement que vous souhaitez protéger et vérifiez ce que la police prévoit pour la personne assurée."),
  sections: sections(`
## Ce que rembourse l’assurance de base
Les soins dentaires ordinaires ne sont en principe pas pris en charge par la LAMal. L’OFSP décrit des exceptions, notamment pour certaines maladies graves. Pour un dommage dentaire lié à un accident, vérifiez quelle assurance est compétente. La complémentaire dentaire est facultative et ses conditions sont distinctes de la LAMal.

## Comparer selon le type de traitement
Séparez prévention, soins conservateurs, prothèses et orthodontie. Une même police peut prévoir des plafonds différents pour un contrôle, une couronne ou un appareil. Pour les enfants et adolescents, demandez si une limite d’âge s’applique au début ou à la fin d’un traitement orthodontique. Pour les adultes, vérifiez notamment les règles relatives aux prothèses et les soins admissibles à l’étranger.

## Préparer l’admission et le devis
L’assureur peut demander un certificat dentaire et appliquer un délai d’attente ou des exclusions. Un traitement déjà recommandé n’est pas automatiquement admissible. Pour un traitement important, demandez un devis au dentiste et vérifiez si l’assureur exige une validation écrite avant le début des soins. Ne joignez pas de dossier médical à la première demande de conseil.

## Lire le plafond avec le pourcentage
Exemple fictif : pour un appareil admissible de CHF 3’000, un remboursement de 50 % serait de CHF 1’500 avant plafonnement. Si la police fixe le plafond à CHF 1’000 et qu’il est entièrement disponible, le remboursement ne dépasserait pas CHF 1’000, sous réserve des autres conditions. Comparez aussi le coût cumulé des primes. Ce calcul ne constitue pas une offre.

[OFSP – soins dentaires](https://www.bag.admin.ch/fr/soins-dentaires)
`),
  form: {
    id: 'dental-advice',
    heading: "Demander un conseil sur l’assurance dentaire",
    intro: [],
    title: "Demander un conseil sur l’assurance dentaire",
    description: "Indiquez le type de couverture à comparer.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Envoyer ma demande",
    disclaimer: ["Ce formulaire ne conclut aucun contrat. Ne transmettez ni diagnostic ni document médical.", "[Politique de confidentialité](page:privacy)"],
  },
  faq: {
    h2: "Questions fréquentes",
    items: faq(`
### Les appareils dentaires usuels sont-ils couverts par la LAMal ?
En principe non. Consultez les exceptions légales recensées par l’OFSP.

### Faut-il attendre le devis de l’orthodontiste pour se renseigner ?
Non. Vous pouvez vous renseigner à l’avance. Si un traitement est déjà prévu, demandez si la police peut le couvrir.

### Puis-je utiliser une complémentaire ambulatoire existante ?
Vérifiez les prestations dentaires déjà incluses et leurs limites avant de souscrire une couverture séparée.
`),
  },
  closing: section("## Demander un conseil sur l’assurance dentaire\nIndiquez le type de couverture à comparer."),
  more: {
    h2: "À consulter aussi",
    links: [
      ["Complémentaire ambulatoire", 'page:supplementary-outpatient'],
      ["Assurance de base LAMal", 'page:health'],
    ],
  },
}

export default body
