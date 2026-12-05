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

## Identify disputes in your business
A retailer may dispute a delivery, an employer may face a claim under an employment contract, and a tenant may challenge work to leased premises. For each scenario, list the contract, entities and countries involved. Check that the company entering the policy is an insured party. Subsidiaries may be treated differently.

| Item | Question for the insurer |
| Dispute area | Do commercial leases, employment and supplier contracts qualify? |
| Start of a dispute | Which event counts and is there a waiting period? |
| Costs | Which limits apply to mediation, expert reports and appeals? |
| Choice of lawyer | What must you do before appointing counsel? |

## Example: a supplier invoice is disputed
A supplier demands payment and the business claims the delivery falls short of the contract. Keep the order, delivery evidence, correspondence and procedural deadlines. Follow the insurer’s reporting instructions before incurring costs that can wait. Identify who can assist if a deadline is close. Cover for legal costs does not determine the outcome or pay the underlying debt.

For a damages claim arising from your work, also review [business liability](page:business-liability). Have a list of contract types and territories ready. Share case files and third-party information only through the agreed channel.
> Request business legal protection advice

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
