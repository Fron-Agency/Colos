import type { Language } from './localized-routes'

type Summary = [title: string, description: string]
export const serviceSummaries: Record<string, Record<Language, Summary>> = {
  health: {
    fr: [
      'Assurance de base LAMal : prestations et modèles de soins',
      'Comparez les modèles de soins et la franchise de votre assurance de base. Examinez séparément vos besoins en assurance complémentaire.',
    ],
    de: [
      'Krankenkassenberatung in der Schweiz',
      'Welche Franchise und welches Versicherungsmodell passen zu Ihnen? COLOS berät Sie zur Grundversicherung und prüft Zusatzdeckungen separat.',
    ],
    it: [
      'Assicurazione malattia in Svizzera',
      'Confronti franchigia e modello di cura della sua assicurazione di base. Valuti separatamente le prestazioni complementari.',
    ],
    en: [
      'Swiss basic health insurance (KVG): cover and care models',
      'Compare deductibles and care models for Swiss basic health insurance. Review supplementary benefits separately with COLOS.',
    ],
  },
  car: {
    fr: [
      'Assurance voiture en Suisse',
      'Comparez la RC auto et les couvertures casco selon la valeur de votre voiture, votre financement et votre franchise.',
    ],
    de: [
      'Autoversicherungen in der Schweiz vergleichen',
      'Vergleichen Sie Haftpflicht, Teilkasko und Vollkasko für Ihr Fahrzeug. Prüfen Sie Selbstbehalt, Leasingvorgaben und Zusatzdeckungen.',
    ],
    it: [
      'Assicurazione auto in Svizzera',
      'Confronti responsabilità civile, casco parziale e casco totale in base al valore del veicolo, al leasing e alla franchigia.',
    ],
    en: [
      'Compare car insurance in Switzerland',
      'Compare motor liability, partial casco and collision cover for your vehicle, taking account of its value, lease and deductible.',
    ],
  },
  life: {
    fr: [
      'Comparer les assurances vie en Suisse',
      'Évaluez le capital nécessaire à vos proches et les différences entre protection décès et épargne à long terme.',
    ],
    de: [
      'Lebensversicherungen vergleichen',
      'Prüfen Sie Todesfallschutz, Laufzeit und Begünstigung. Besprechen Sie mit COLOS, ob Sie Risikoschutz und Sparen verbinden möchten.',
    ],
    it: [
      'Confrontare le assicurazioni vita',
      'Valuti capitale in caso di decesso, durata e beneficiari. Con COLOS può distinguere la protezione finanziaria dal risparmio.',
    ],
    en: [
      'Compare Swiss life insurance',
      'Review the benefit your family would need, the length of cover and the costs of combining protection and savings.',
    ],
  },
  household: {
    fr: [
      'Assurance ménage et habitation',
      'Estimez la valeur de remplacement de vos biens et comparez la couverture du mobilier, du vol et des effets personnels.',
    ],
    de: [
      'Hausratversicherungen vergleichen',
      'Schätzen Sie den Ersatzwert Ihres Hausrats und vergleichen Sie Deckungen für Diebstahl, Feuer und Wasser sowie die Selbstbehalte.',
    ],
    it: [
      'Assicurazione economia domestica',
      'Stimi il valore a nuovo della mobilia e confronti coperture, franchigie e limiti per i beni che porta fuori casa.',
    ],
    en: [
      'Compare household contents insurance',
      'Estimate the replacement value of your belongings and check cover limits for theft, water damage and items away from home.',
    ],
  },
  'legal-protection': {
    fr: [
      'Comparer la protection juridique',
      'Vérifiez les domaines du droit assurés, les délais de carence et la prise en charge des frais en cas de litige.',
    ],
    de: [
      'Rechtsschutzversicherungen vergleichen',
      'Vergleichen Sie Privat- und Verkehrsrechtsschutz, Wartefristen und Kostenlimiten für die Rechtsvertretung.',
    ],
    it: [
      'Assicurazione di protezione giuridica',
      'Confronti protezione privata e della circolazione, termini di attesa e limiti di spesa per le controversie.',
    ],
    en: [
      'Compare legal protection insurance',
      'Check which private and motoring disputes a policy covers, its waiting periods and how it pays legal costs.',
    ],
  },
  travel: {
    fr: [
      'Assurance voyage en Suisse',
      'Comparez annulation avant le départ et assistance sur place selon votre destination, vos réservations et la durée du voyage.',
    ],
    de: [
      'Reiseversicherungen vergleichen',
      'Prüfen Sie Annullierungskosten und Assistance für Ihre Reise. Vergleichen Sie Geltungsgebiet und die Dauer je Aufenthalt.',
    ],
    it: [
      'Confrontare le assicurazioni viaggio',
      'Verifichi spese di annullamento e assistenza durante il viaggio in base a destinazione, prenotazioni e durata.',
    ],
    en: [
      'Compare travel insurance',
      'Check cancellation costs before departure and assistance abroad against your bookings, destinations and trip length.',
    ],
  },
  pets: {
    fr: [
      'Assurance pour chiens et chats',
      'Comparez la participation aux frais vétérinaires, les conditions d’admission et les exclusions pour votre animal.',
    ],
    de: [
      'Tierversicherung für Hunde und Katzen',
      'Vergleichen Sie Beiträge an Tierarztkosten, Aufnahmebedingungen und Ausschlüsse für Ihren Hund oder Ihre Katze.',
    ],
    it: [
      'Assicurazione per cani e gatti',
      'Confronti rimborsi delle cure veterinarie, requisiti di ammissione, franchigie ed esclusioni per il suo animale.',
    ],
    en: [
      'Pet insurance for dogs and cats',
      'Compare contributions to veterinary bills and check age limits, deductibles and exclusions for your animal.',
    ],
  },
}
