import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Business legal expenses insurance in Switzerland",
  intro: md("Compare covered disputes and the conditions for payment of legal costs."),
  sections: sections(`
## Identify likely disputes
Review supplier and customer contracts, commercial leases and employment relationships. Check which areas and countries a policy covers and what it excludes. Consider damages claims separately under liability cover.

## Check before incurring fees
Before appointing a lawyer, check notification, prior authorisation, choice of counsel and limits. Compare mediation, expert evidence and proceedings. Ask which event the policy treats as the start of a dispute.

[AXA-ARAG – insurance wording (French)](https://www.axa.ch/fr/clients-entreprises/offres/responsabilite/protection-juridique-entreprise.html)
`),
  form: {
    id: 'business-legal-advice',
    product: 'businessLegal',
    heading: "Request business legal protection advice",
    intro: [],
    title: "Request business legal protection advice",
    description: "Include your sector and areas of law. Leave out case documents and third-party data.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can an ongoing dispute qualify?
The date of the event that gave rise to the case and any waiting period matter. Get confirmation before incurring costs.
`),
  },
  closing: section("## Request business legal protection advice\nInclude your sector and areas of law. Leave out case documents and third-party data."),
  more: {
    h2: "Related guidance",
    links: [["Private legal protection", 'page:legal-protection']],
  },
}

export default body
