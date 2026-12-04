import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder: trace forgotten Swiss pension assets",
  intro: md("Identify institutions that may hold old occupational pension assets and find the official search procedure."),
  sections: sections(`
## Reconstruct your employment history
List former employers and employment dates. If you have an old pension certificate or exit statement, contact the institution named on it through its official channel. Use the vested benefits guide for transfers when you already know the institution.

## Send the search to the 2nd Pillar Central Office
If you do not know the institution, use the Central Office search form. The office reports possible matches. If there is a match, ask the fund to verify the details. A match does not establish a right to payment.

[Open the official Central Office search procedure (French)](https://sfbvg.ch/fr/missions/procedure-de-recherche)
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Ask a question about the process",
    intro: [],
    title: "Ask a question about the process",
    description: "Include your general question only. Leave out your social security number and identity documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does this page start an official search?
The Central Office handles the search. Use its form to provide any identification details it requires.
`),
  },
  closing: section("## Ask a question about the process\nInclude your general question only. Leave out your social security number and identity documents."),
  more: {
    h2: "Related guidance",
    links: [["Transfer known vested benefits", 'page:vested-benefits']],
  },
}

export default body
