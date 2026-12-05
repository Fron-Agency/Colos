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

## Describe the work that could give rise to a claim
List the services you actually provide, products you supply and work done on customers’ premises. Include secondary activities, overseas markets and work contracted out. Compare that list with the business description in the offer. A broad label can leave a gap over whether the work that caused a claim is within scope.

A tradesperson damages a client’s floor during installation, professional advice causes a financial loss, or a defect emerges after a product is delivered. Each scenario calls for a different coverage check. Choose a realistic example from your work for every relevant category.

## Compare limits and reporting triggers
| Issue | Question to confirm |
| Limits and deductibles | Does the limit apply per event, per policy year or both? |
| Entrusted property and completed work | Are there exclusions or lower limits for these types of damage? |
| An error in advice | Can financial loss qualify without injury or property damage? |
| Switching insurer or closing the business | Which date matters and what does any retroactive cover include? |

If a policy uses the date a claim is made, ask about earlier work, known circumstances and claims after the policy ends. Check how several claims from one incident are treated. Where a client requires insurance, confirm the territory, limit and wording of the certificate. Verify contract penalties and the cost of redoing your own work separately.

## Prepare to report a claim
Keep the contract, correspondence, photographs and a timeline. Follow the insurer’s reporting channel and deadlines. Check what urgent action you can take and when you need consent. Avoid promising payment before responsibility and cover are clarified. See [business legal protection](page:business-legal) for business disputes and legal costs. For a digital incident, also review [cyber insurance](page:cyber-insurance).
> Request business liability advice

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
