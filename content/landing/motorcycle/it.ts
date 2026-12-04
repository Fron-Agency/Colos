import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Assicurazione moto in Svizzera: RC e casco",
  intro: md("Per uno scooter usato ogni giorno o una moto utilizzata solo d’estate, confronti le coperture per il veicolo, gli accessori e i tragitti effettivi. Il premio da solo non chiarisce che cosa accade in caso di caduta, furto o fermo."),
  sections: sections(`
## Distinguere la RC dalla protezione per la propria moto
Un veicolo a due ruote soggetto a immatricolazione necessita della responsabilità civile prescritta. Questa riguarda i danni causati a terzi. Per la Sua moto controlli la casco parziale per eventi assicurati come furto o grandine e la casco collisione per cadute o urti coperti. Confronti franchigie e criteri d’indennizzo.

## Dichiarare l’uso e verificare l’equipaggiamento
Indichi se usa la moto per recarsi al lavoro, nel tempo libero o per attività professionali. Segnali le modifiche e controlli le esclusioni per l’uso in pista. Chieda se sono coperti accessori fissi, bagagli, abbigliamento e casco e con quali massimali. Verifichi a parte la protezione per conducente e passeggero.

## Organizzare la sosta invernale e i viaggi all’estero
Se deposita le targhe, chieda conferma scritta del mantenimento della protezione contro il furto in garage e delle condizioni per tornare a circolare. All’estero controlli Paesi coperti, traino e rientro del veicolo. Prepari modello, prima immatricolazione, valore degli accessori e luogo di sosta per la richiesta.

[ch.ch – immatricolazione (in tedesco)](https://www.ch.ch/de/fahrzeuge-und-verkehr/autos-und-andere-fahrzeuge/fahrzeug-einlosen/)
`),
  form: {
    id: 'motorcycle-advice',
    heading: "Richiedere una consulenza per la moto",
    intro: [],
    title: "Richiedere una consulenza per la moto",
    description: "Indichi il modello e l’uso previsto.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Inviare la richiesta",
    disclaimer: ["La richiesta non conclude alcun contratto.", "[Informativa sulla protezione dei dati](page:privacy)"],
  },
  faq: {
    h2: "Domande frequenti",
    items: faq(`
### La RC copre i danni alla mia moto?
La RC riguarda i terzi. Verifichi separatamente furto, collisione e altri danni al Suo veicolo.

### Il casco protettivo è incluso nella polizza?
Dipende dalle condizioni. Chieda informazioni su casco, abbigliamento protettivo e accessori rimovibili.

### Posso depositare le targhe in inverno?
Verifichi la procedura cantonale e chieda all’assicuratore quali garanzie restano valide durante il fermo.
`),
  },
  closing: section("## Richiedere una consulenza per la moto\nIndichi il modello e l’uso previsto."),
  more: {
    h2: "Approfondimenti",
    links: [["Assicurazione auto", 'page:car']],
  },
}

export default body
