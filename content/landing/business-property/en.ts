import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Business property and interruption insurance",
  intro: md("Review cover for stock, equipment and losses during an interruption to operations."),
  sections: sections(`
## Value property by location
List equipment and stock for each site. Flag seasonal stock, goods belonging to others and critical machinery. Ask how property is valued and whether leased or off-site items are included.

## Estimate the time to restart
After an insured fire, replacing machinery and securing premises can take longer than the repair itself. Ask what events trigger interruption cover, what extra costs can qualify and how long benefits can continue.

[Zurich – insurance wording (French)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Request a business protection review",
    intro: [],
    title: "Request a business protection review",
    description: "Include the premises, critical stock and equipment, and a realistic time to restart.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does the policy reimburse turnover?
The policy defines the calculation. Ask how it treats saved expenses and costs incurred to keep operating.
`),
  },
  closing: section("## Request a business protection review\nInclude the premises, critical stock and equipment, and a realistic time to restart."),
  more: {
    h2: "Related guidance",
    links: [["Building insurance", 'page:building']],
  },
}

export default body
