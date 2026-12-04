import type { Language } from './localized-routes'

type Coverage = {
  compare: string
  prepare: string
  faq: [string, string][]
}

export const coverage: Record<string, Record<Language, Coverage>> = {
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
    it: {
      compare:
        'Le prestazioni dell’assicurazione obbligatoria delle cure medico-sanitarie (LAMal) sono stabilite dalla legge. Il modello precisa in particolare chi contattare per primo. Confronti il premio e i costi a Suo carico in base alla franchigia, nonché l’accesso agli studi medici che Le interessano.',
      prepare:
        'Prepari il Comune di domicilio, la Sua franchigia e il nome del modello attuale. Per una complementare (LCA) esamini separatamente le prestazioni, le riserve e la conferma di ammissione prima di disdire.',
      faq: [
        [
          'Devo trasferire la complementare insieme all’assicurazione di base?',
          'Può avere due assicuratori diversi. La disdetta dell’assicurazione di base non disdice la complementare.',
        ],
        [
          'Il medico di famiglia è sempre accettato?',
          'Chieda se il Suo studio medico fa parte della rete del modello scelto prima di confermare il cambiamento.',
        ],
      ],
    },
  },
  car: {
    fr: {
      compare:
        'La RC automobile couvre, dans les limites du contrat, les dommages causés à des tiers. Pour votre propre voiture, distinguez la casco partielle (par exemple vol ou grêle) et la couverture collision. Comparez-les avec la même franchise et la même base d’indemnisation. Exemple fictif : avec des garanties équivalentes, une prime annuelle de CHF 900 et une franchise collision de CHF 1’000 coûtent CHF 150 de moins par an qu’une prime de CHF 1’050 et une franchise de CHF 500 si aucun sinistre ne survient. Pour une collision couverte dont le coût dépasse les deux franchises, le total prime et franchise est de CHF 1’900 dans le premier cas et de CHF 1’550 dans le second. Comparez aussi la valeur indemnisée en cas de dommage total. Ces chiffres ne sont pas des tarifs.',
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
    en: {
      compare:
        'Motor liability covers eligible claims by third parties. For damage to your own vehicle, compare partial casco for events such as theft and hail with additional collision cover. Ask how a total loss would be valued and compare the same deductible. Illustrative example: For otherwise equivalent cover, an annual premium of CHF 900 with a CHF 1,000 collision excess costs CHF 150 less in a claim-free year than a CHF 1,050 premium with a CHF 500 excess. For one covered collision costing more than both excesses, premium plus excess would be CHF 1,900 under the first policy and CHF 1,550 under the second. Compare total-loss compensation as well. These figures are not quoted prices.',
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
    it: {
      compare:
        'La RC veicoli a motore copre, nei limiti del contratto, i danni causati a terzi. Per la propria auto, distingua la casco parziale (per esempio furto o grandine) dalla copertura collisione. Le confronti con la stessa franchigia e la stessa base di indennizzo. Esempio ipotetico: a parità di copertura e in assenza di sinistri, un premio annuo di CHF 900 con franchigia collisione di CHF 1’000 costa CHF 150 in meno di un premio di CHF 1’050 con franchigia di CHF 500. Per una collisione coperta il cui costo supera entrambe le franchigie, il totale di premio e franchigia è di CHF 1’900 nel primo caso e CHF 1’550 nel secondo. Confronti anche l’indennizzo in caso di danno totale. Queste cifre non sono tariffe.',
      prepare:
        'Per richiedere un preventivo indichi il modello, l’anno della prima messa in circolazione, l’uso e il tipo di finanziamento. In caso di leasing, verifichi le esigenze del locatore prima di scegliere la casco.',
      faq: [
        [
          'Che cosa verificare se cambio auto?',
          'Chieda la data di decorrenza e l’attestato di assicurazione RC per l’immatricolazione. Si faccia confermare per iscritto che cosa succede al contratto del veicolo sostituito.',
        ],
        [
          'La casco include i danni di parcheggio?',
          'Verifichi le condizioni relative a un autore sconosciuto, il numero di sinistri coperti e il massimale. Questa prestazione può essere un’opzione.',
        ],
      ],
    },
  },
  life: {
    fr: {
      compare:
        'Estimez les revenus à remplacer et les engagements à couvrir en cas de décès. Une assurance de risque pur et un contrat associant protection et épargne n’ont pas la même structure de frais ni la même souplesse. Exemple fictif : si des charges de CHF 4’600 par mois subsistent et que les ressources confirmées des proches atteignent CHF 2’800, l’écart est de CHF 1’800 par mois. Sur deux ans, cela représente CHF 43’200 avant les frais ponctuels. Utilisez ce calcul pour préparer la discussion sur le capital décès. Vérifiez séparément les bénéficiaires et les prestations existantes. Ce montant n’est pas une recommandation de capital. Pour le pilier 3a, comparez séparément un compte, une solution investie et une police avec couverture de risque. Examinez l’accès au capital, les frais et l’effet d’une interruption des versements. Les conditions de déduction et de retrait dépendent de la loi et de votre situation. Vérifiez les limites de l’année auprès de l’OFAS avant toute décision.',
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
    en: {
      compare:
        'Estimate the income your dependants would lose and the debts they would need to cover. Compare term life cover with policies combining protection and savings, including fees and flexibility. Illustrative example: If ongoing expenses after a death are CHF 4,600 a month and survivors have CHF 2,800 in confirmed resources, the shortfall is CHF 1,800 a month. Over two years that is CHF 43,200 before one-off expenses. Use the calculation to prepare a discussion about death benefit cover. Check beneficiaries and existing benefits separately. The figure is not a recommended sum insured. For pillar 3a, compare a savings account, an investment solution and a policy with risk cover separately. Check access to your money, charges and what happens if you pause contributions. Tax deductions and withdrawals depend on the legal conditions and your circumstances. Check the federal limits for the relevant year before deciding.',
      prepare:
        'Bring your pension fund statement and current policies. Review beneficiaries, term and the consequences of ending payments. Request guaranteed benefits and projections separately.',
      faq: [
        [
          'What is a surrender value?',
          'It is the contractually calculated amount payable on early termination where the policy provides one. Ask for examples from several policy years.',
        ],
      ],
    },
    it: {
      compare:
        'Stimi i redditi da sostituire e gli impegni da coprire in caso di decesso. Un’assicurazione di rischio puro e un contratto che unisce protezione e risparmio non hanno la stessa struttura dei costi né la stessa flessibilità. Esempio ipotetico: se dopo un decesso le spese ricorrenti sono di CHF 4’600 al mese e le risorse confermate dei familiari ammontano a CHF 2’800, la differenza è di CHF 1’800 al mese. In due anni sono CHF 43’200, prima delle spese una tantum. Usi il calcolo per preparare un colloquio sul capitale in caso di decesso. Verifichi separatamente beneficiari e prestazioni esistenti. La cifra non è una somma assicurata raccomandata. Per il pilastro 3a confronti separatamente un conto, una soluzione d’investimento e una polizza con copertura dei rischi. Verifichi l’accesso al capitale, i costi e gli effetti di un’interruzione dei versamenti. Deduzioni e prelievi dipendono dai requisiti di legge e dalla Sua situazione. Prima di decidere, verifichi con l’UFAS i limiti dell’anno interessato.',
      prepare:
        'Elenchi le persone da proteggere, la durata desiderata e le prestazioni già previste dalla Sua cassa pensioni. Chieda i valori di riscatto e distingua gli importi garantiti dalle proiezioni.',
      faq: [
        [
          'Che cosa succede se smetto di pagare i premi?',
          'Chieda un’illustrazione delle conseguenze in base all’anno di interruzione. La copertura e il valore disponibile dipendono dal contratto.',
        ],
      ],
    },
  },
  household: {
    fr: {
      compare:
        'Inventoriez meubles, vêtements et appareils au prix de remplacement. Vérifiez les événements assurés et les sous-limites pour bijoux, vélos et vol hors du domicile. Pour limiter les oublis, passez pièce par pièce et incluez aussi les biens conservés à la cave. Actualisez cet inventaire après un déménagement ou un achat important et vérifiez si le contrat applique une autre base de valeur pour certains objets.',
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
    en: {
      compare:
        'Inventory furniture, clothing and electronics at today’s replacement cost. Review insured events and sublimits for jewellery, bicycles and theft away from home. Go room by room and include anything stored in the cellar. Update the list after a move or major purchase, and check whether the policy uses another valuation basis for particular items.',
      prepare:
        'Bring the size of your home, household members and details of valuable items. When moving, ask when each address is covered and whether the sum insured needs updating.',
      faq: [
        [
          'Does this cover damage I cause to someone else’s property?',
          'Contents insurance protects your belongings. Check private liability separately for third-party claims, even when both appear on the same policy.',
        ],
      ],
    },
    it: {
      compare:
        'Faccia l’inventario di mobili, vestiti e apparecchi al prezzo di sostituzione. Verifichi gli eventi assicurati e i limiti parziali per gioielli, biciclette e furto fuori dal domicilio. Proceda stanza per stanza, senza dimenticare ciò che conserva in cantina. Aggiorni l’elenco dopo un trasloco o un acquisto importante e verifichi se il contratto applica una base di valutazione diversa per determinati oggetti.',
      prepare:
        'Indichi il numero di locali, le persone dell’economia domestica e gli oggetti di valore. In caso di trasloco, chieda da quale data il nuovo indirizzo è coperto.',
      faq: [
        [
          'I danni che causo a terzi sono coperti?',
          'L’assicurazione economia domestica riguarda i Suoi beni. Per le pretese di terzi esamini separatamente la responsabilità civile privata.',
        ],
      ],
    },
  },
  'legal-protection': {
    fr: {
      compare:
        'Comparez les litiges couverts dans la vie privée et la circulation. Vérifiez territoires, plafonds, franchise et modalités de choix d’un avocat. Vérifiez si le plafond s’applique par litige ou pour toute l’année, et si un plafond distinct concerne les avis juridiques ou les frais de procédure à l’étranger. Demandez si un premier avis téléphonique inclut seulement une orientation ou si le contrat prévoit aussi une prise en charge de frais d’avocat et de justice dans le domaine concerné. En cas de litige, vérifiez la procédure d’accord avant d’engager ces frais.',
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
    en: {
      compare:
        'Compare private and motoring legal protection by area of law. Check territorial limits, legal fees, deductible and the rules on appointing your own lawyer. Check whether the limit applies per legal case or across the year, and whether advice or proceedings abroad have a separate limit. Ask whether an initial telephone consultation provides guidance only, and whether the policy also covers legal representation and court costs in the relevant area. If a dispute arises, check how to obtain cost approval before incurring those fees.',
      prepare:
        'Identify whether your concern involves tenancy, employment or road use. If a disagreement has already arisen, establish when the underlying event occurred.',
      faq: [
        [
          'Can I claim for a dispute that has started?',
          'Eligibility depends on the triggering event, start date and any waiting period. Ask for written cost approval before instructing a lawyer.',
        ],
      ],
    },
    it: {
      compare:
        'Confronti le controversie coperte nella vita privata e nella circolazione. Verifichi validità territoriale, massimali, franchigia e modalità di scelta di un avvocato. Verifichi se il massimale si applica per controversia o per l’intero anno e se la consulenza o i procedimenti all’estero hanno un limite separato. Chieda se la prima consulenza telefonica fornisce solo un orientamento oppure se la polizza prevede anche spese legali e giudiziarie nell’ambito interessato. In caso di controversia verifichi come ottenere l’autorizzazione prima di sostenere tali costi.',
      prepare:
        'Precisi se la questione riguarda il lavoro, la locazione o la strada. Se un conflitto è già sorto, indichi la data del primo evento prima di qualsiasi richiesta di presa a carico.',
      faq: [
        [
          'Una controversia già in corso è assicurata?',
          'Contano la data dell’evento ed eventuali termini di carenza. Chieda una conferma scritta prima di incaricare un avvocato.',
        ],
      ],
    },
  },
  travel: {
    fr: {
      compare:
        'L’annulation concerne les frais engagés avant un départ empêché pour une raison assurée. L’assistance intervient pendant le séjour selon le contrat. Vérifiez les personnes, destinations, durées et motifs couverts. Avant de comparer une offre, calculez le montant réellement exposé. Pour un voyage fictif de CHF 2’400 dont CHF 900 restent remboursables par les prestataires, la perte maximale liée à ces réservations est de CHF 1’500 à ce moment-là. La police détermine ensuite les événements assurés, les justificatifs et les plafonds applicables. Pour comparer une police ponctuelle et une police annuelle, vérifiez aussi la durée maximale par séjour et les activités déclarées.',
      prepare:
        'Pour demander une offre, indiquez le pays, les dates, le montant non remboursable et les personnes à assurer. Comparez vos garanties de carte de crédit avant de souscrire.',
      faq: [
        [
          'Que vérifier pour une assistance médicale à l’étranger ?',
          'Distinguez le remboursement des soins de l’organisation d’un transfert ou d’un rapatriement. Vérifiez qui vous devez joindre, quand l’accord préalable est requis et quels frais sont pris en charge pour votre destination. Avant le départ, enregistrez le numéro d’assistance et demandez qui autorise le transport. En cas d’urgence immédiate, appelez les secours locaux. Conservez rapports et factures. Vérifiez séparément les frais de soins, de recherche et de sauvetage et de retour en Suisse.',
        ],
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
        'Annullierungskosten betreffen gebuchte Leistungen vor Reisebeginn. Assistance betrifft Hilfe unterwegs. Prüfen Sie versicherte Gründe, Länder, Mitreisende und Höchstdauer pro Reise. Berechnen Sie vor dem Offertvergleich, welcher Betrag tatsächlich auf dem Spiel steht. Kostet eine fiktive Reise CHF 2’400 und erstatten die Anbieter zu diesem Zeitpunkt noch CHF 900, beträgt der mögliche Verlust aus diesen Buchungen CHF 1’500. Welche Ereignisse versichert sind und welche Nachweise und Höchstbeträge gelten, ergibt sich aus der Police. Prüfen Sie beim Vergleich von Einzelreise- und Jahrespolicen auch die Höchstdauer je Reise und die angegebenen Aktivitäten.',
      prepare:
        'Nennen Sie Reisedaten, Buchungskosten und nicht erstattbare Beträge. Legen Sie die Leistungen Ihrer Kreditkarte daneben, damit Doppelversicherungen erkennbar werden.',
      faq: [
        [
          'Worauf kommt es bei medizinischer Assistance im Ausland an?',
          'Unterscheiden Sie die Erstattung von Behandlungskosten von der Organisation eines Transports oder einer Rückführung. Prüfen Sie, wen Sie kontaktieren müssen, wann eine vorgängige Zustimmung nötig ist und welche Kosten am Reiseziel gedeckt sind. Speichern Sie vor der Abreise die Assistance-Nummer und klären Sie, wer einen Transport genehmigt. Rufen Sie bei akuter Gefahr die örtlichen Rettungsdienste. Bewahren Sie Berichte und Rechnungen auf. Prüfen Sie Behandlungskosten, Such- und Rettungskosten und die Rückkehr in die Schweiz einzeln.',
        ],
        [
          'Wann beginnt der Annullierungsschutz?',
          'Prüfen Sie Abschlussfrist nach Buchung, Versicherungsbeginn und Ausschlüsse für bereits bekannte Ereignisse.',
        ],
      ],
    },
    en: {
      compare:
        'Cancellation cover addresses eligible prepaid losses before departure. Assistance applies while travelling. Check covered reasons, territories, travelling companions and maximum trip length. Before comparing quotes, work out how much you stand to lose. If an illustrative trip costs CHF 2,400 and providers would still refund CHF 900, the amount at risk from those bookings at that point is CHF 1,500. The policy determines which events are insured, what evidence is required and which limits apply. When comparing single-trip and annual cover, also check the maximum duration per trip and the activities declared.',
      prepare:
        'List dates, non-refundable bookings and people to insure. Review any credit card benefits alongside the offer for overlaps and payment conditions.',
      faq: [
        [
          'What should I check for medical assistance abroad?',
          'Separate reimbursement for treatment from the arrangements for medical transport or repatriation. Check whom to contact, when prior approval is required and which costs are covered at your destination. Before departure, save the assistance number and check who authorises transport. Call local emergency services if immediate help is needed. Keep reports and invoices. Check medical expenses, search and rescue, and transport back to Switzerland separately.',
        ],
        [
          'When should I arrange cancellation cover?',
          'Check the purchase deadline after booking and the effective date. An event you already know about may be excluded.',
        ],
      ],
    },
    it: {
      compare:
        'L’annullamento riguarda le spese sostenute prima di una partenza impedita per un motivo assicurato. L’assistenza interviene durante il soggiorno secondo il contratto. Verifichi le persone, le destinazioni, le durate e i motivi coperti. Prima di confrontare i preventivi, calcoli l’importo effettivamente a rischio. Se un viaggio ipotetico costa CHF 2’400 e i fornitori possono ancora rimborsare CHF 900, a quel momento la perdita potenziale sulle prenotazioni è di CHF 1’500. La polizza stabilisce quali eventi sono assicurati, quali giustificativi servono e quali massimali si applicano. Per confrontare una polizza per un singolo viaggio e una annuale, verifichi anche la durata massima per soggiorno e le attività dichiarate.',
      prepare:
        'Per richiedere un’offerta indichi il Paese, le date, l’importo non rimborsabile e le persone da assicurare. Confronti le garanzie della Sua carta di credito prima di sottoscrivere.',
      faq: [
        [
          'Che cosa verificare per l’assistenza medica all’estero?',
          'Distingua il rimborso delle cure dall’organizzazione di un trasporto sanitario o di un rimpatrio. Verifichi chi contattare, quando è necessaria un’autorizzazione preventiva e quali costi sono coperti per la destinazione scelta. Prima della partenza salvi il numero dell’assistenza e chieda chi autorizza il trasporto. In caso di pericolo immediato contatti i soccorsi locali. Conservi referti e fatture. Verifichi separatamente le spese mediche, la ricerca e il salvataggio e il rientro in Svizzera.',
        ],
        [
          'Quando occorre organizzare la copertura?',
          'Verifichi i termini dopo la prenotazione e la data di decorrenza. Un evento già noto può essere escluso.',
        ],
        [
          'Una polizza annuale copre i soggiorni lunghi?',
          'Controlli la durata massima per viaggio, anche se il contratto è annuale.',
        ],
      ],
    },
  },
  pets: {
    fr: {
      compare:
        'Pour un chien ou un chat, distinguez accident et maladie. Comparez plafond annuel, franchise et part des frais vétérinaires remboursée. Exemple fictif : sur CHF 1’000 de frais admissibles, une franchise de CHF 250 laisse CHF 750. Si la police rembourse 80 % du solde après la franchise, le remboursement serait de CHF 600, sous réserve du plafond encore disponible. Demandez dans quel ordre la police applique la franchise et la participation. Cette illustration ne décrit aucune offre.',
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
        'Unterscheiden Sie bei Hund und Katze Unfall- und Krankheitskosten. Prüfen Sie Jahreslimite, Franchise und den Anteil der erstatteten Tierarztrechnung. Fiktives Beispiel: Von CHF 1’000 anrechenbaren Tierarztkosten bleiben nach einer Franchise von CHF 250 noch CHF 750. Vergütet die Police anschliessend 80 % dieses Restbetrags, wären das CHF 600, sofern die verfügbare Limite ausreicht. Fragen Sie, in welcher Reihenfolge Franchise und Kostenbeteiligung angewendet werden. Das Beispiel ist keine Offerte.',
      prepare:
        'Halten Sie Tierart, Alter und gewünschte Leistungen bereit. Klären Sie Aufnahmebedingungen und Wartefristen, bevor Sie Ihre bestehende Police kündigen.',
      faq: [
        [
          'Sind Vorerkrankungen mitversichert?',
          'Prüfen Sie die Ausschlüsse und schriftlichen Aufnahmebedingungen für Ihr Tier.',
        ],
      ],
    },
    en: {
      compare:
        'Distinguish accident cover from illness cover for dogs and cats. Check the annual limit, deductible and percentage reimbursed on veterinary bills. Illustrative example: On an eligible CHF 1,000 vet bill, a CHF 250 deductible leaves CHF 750. If the policy then reimburses 80% of that balance, it would pay CHF 600, subject to the remaining benefit limit. Check the order in which the policy applies the deductible and co-payment. This is not an insurance offer.',
      prepare:
        'Bring the animal’s species, age and the benefits you want to review. Check entry requirements and waiting periods before replacing existing insurance.',
      faq: [
        [
          'Are pre-existing conditions covered?',
          'Review exclusions and any specific reservations in the written terms for your animal.',
        ],
      ],
    },
    it: {
      compare:
        'Per un cane o un gatto distingua infortunio e malattia. Confronti massimale annuo, franchigia e quota delle spese veterinarie rimborsata. Esempio ipotetico: da una fattura veterinaria ammissibile di CHF 1’000, dopo una franchigia di CHF 250 restano CHF 750. Se la polizza rimborsa poi l’80% del residuo, il rimborso sarebbe di CHF 600, nei limiti del massimale ancora disponibile. Verifichi in quale ordine si applicano franchigia e partecipazione ai costi. L’esempio non è un’offerta.',
      prepare:
        'Indichi la specie, l’età e il tipo di cure desiderato. Chieda le condizioni di ammissione e i termini di attesa prima di interrompere una copertura esistente.',
      faq: [
        [
          'Le malattie preesistenti sono coperte?',
          'Verifichi le esclusioni e le riserve di ammissione nell’offerta scritta.',
        ],
      ],
    },
  },
}
