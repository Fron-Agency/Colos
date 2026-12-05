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

## Compare the costs a digital incident could create
If orders or invoicing stop, separate restoration costs from the income lost while operations are interrupted. List any claims by customers or suppliers separately. Each may have different cover and limits. If a provider hosts essential software, check whether an incident there is an insured event and whether the provider needs to be named.

| Cost | Question to confirm |
| Restoration | Which costs, providers and approvals apply? |
| Digital interruption | What triggers cover and what waiting periods and limits apply? |
| Claims by others | Which liabilities and defence costs qualify? |
| Payment manipulation | Is separate cover required and what exclusions apply? |

## Check policy conditions before applying
Compare the insurer’s questions with measures you have actually implemented, such as tested backups or stronger authentication. Give an accurate status for any work still in progress. Ask who needs to be notified of material changes and what happens when you outsource an essential service.

Example: an external provider outage stops orders for a day. Even without physical damage, the business may incur recovery costs and lose sales. Ask separately if the event at the provider, recovery costs and duration meet the contract terms. Compare with [interruption after physical damage](page:business-property).
> Request cyber insurance advice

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
