import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Business and professional liability insurance",
  intro: md("Review insured activities, harm to third parties and financial losses arising from professional errors."),
  sections: sections(`
## Separate operational incidents from professional errors
Consider injury or property damage to a third party, such as during installation at a client site. Separately identify financial loss caused by advice that does not injure people or damage property. Policies can treat these risks differently. Ask for your core and secondary activities to be listed in writing.

## Compare reporting and coverage terms
Ask when a claim must be reported, how prior work is treated and what territories apply. If you use subcontractors, check how the policy treats them and what clients require. Compare deductibles, sublimits and exclusions using the same scenarios.

[AXA – business and professional liability (French)](https://www.axa.ch/fr/blog/entreprises/sicherheit-und-recht/difference-responsabilite-civile-entreprise-responsabilite-civile-professionnelle.html)
`),
  form: {
    id: 'business-liability-advice',
    product: 'businessLiability',
    heading: "Request business liability advice",
    intro: [],
    title: "Request business liability advice",
    description: "Include your sector, services, company size and customer requirements. Leave out claim files.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do policies always include legal expenses?
Check defence costs for insured claims. For a contractual dispute without an insured damages claim, review legal expenses insurance separately.
`),
  },
  closing: section("## Request business liability advice\nInclude your sector, services, company size and customer requirements. Leave out claim files."),
  more: {
    h2: "Private liability insurance",
    links: [["Private liability insurance", 'page:liability']],
  },
}

export default body
