import type { Language } from './localized-routes'

type Coverage = {
  compare: string
  prepare: string
  faq: [string, string][]
}

export const coverage: Record<string, Record<Language, Coverage>> = {
  car: {
    fr: {
      compare:
        'La RC automobile couvre, dans les limites du contrat, les dommages causés à des tiers. Pour votre propre voiture, distinguez la casco partielle (par exemple vol ou grêle) et la couverture collision. Comparez-les avec la même franchise et la même base d’indemnisation.',
      prepare:
        'Pour demander un devis, indiquez le modèle, l’année de première mise en circulation, l’usage et le mode de financement. En cas de leasing, vérifiez les exigences du bailleur avant de choisir la casco.',
      faq: [
        [
          'Que faut-il vérifier si je change de voiture ?',
          'Demandez la date d’effet et l’attestation de RC pour l’immatriculation. Faites confirmer par écrit ce qui arrive au contrat du véhicule remplacé.',
        ],
        [
          'Une casco inclut-elle les dommages de parcage ?',
          'Vérifiez les conditions relatives à un auteur inconnu, le nombre de sinistres pris en charge et le plafond. Cette prestation peut être une option.',
        ],
      ],
    },
    de: {
      compare:
        'Die Motorfahrzeughaftpflicht deckt berechtigte Ansprüche Dritter im Rahmen der Police. Für das eigene Auto kommen Teilkasko, etwa für Hagel oder Diebstahl, und Kollisionskasko infrage. Vergleichen Sie Offerten mit gleichem Selbstbehalt und prüfen Sie die Entschädigung bei Totalschaden.',
      prepare:
        'Halten Sie Fahrzeugausweis, bisherige Police und Angaben zur Nutzung bereit. Bei einem Leasingfahrzeug klären Sie zuerst die verlangte Kaskodeckung. Der Beratungstermin dient auch dazu, Garage, Pannenhilfe und Bonusschutz einzeln zu prüfen.',
      faq: [
        [
          'Wann brauche ich den Versicherungsnachweis?',
          'Für die Einlösung benötigt das Strassenverkehrsamt einen Haftpflichtnachweis. Vereinbaren Sie mit dem Versicherer das Datum der Übermittlung.',
        ],
        [
          'Was ist bei Parkschäden wichtig?',
          'Fragen Sie nach Schäden durch unbekannte Dritte, der Anzahl versicherter Fälle und dem Höchstbetrag pro Ereignis.',
        ],
      ],
    },
    it: {
      compare:
        'La RC auto interviene per le pretese di terzi secondo la polizza. Per il proprio veicolo, distingua la casco parziale, ad esempio per furto o grandine, dalla copertura collisione. Confronti franchigie e indennizzo in caso di danno totale.',
      prepare:
        'Prepari licenza di circolazione, anno di prima immatricolazione, uso del veicolo e contratto di leasing. Il consulente può esaminare con lei assistenza stradale, scelta dell’officina e protezione del bonus.',
      faq: [
        [
          'Quando serve l’attestato RC?',
          'Per immatricolare il veicolo occorre un attestato di assicurazione RC. Concordi con l’assicuratore la data di trasmissione.',
        ],
        [
          'I danni di parcheggio sono inclusi?',
          'Verifichi se la polizza copre i danni causati da ignoti, quanti eventi ammette e quali limiti applica.',
        ],
      ],
    },
    en: {
      compare:
        'Motor liability covers eligible claims by third parties. For damage to your own vehicle, compare partial casco for events such as theft and hail with additional collision cover. Ask how a total loss would be valued and compare the same deductible.',
      prepare:
        'Bring your vehicle registration, first registration date, expected use and current policy. Check any lease requirements before adjusting cover. The adviser can also review garage restrictions, breakdown assistance and bonus protection.',
      faq: [
        [
          'When do I need proof of liability insurance?',
          'The cantonal vehicle registration office needs proof of motor liability cover to register the vehicle. Arrange the effective date with your insurer.',
        ],
        [
          'Does casco include parking damage?',
          'Check the wording for damage by an unidentified driver, limits per incident and the number of claims allowed.',
        ],
      ],
    },
  },
  health: {
    fr: {
      compare:
        'Les prestations de l’assurance obligatoire des soins (LAMal) sont définies par la loi. Le modèle précise notamment qui contacter en premier. Comparez la prime et les frais à votre charge selon la franchise, ainsi que l’accès aux cabinets qui vous intéressent.',
      prepare:
        'Préparez votre commune de résidence, votre franchise et le nom du modèle actuel. Pour une complémentaire (LCA), examinez à part les prestations, les réserves et la confirmation d’admission avant de résilier.',
      faq: [
        [
          'Dois-je déplacer ma complémentaire avec ma base ?',
          'Vous pouvez avoir deux assureurs différents. Une résiliation de la base ne résilie pas la complémentaire.',
        ],
        [
          'Le médecin de famille est-il toujours accepté ?',
          'Demandez si votre cabinet figure dans le réseau du modèle retenu avant de confirmer le changement.',
        ],
      ],
    },
    de: {
      compare:
        'Die obligatorische Grundversicherung nach KVG hat einen gesetzlich festgelegten Leistungskatalog. Für die Wahl zählen unter anderem Franchise, Prämie und erste Anlaufstelle im Krankheitsfall. Prüfen Sie beim Hausarztmodell, ob Ihre Praxis im Netz ist.',
      prepare:
        'Bringen Sie Ihre aktuelle Police mit Modell und Franchise zum Gespräch mit. Zusatzversicherungen nach VVG werden gesondert geprüft. Warten Sie bei einem Ersatz auf die schriftliche Aufnahmebestätigung mit den vereinbarten Bedingungen.',
      faq: [
        [
          'Muss die Zusatzversicherung bei derselben Kasse sein?',
          'Grund- und Zusatzversicherung können bei verschiedenen Versicherern geführt werden. Prüfen Sie die Verträge einzeln.',
        ],
        [
          'Was vergleicht der Prämienrechner?',
          'Er zeigt Prämien der Grundversicherung für Ihren Wohnort und Ihre Angaben. Die Leistungen einer Zusatzversicherung sind separat zu vergleichen.',
        ],
      ],
    },
    it: {
      compare:
        'Le prestazioni dell’assicurazione obbligatoria delle cure secondo la LAMal sono definite dalla legge. Il modello stabilisce anche a chi rivolgersi per primo. Confronti premio e franchigia, verificando che il suo medico sia ammesso nel modello.',
      prepare:
        'Porti la polizza con comune di domicilio, franchigia e modello. Per una complementare secondo la LCA esamini prestazioni, riserve e accettazione scritta prima di disdire la copertura attuale.',
      faq: [
        [
          'Posso mantenere la complementare presso un’altra cassa?',
          'Sì. Base e complementare sono contratti distinti e possono essere gestiti da assicuratori diversi.',
        ],
        [
          'Come verifico la scelta del medico?',
          'Controlli l’elenco degli studi convenzionati e chieda all’assicuratore una conferma per il modello scelto.',
        ],
      ],
    },
    en: {
      compare:
        'Compulsory basic insurance under the KVG/LAMal covers statutory benefits. Compare premiums, annual deductible and the care model’s first point of contact. Check whether your chosen practice participates in the network.',
      prepare:
        'Bring your current policy and municipality of residence. Supplementary insurance under the VVG/LCA has its own benefits and admission terms. Obtain written acceptance and check any exclusions before cancelling existing supplementary cover.',
      faq: [
        [
          'Can I keep supplementary cover with another insurer?',
          'Yes. Your basic and supplementary policies can be with different insurers and have separate cancellation conditions.',
        ],
        [
          'Does the premium calculator include supplementary benefits?',
          'It compares basic insurance premiums. Ask the adviser to review any supplementary benefits separately.',
        ],
      ],
    },
  },
  life: {
    fr: {
      compare:
        'Estimez les revenus à remplacer et les engagements à couvrir en cas de décès. Une assurance de risque pur et un contrat associant protection et épargne n’ont pas la même structure de frais ni la même souplesse.',
      prepare:
        'Listez les personnes à protéger, la durée souhaitée et les prestations déjà prévues par votre caisse de pension. Demandez les valeurs de rachat et distinguez les montants garantis des projections.',
      faq: [
        [
          'Que se passe-t-il si je cesse de verser les primes ?',
          'Demandez une illustration des conséquences selon l’année d’arrêt. La couverture et la valeur disponible dépendent du contrat.',
        ],
      ],
    },
    de: {
      compare:
        'Ermitteln Sie zuerst, welches Einkommen Ihrer Familie bei einem Todesfall fehlen würde. Vergleichen Sie eine reine Risikoversicherung mit einer Police mit Sparanteil. Laufzeit, Kosten und Flexibilität unterscheiden sich.',
      prepare:
        'Bringen Sie Pensionskassenausweis und bestehende Policen mit. Klären Sie Begünstigung, Versicherungssumme und die Folgen eines vorzeitigen Ausstiegs. Lassen Sie garantierte Leistungen und Modellrechnungen getrennt ausweisen.',
      faq: [
        [
          'Was bedeutet Rückkaufswert?',
          'Das ist der vertraglich ermittelte Wert bei einer vorzeitigen Auflösung, soweit ein solcher vorgesehen ist. Verlangen Sie die Tabelle für verschiedene Vertragsjahre.',
        ],
      ],
    },
    it: {
      compare:
        'Stimi il reddito che mancherebbe alla famiglia in caso di decesso. Una polizza di puro rischio e una soluzione che include risparmio hanno costi e vincoli differenti.',
      prepare:
        'Porti il certificato della cassa pensioni e le polizze attuali. Verifichi beneficiari, durata, valore di riscatto e distinzione tra prestazioni garantite e proiezioni.',
      faq: [
        [
          'Cosa succede se interrompo i premi?',
          'Chieda un calcolo per l’anno in cui pensa di interrompere. Le conseguenze su capitale e copertura dipendono dal contratto.',
        ],
      ],
    },
    en: {
      compare:
        'Estimate the income your dependants would lose and the debts they would need to cover. Compare term life cover with policies combining protection and savings, including fees and flexibility.',
      prepare:
        'Bring your pension fund statement and current policies. Review beneficiaries, term and the consequences of ending payments. Request guaranteed benefits and projections separately.',
      faq: [
        [
          'What is a surrender value?',
          'It is the contractually calculated amount payable on early termination where the policy provides one. Ask for examples from several policy years.',
        ],
      ],
    },
  },
  household: {
    fr: {
      compare:
        'Inventoriez meubles, vêtements et appareils au prix de remplacement. Vérifiez les événements assurés et les sous-limites pour bijoux, vélos et vol hors du domicile.',
      prepare:
        'Indiquez le nombre de pièces, les personnes du ménage et les objets de valeur. En cas de déménagement, demandez à quelle date la nouvelle adresse est couverte.',
      faq: [
        [
          'Mes dommages à un tiers sont-ils couverts ?',
          'L’assurance ménage porte sur vos biens. Pour les prétentions de tiers, examinez séparément la responsabilité civile privée.',
        ],
      ],
    },
    de: {
      compare:
        'Erstellen Sie ein Inventar zu heutigen Wiederbeschaffungspreisen, einschliesslich Kleidung und Elektronik. Prüfen Sie die versicherten Gefahren und Limiten für Wertsachen, Velos und einfachen Diebstahl auswärts.',
      prepare:
        'Nennen Sie die Wohnungsgrösse und die mitversicherten Personen. Bei einem Umzug klären Sie, ab wann beide Adressen und neu angeschaffte Gegenstände erfasst sind.',
      faq: [
        [
          'Gehört die Privathaftpflicht zum Hausrat?',
          'Hausrat schützt eigene Sachen. Für Ansprüche Dritter benötigen Sie eine entsprechende Haftpflichtdeckung. Beide können in derselben Police stehen.',
        ],
      ],
    },
    it: {
      compare:
        'Inventari mobili, vestiti e apparecchi al costo attuale di sostituzione. Verifichi i rischi assicurati e i limiti per gioielli, biciclette e furto semplice fuori casa.',
      prepare:
        'Indichi dimensioni dell’abitazione, persone della stessa economia domestica e oggetti di valore. In caso di trasloco verifichi la decorrenza per il nuovo indirizzo.',
      faq: [
        [
          'Sono inclusi i danni causati ad altre persone?',
          'La mobilia riguarda i suoi beni. Per le pretese di terzi occorre esaminare la responsabilità civile privata.',
        ],
      ],
    },
    en: {
      compare:
        'Inventory furniture, clothing and electronics at today’s replacement cost. Review insured events and sublimits for jewellery, bicycles and theft away from home.',
      prepare:
        'Bring the size of your home, household members and details of valuable items. When moving, ask when each address is covered and whether the sum insured needs updating.',
      faq: [
        [
          'Does this cover damage I cause to someone else’s property?',
          'Contents insurance protects your belongings. Check private liability separately for third-party claims, even when both appear on the same policy.',
        ],
      ],
    },
  },
  'legal-protection': {
    fr: {
      compare:
        'Comparez les litiges couverts dans la vie privée et la circulation. Vérifiez territoires, plafonds, franchise et modalités de choix d’un avocat.',
      prepare:
        'Précisez si la question concerne le travail, le bail ou la route. Si un conflit est déjà né, indiquez la date du premier événement avant toute demande de prise en charge.',
      faq: [
        [
          'Un litige déjà en cours est-il assuré ?',
          'La date de l’événement et un éventuel délai de carence comptent. Demandez une confirmation écrite avant de mandater un avocat.',
        ],
      ],
    },
    de: {
      compare:
        'Prüfen Sie, welche Rechtsgebiete Privat- und Verkehrsrechtsschutz umfassen. Vergleichen Sie örtliche Geltung, Kostenlimiten, Selbstbehalt und Bedingungen der Anwaltswahl.',
      prepare:
        'Ordnen Sie das Anliegen etwa dem Miet-, Arbeits- oder Strassenverkehrsrecht zu. Bei einem bestehenden Konflikt ist der Zeitpunkt des auslösenden Ereignisses wichtig.',
      faq: [
        [
          'Sind schon laufende Streitigkeiten versichert?',
          'Entscheidend sind der Versicherungsbeginn, das auslösende Ereignis und allfällige Wartefristen. Lassen Sie sich vor der Mandatierung die Kostengutsprache bestätigen.',
        ],
      ],
    },
    it: {
      compare:
        'Verifichi quali controversie rientrano nella protezione privata e della circolazione. Confronti territorio, massimali, franchigia e condizioni per la scelta dell’avvocato.',
      prepare:
        'Precisi se il tema riguarda locazione, lavoro o circolazione. Se esiste già una controversia, ricostruisca la data dell’evento che l’ha originata.',
      faq: [
        [
          'Una vertenza già iniziata è coperta?',
          'Contano data dell’evento, inizio della polizza e termini di attesa. Chieda una garanzia scritta prima di conferire un mandato.',
        ],
      ],
    },
    en: {
      compare:
        'Compare private and motoring legal protection by area of law. Check territorial limits, legal fees, deductible and the rules on appointing your own lawyer.',
      prepare:
        'Identify whether your concern involves tenancy, employment or road use. If a disagreement has already arisen, establish when the underlying event occurred.',
      faq: [
        [
          'Can I claim for a dispute that has started?',
          'Eligibility depends on the triggering event, start date and any waiting period. Ask for written cost approval before instructing a lawyer.',
        ],
      ],
    },
  },
  travel: {
    fr: {
      compare:
        'L’annulation concerne les frais engagés avant un départ empêché pour une raison assurée. L’assistance intervient pendant le séjour selon le contrat. Vérifiez les personnes, destinations, durées et motifs couverts.',
      prepare:
        'Pour demander une offre, indiquez le pays, les dates, le montant non remboursable et les personnes à assurer. Comparez vos garanties de carte de crédit avant de souscrire.',
      faq: [
        [
          'Quand faut-il organiser la couverture ?',
          'Vérifiez les délais après réservation et la date de prise d’effet. Un événement déjà connu peut être exclu.',
        ],
        [
          'Une police annuelle couvre-t-elle les longs séjours ?',
          'Contrôlez la durée maximale par voyage, même si le contrat est annuel.',
        ],
      ],
    },
    de: {
      compare:
        'Annullierungskosten betreffen gebuchte Leistungen vor Reisebeginn. Assistance betrifft Hilfe unterwegs. Prüfen Sie versicherte Gründe, Länder, Mitreisende und Höchstdauer pro Reise.',
      prepare:
        'Nennen Sie Reisedaten, Buchungskosten und nicht erstattbare Beträge. Legen Sie die Leistungen Ihrer Kreditkarte daneben, damit Doppelversicherungen erkennbar werden.',
      faq: [
        [
          'Wann beginnt der Annullierungsschutz?',
          'Prüfen Sie Abschlussfrist nach Buchung, Versicherungsbeginn und Ausschlüsse für bereits bekannte Ereignisse.',
        ],
      ],
    },
    it: {
      compare:
        'L’annullamento riguarda costi già sostenuti prima di una partenza impedita per un motivo assicurato. L’assistenza riguarda gli imprevisti durante il soggiorno. Verifichi Paesi, persone e durata massima.',
      prepare:
        'Indichi date, costi non rimborsabili e partecipanti. Confronti le prestazioni della carta di credito per individuare eventuali doppioni.',
      faq: [
        [
          'Quando inizia la copertura annullamento?',
          'Controlli la data di decorrenza, il termine dalla prenotazione e le esclusioni per eventi già noti.',
        ],
      ],
    },
    en: {
      compare:
        'Cancellation cover addresses eligible prepaid losses before departure. Assistance applies while travelling. Check covered reasons, territories, travelling companions and maximum trip length.',
      prepare:
        'List dates, non-refundable bookings and people to insure. Review any credit card benefits alongside the offer for overlaps and payment conditions.',
      faq: [
        [
          'When should I arrange cancellation cover?',
          'Check the purchase deadline after booking and the effective date. An event you already know about may be excluded.',
        ],
      ],
    },
  },
  pets: {
    fr: {
      compare:
        'Pour un chien ou un chat, distinguez accident et maladie. Comparez plafond annuel, franchise et part des frais vétérinaires remboursée.',
      prepare:
        'Indiquez l’espèce, l’âge et le type de soins souhaité. Demandez les conditions d’entrée et les délais d’attente avant d’arrêter une couverture existante.',
      faq: [
        [
          'Les affections antérieures sont-elles couvertes ?',
          'Vérifiez les exclusions et les réserves d’admission dans l’offre écrite.',
        ],
      ],
    },
    de: {
      compare:
        'Unterscheiden Sie bei Hund und Katze Unfall- und Krankheitskosten. Prüfen Sie Jahreslimite, Franchise und den Anteil der erstatteten Tierarztrechnung.',
      prepare:
        'Halten Sie Tierart, Alter und gewünschte Leistungen bereit. Klären Sie Aufnahmebedingungen und Wartefristen, bevor Sie Ihre bestehende Police kündigen.',
      faq: [
        [
          'Sind Vorerkrankungen mitversichert?',
          'Prüfen Sie die Ausschlüsse und schriftlichen Aufnahmebedingungen für Ihr Tier.',
        ],
      ],
    },
    it: {
      compare:
        'Per cani e gatti distingua spese dovute a infortunio e malattia. Confronti massimale annuo, franchigia e percentuale di rimborso delle fatture veterinarie.',
      prepare:
        'Indichi specie, età e prestazioni desiderate. Prima di sostituire una polizza verifichi condizioni di ammissione e termini di attesa.',
      faq: [
        [
          'Le malattie preesistenti sono incluse?',
          'Controlli esclusioni e riserve nelle condizioni scritte per il suo animale.',
        ],
      ],
    },
    en: {
      compare:
        'Distinguish accident cover from illness cover for dogs and cats. Check the annual limit, deductible and percentage reimbursed on veterinary bills.',
      prepare:
        'Bring the animal’s species, age and the benefits you want to review. Check entry requirements and waiting periods before replacing existing insurance.',
      faq: [
        [
          'Are pre-existing conditions covered?',
          'Review exclusions and any specific reservations in the written terms for your animal.',
        ],
      ],
    },
  },
}
