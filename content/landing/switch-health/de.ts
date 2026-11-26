import type { LandingBody } from '../types'

// Source: DE-07 «krankenkasse wechseln» (supplied editorial document, de-CH).
// Approved edit: links to the French health page now point to the German equivalent.
const body: LandingBody = {
  h1: 'Krankenkasse wechseln: So gehen Sie richtig vor',
  intro: [
    {
      p: 'Ihre Krankenkasse wird teurer? Oder Sie möchten herausfinden, ob eine andere Grundversicherung besser zu Ihrem Budget und Ihrem Alltag passt?',
    },
    {
      p: 'Ein Krankenkassenwechsel in der Schweiz muss nicht kompliziert sein. Wichtig ist, dass Sie die Angebote richtig vergleichen, Ihre bisherige Versicherung fristgerecht kündigen und sich bei der neuen Kasse anmelden.',
    },
    {
      p: '**Für einen Wechsel auf den 1. Januar muss Ihre Kündigung spätestens am 30. November bei der bisherigen Krankenkasse eintreffen.**',
    },
    {
      p: 'Sie sind unsicher, welche Krankenkasse Sie wählen sollen? COLOS SA unterstützt Sie dabei, Ihre Möglichkeiten zu besprechen.',
    },
    { cta: 'Krankenkassenwechsel prüfen lassen' },
    { note: "Prüfen Sie die Fristen für den Eingang der Kündigung beim [BAG](https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen)." },
    {
      note: 'Eine Anfrage bei COLOS ist keine Kündigung und kein Versicherungsabschluss. Bitte beachten Sie die gesetzliche Frist unabhängig von Ihrer Beratungsanfrage.',
    },
  ],
  sections: [
    {
      h2: 'Krankenkasse wechseln: Das sollten Sie zuerst wissen',
      blocks: [
        {
          p: 'Bevor Sie sich für eine andere Krankenkasse entscheiden, prüfen Sie diese vier Fragen:',
        },
        {
          ul: [
            'Wie hoch ist Ihre neue monatliche Prämie?',
            'Möchten Sie Ihre bisherige Franchise behalten?',
            'Ist Ihnen die freie Arztwahl wichtig?',
            'Haben Sie eine Zusatzversicherung, die Sie behalten möchten?',
          ],
        },
        {
          p: 'Bei der obligatorischen Grundversicherung sind die gesetzlich versicherten Leistungen grundsätzlich gleich. Trotzdem können sich die Prämien und die Regeln der Versicherungsmodelle unterscheiden.',
        },
        { p: 'Sie müssen deshalb nicht automatisch zur günstigsten Kasse wechseln.' },
        {
          p: 'Eine Versicherung sollte auch dann zu Ihnen passen, wenn Sie medizinische Hilfe benötigen.',
        },
      ],
    },
    {
      h2: 'Krankenkasse wechseln in 4 Schritten',
      blocks: [
        { h3: '1. Krankenkassenprämien vergleichen' },
        {
          p: 'Beginnen Sie mit Ihrer aktuellen Prämie und prüfen Sie, welche Angebote an Ihrem Wohnort verfügbar sind.',
        },
        {
          p: 'Der offizielle [Prämienrechner Priminfo](https://www.priminfo.admin.ch/de/praemien) zeigt die vom Bund genehmigten Prämien.',
        },
        {
          p: 'Achten Sie darauf, dass Sie die richtige Postleitzahl, Altersgruppe, Franchise und Unfalldeckung auswählen.',
        },
        { p: 'Vergleichen Sie ausserdem die Versicherungsmodelle.' },
        {
          p: 'Ein günstiges Telmed-Modell kann für Sie sinnvoll sein. Wenn Sie jedoch lieber direkt Ihre Hausarztpraxis besuchen möchten, sollten Sie die Bedingungen vorher verstehen.',
        },
        { h3: '2. Neue Krankenkasse auswählen und anmelden' },
        {
          p: 'Haben Sie eine passende Grundversicherung gefunden, können Sie sich bei der neuen Krankenkasse anmelden.',
        },
        {
          p: 'In der obligatorischen Grundversicherung müssen Versicherer die versicherungspflichtigen Personen in ihrem Tätigkeitsgebiet unabhängig vom Gesundheitszustand aufnehmen.',
        },
        {
          p: 'Eine Gesundheitsprüfung ist für die Grundversicherung nicht erforderlich.',
        },
        { p: 'Die Anmeldung und die Kündigung sollten Sie zeitnah koordinieren.' },
        { h3: '3. Bisherige Grundversicherung kündigen' },
        {
          p: 'Ihre schriftliche Kündigung muss für den Wechsel per 1. Januar spätestens am 30. November bei Ihrem bisherigen Versicherer eintreffen.',
        },
        {
          p: 'Massgebend ist der Eingang bei der Krankenkasse, nicht der Poststempel.',
        },
        {
          p: 'Verwenden Sie einen Versandweg mit Zustellnachweis und bewahren Sie die Bestätigung auf.',
        },
        { h3: '4. Versicherungswechsel bestätigen lassen' },
        {
          p: 'Die neue Krankenkasse muss Sie und Ihren bisherigen Versicherer über die neue Aufnahme informieren.',
        },
        {
          p: 'Prüfen Sie anschliessend Ihre Versicherungsunterlagen und den vorgesehenen Beginn.',
        },
        {
          p: 'Der Wechsel wird erst wirksam, wenn die gesetzlichen Voraussetzungen erfüllt sind.',
        },
        { cta: 'Ich möchte meine Wechselmöglichkeiten besprechen' },
      ],
    },
    {
      h2: 'Krankenkasse kündigen: Vorlage für Ihren Brief',
      blocks: [
        {
          p: 'Sie möchten Ihre obligatorische Grundversicherung zum Jahresende kündigen?',
        },
        {
          p: 'Sie können den folgenden Text anpassen und für Ihre Kündigung verwenden.',
        },
        {
          letter: [
            '[Vorname Nachname]',
            '[Strasse und Hausnummer]',
            '[PLZ und Ort]',
            '[Versichertennummer]',
            '',
            '[Name der bisherigen Krankenkasse]',
            '[Adresse der Krankenkasse]',
            '',
            '[Ort und Datum]',
            '',
            'Betreff: Kündigung der obligatorischen Grundversicherung per 31. Dezember [Jahr]',
            '',
            'Sehr geehrte Damen und Herren',
            '',
            'Hiermit kündige ich meine obligatorische Krankenpflegeversicherung (Grundversicherung nach KVG) bei Ihrer Krankenkasse fristgerecht per 31. Dezember [Jahr].',
            '',
            'Diese Kündigung betrifft ausschliesslich meine Grundversicherung. Allfällige Zusatzversicherungen sollen unverändert bestehen bleiben.',
            '',
            'Bitte bestätigen Sie mir den Eingang meiner Kündigung schriftlich und informieren Sie mich über die weiteren Schritte.',
            '',
            'Freundliche Grüsse',
            '',
            '[Vorname Nachname]',
            '[Unterschrift]',
          ],
        },
        {
          p: 'Prüfen Sie vor dem Versand die zuständige Adresse und die akzeptierten Kündigungswege Ihres Versicherers.',
        },
        {
          p: 'Eine weitere Vorlage finden Sie auf der offiziellen Seite [Musterbriefe von Priminfo](https://www.priminfo.admin.ch/de/downloads/musterbriefe).',
        },
        {
          callout:
            '**Wichtig:** Der Brief ersetzt weder die Anmeldung bei einer neuen Krankenkasse noch die Prüfung der gesetzlichen Wechselvoraussetzungen.',
        },
      ],
    },
    {
      h2: 'Was ist besser: Krankenkasse wechseln oder die bestehende Versicherung anpassen?',
      blocks: [
        {
          p: 'Ein Wechsel ist nicht immer notwendig, um die monatliche Belastung zu reduzieren.',
        },
        {
          p: 'Manchmal kann es sinnvoll sein, bei der bestehenden Krankenkasse zu bleiben und den Vertrag anzupassen.',
        },
        { h3: 'Franchise ändern' },
        {
          p: "Bei Erwachsenen liegt die wählbare Franchise zwischen 300 und 2'500 Franken.",
        },
        {
          p: 'Mit einer höheren Franchise sinkt normalerweise die Prämie. Dafür müssen Sie bei medizinischen Behandlungen zunächst mehr selbst bezahlen.',
        },
        {
          p: 'Entscheidend ist deshalb nicht nur der monatliche Beitrag, sondern auch Ihr mögliches finanzielles Risiko.',
        },
        { h3: 'Versicherungsmodell ändern' },
        {
          p: 'Neben dem Standardmodell gibt es beispielsweise Modelle mit einer Hausarztpraxis, telefonischer Beratung oder einer Partnerapotheke als erster Anlaufstelle.',
        },
        {
          p: 'Solche Modelle können günstiger sein, enthalten aber bestimmte Vorgaben zur medizinischen Betreuung.',
        },
        { h3: 'Unfalldeckung überprüfen' },
        {
          p: 'Wenn Sie über Ihren Arbeitgeber für Berufs- und Nichtberufsunfälle versichert sind und die gesetzlichen Voraussetzungen erfüllen, können Sie die Unfalldeckung Ihrer Grundversicherung ausschliessen lassen.',
        },
        { p: 'Das kann Ihre Prämie reduzieren.' },
        { h3: 'Kantonale Prämienverbilligung prüfen' },
        {
          p: 'Je nach Einkommen, Vermögen und Wohnkanton können Sie Anspruch auf eine individuelle Prämienverbilligung haben.',
        },
        { p: 'Informieren Sie sich bei der zuständigen kantonalen Stelle.' },
        {
          p: 'Nicht jede Sparmöglichkeit erfordert einen Wechsel des Versicherers.',
        },
      ],
    },
    {
      h2: 'Was passiert mit meiner Zusatzversicherung beim Krankenkassenwechsel?',
      blocks: [
        {
          p: 'Viele Menschen möchten ihre Grundversicherung wechseln, haben aber Angst, bestehende Leistungen zu verlieren.',
        },
        { p: 'Hier ist die wichtigste Unterscheidung:' },
        {
          ul: [
            '**Grundversicherung (KVG):** Die gesetzlich vorgesehenen Leistungen sind geregelt. Eine neue Krankenkasse darf Sie nicht wegen Ihres Gesundheitszustands ablehnen.',
            '**Zusatzversicherung (VVG):** Die Leistungen und Aufnahmebedingungen hängen vom jeweiligen Vertrag ab. Der Versicherer kann Gesundheitsfragen stellen, Einschränkungen vorsehen oder einen Antrag ablehnen.',
          ],
        },
        {
          p: 'Sie dürfen Ihre Grundversicherung bei einer anderen Krankenkasse abschliessen und die bisherige Zusatzversicherung behalten.',
        },
        {
          p: 'Eine bestehende Zusatzversicherung sollten Sie erst kündigen, wenn Sie die Folgen geprüft haben und eine gewünschte neue Deckung schriftlich bestätigt wurde.',
        },
        {
          p: 'Weitere Informationen zu diesem Unterschied finden Sie auf unserer Seite zur [Krankenversicherung in der Schweiz](page:health).',
        },
      ],
    },
    {
      h2: 'Drei Fehler, die beim Krankenkassenwechsel teuer werden können',
      blocks: [
        { h3: 'Die Kündigung zu spät verschicken' },
        {
          p: 'Sie verfassen den Brief am 30. November und geben ihn erst an diesem Tag zur Post.',
        },
        { p: 'Das kann zu spät sein.' },
        { p: 'Für die Frist zählt, wann die Kündigung bei der Krankenkasse eingeht.' },
        { h3: 'Nur auf die tiefste Prämie achten' },
        { p: 'Ein günstigeres Modell kann andere Regeln für Ihre Arztbesuche enthalten.' },
        { p: 'Lesen Sie deshalb die Bedingungen, bevor Sie sich entscheiden.' },
        { h3: 'Die Zusatzversicherung voreilig kündigen' },
        {
          p: 'Ein Wechsel der Grundversicherung garantiert nicht, dass Sie bei einer anderen Gesellschaft dieselben Zusatzleistungen erhalten.',
        },
        {
          p: 'Eine vorschnelle Kündigung kann zu einer unerwünschten Versicherungslücke führen.',
        },
        {
          p: '**Wenn Sie unsicher sind, welche Lösung zu Ihnen passt, können Sie COLOS kontaktieren.**',
        },
        { cta: 'Persönliche Anfrage senden' },
      ],
    },
  ],
  form: {
    id: 'krankenkasse-wechsel-anfrage',
    heading: 'Krankenkassenwechsel bei COLOS anfragen',
    intro: [
      'Sie möchten Ihre Krankenkasse wechseln, Ihre Prämie überprüfen oder wissen, welche Möglichkeiten Sie haben?',
      'Sagen Sie uns kurz, wobei Sie Unterstützung benötigen.',
    ],
    title: 'Krankenkassenwechsel prüfen lassen',
    description:
      'Hinterlassen Sie Ihre Kontaktdaten und beschreiben Sie Ihr Anliegen. COLOS kann sich mit Ihnen in Verbindung setzen.',
    topicLabel: 'Ihr Anliegen',
    topics: [
      'Krankenkasse wechseln',
      'Prämien vergleichen',
      'Franchise oder Modell überprüfen',
      'Zusatzversicherung behalten oder prüfen',
      'Andere Frage',
    ],
    postcode: false,
    submit: 'Anfrage zum Krankenkassenwechsel senden',
    disclaimer: [
      'Das Formular übermittelt eine Kontaktanfrage. COLOS kündigt dadurch nicht automatisch Ihre bestehende Krankenkasse und meldet Sie nicht automatisch bei einem neuen Versicherer an.',
      'Bitte geben Sie im Kontaktformular keine medizinischen Diagnosen oder anderen sensiblen Gesundheitsdaten an.',
    ],
  },
  faq: {
    h2: 'Häufige Fragen zum Krankenkassenwechsel',
    items: [
      [
        'Bis wann kann ich die Krankenkasse wechseln?',
        [
          'Für den regulären Wechsel der obligatorischen Grundversicherung per 1. Januar muss Ihre Kündigung spätestens am 30. November beim bisherigen Versicherer eintreffen.',
          'Es gilt das Eingangsdatum, nicht der Poststempel.',
        ],
      ],
      [
        'Was passiert, wenn ich die Kündigungsfrist verpasse?',
        [
          'Wenn Ihre Kündigung verspätet eintrifft, ist ein regulärer Wechsel per 1. Januar normalerweise nicht mehr möglich.',
          'Die Kündigung kann unter den gesetzlichen Voraussetzungen auf den nächstmöglichen Termin wirken.',
          'Prüfen Sie Ihre konkrete Situation mit dem Versicherer.',
        ],
      ],
      [
        'Kann ich die Krankenkasse online kündigen?',
        [
          'Das hängt davon ab, welche Kündigungswege Ihre Krankenkasse akzeptiert.',
          'Einige Versicherer bieten digitale Möglichkeiten an. Wichtig ist, dass Sie einen nachvollziehbaren Nachweis der rechtzeitigen Kündigung erhalten.',
        ],
      ],
      [
        'Kann ich meine Krankenkasse trotz laufender Behandlung wechseln?',
        [
          'Ja. Eine laufende medizinische Behandlung verhindert den Wechsel der obligatorischen Grundversicherung grundsätzlich nicht.',
          'Sie sollten aber prüfen, ob Ihr behandelnder Arzt oder Ihre behandelnde Ärztin im neuen Versicherungsmodell vorgesehen ist.',
        ],
      ],
      [
        'Darf die neue Krankenkasse mich ablehnen?',
        [
          'Bei der obligatorischen Grundversicherung darf die neue Krankenkasse eine versicherungspflichtige Person in ihrem Tätigkeitsgebiet nicht aufgrund des Alters oder Gesundheitszustands ablehnen.',
          'Bei freiwilligen Zusatzversicherungen gelten andere Regeln.',
        ],
      ],
      [
        "Kann ich die Krankenkasse mit Franchise 2'500 Franken wechseln?",
        [
          'Ja, ein regulärer Wechsel auf den 1. Januar ist grundsätzlich auch mit einer höheren Franchise möglich.',
          'Für den ordentlichen Wechsel per 1. Juli gelten jedoch besondere Voraussetzungen. Dazu gehören bei Erwachsenen die ordentliche Franchise von 300 Franken und das Standardmodell mit freier Arztwahl.',
        ],
      ],
      [
        'Kann ich meine Krankenkasse mitten im Jahr wechseln?',
        [
          'Ein regulärer Wechsel per 1. Juli ist nur unter bestimmten Voraussetzungen möglich.',
          'Dafür muss die Kündigung in der Regel bis zum 31. März eintreffen.',
          'Seltene Sonderfälle, beispielsweise bestimmte unterjährige Prämienerhöhungen, können eigene Kündigungsrechte auslösen.',
        ],
      ],
      [
        'Was passiert, wenn ich noch offene Krankenkassenrechnungen habe?',
        [
          'Bestimmte ausstehende Prämien, Kostenbeteiligungen und damit verbundene Forderungen können den Wechsel verhindern.',
          'Das betrifft insbesondere Forderungen, für die Sie vor Ablauf der gesetzlichen Frist gemahnt wurden und die bis Jahresende nicht vollständig bezahlt sind.',
          'Klären Sie offene Beträge rechtzeitig mit Ihrer bisherigen Krankenkasse.',
        ],
      ],
      [
        'Kann ich meine Zusatzversicherung bei der alten Krankenkasse behalten?',
        [
          'Ja.',
          'Grundversicherung und Zusatzversicherung können bei unterschiedlichen Gesellschaften bestehen.',
          'Der bisherige Versicherer darf Ihre Zusatzversicherung nicht allein deshalb kündigen, weil Sie die Grundversicherung wechseln.',
        ],
      ],
      [
        'Wie viel kann ich mit einem Krankenkassenwechsel sparen?',
        [
          'Das hängt von Ihrer bisherigen Prämie, dem Wohnort und der gewählten Versicherung ab.',
          'Ein seriöser Vergleich berücksichtigt dieselbe Franchise, vergleichbare Modelle und die entsprechenden gesetzlichen Leistungen.',
          'Eine pauschale Ersparnis lässt sich nicht für jede Person versprechen.',
        ],
      ],
      [
        'Kann ich die Krankenkasse für meine Kinder separat wechseln?',
        [
          'Ja. Familienmitglieder können grundsätzlich bei unterschiedlichen Krankenkassen versichert sein.',
          'Es kann deshalb sinnvoll sein, die Angebote für Erwachsene und Kinder getrennt zu vergleichen.',
        ],
      ],
      [
        'Wann muss ich meine Franchise ändern?',
        [
          'Die Fristen für eine Franchiseänderung sind nicht mit der Kündigungsfrist gleichzusetzen.',
          'Eine tiefere Franchise muss bis zum 30. November schriftlich gemeldet werden. Für eine höhere Franchise empfiehlt das BAG eine Meldung bis Mitte Dezember.',
        ],
      ],
      [
        'Muss ich zuerst kündigen oder mich zuerst bei der neuen Krankenkasse anmelden?',
        [
          'Beides sollte zeitnah erfolgen.',
          'Die offizielle Empfehlung lautet, die bisherige Grundversicherung fristgerecht zu kündigen und sich gleichzeitig bei der neuen Krankenkasse anzumelden.',
          'Warten Sie nicht unnötig auf eine Kündigungsbestätigung, bevor Sie die Anmeldung vorbereiten.',
        ],
      ],
      [
        'Übernimmt COLOS meinen Krankenkassenwechsel automatisch?',
        [
          'Nein. Das Ausfüllen des Formulars ist nur eine Anfrage.',
          'Welche weiteren Unterstützungsleistungen COLOS im Einzelfall anbieten kann, wird im Kontakt mit der zuständigen Person geklärt.',
        ],
      ],
    ],
  },
  closing: {
    h2: 'Eine gute Entscheidung beginnt mit einem klaren Vergleich',
    blocks: [
      {
        p: 'Vielleicht finden Sie eine günstigere Krankenkasse. Vielleicht reicht es, Ihre Franchise oder Ihr Versicherungsmodell anzupassen.',
      },
      {
        p: 'Wichtig ist, dass Sie die Unterschiede verstehen, bevor Sie sich entscheiden.',
      },
      { p: 'Sie möchten Ihre Möglichkeiten mit COLOS besprechen?' },
      { cta: 'Jetzt Krankenkassenwechsel anfragen' },
      {
        note: 'Bitte beachten Sie die Kündigungsfrist unabhängig davon, ob Sie eine Rückmeldung auf Ihre Kontaktanfrage erhalten.',
      },
    ],
  },
  more: {
    h2: 'Weitere Informationen',
    links: [
      ['Krankenversicherung in der Schweiz – COLOS', 'page:health'],
      ['Alle Versicherungsleistungen', 'page:services'],
      ['Kontakt zu COLOS', 'page:contact'],
      ['Rechtliche Informationen', 'page:legal'],
    ],
  },
}

export default body
