import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Cyber insurance for Swiss businesses",
  intro: md("Review cover, limits and assistance channels after a digital incident."),
  sections: sections(`
## Identify critical digital dependencies
List the services you need to sell, deliver or invoice. Separate your own lost income, recovery costs and claims from others. Ask how the policy treats incidents at an external IT provider.

## Prepare contacts before an incident
Check the insurer’s contact, deadlines, prior authorisation and permitted providers. Review deductibles, sublimits and security requirements. Keep the contacts somewhere accessible to your team.

[Zurich – insurance wording (French)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/cyberassurance)
`),
  form: {
    id: 'cyber-insurance-advice',
    product: 'cyber',
    heading: "Request cyber insurance advice",
    intro: [],
    title: "Request cyber insurance advice",
    description: "Include your sector, size and essential digital services. Leave out credentials, logs and secrets.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can I report an incident here?
This form is for insurance advice. For an incident, use the emergency contacts in your policy and your internal reporting procedure.
`),
  },
  closing: section("## Request cyber insurance advice\nInclude your sector, size and essential digital services. Leave out credentials, logs and secrets."),
  more: {
    h2: "Related guidance",
    links: [["Professional liability insurance", 'page:business-liability']],
  },
}

export default body
