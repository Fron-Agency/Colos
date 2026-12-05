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

## Check insurance requirements and who is insured
Some activities require insurance. Check with the competent authority before starting work and identify any separate requirements in the customer contract. Match the requested certificate to the company signing the contract, the services, territory, limits and dates. If another entity invoices the customer or works on site, confirm who is insured.

## Take three scenarios to the insurer
An installer damages the appliance being fitted and the customer’s floor. Ask how the policy treats the item being worked on, other property on site and the cost of redoing the installation. If you outsource part of the job, clarify cover for your own liability and the evidence of cover you need from the subcontractor.

A customer incurs expenses based on incorrect professional advice and seeks reimbursement. Confirm whether the advisory activity and financial loss without property damage or injury are covered. If you gave the advice under an earlier policy, give the dates of the work, when you became aware of the problem and when the claim was made to clarify where to report it.

A component overheats after delivery and damages other property. Separate the damage at the customer’s premises, the cost of replacing the component and any recall of other products. Ask about limits for each cost and whether multiple claims from the same defect would be grouped. Explain whether you design, import, make or distribute the product.

## Compare prices on the same assumptions
Prepare your revenue by activity, the services you sell, markets served, claims history and customer requirements. Ask what affects the premium. Compare deductibles, annual limits and sublimits against the same scenarios. Check whether defence costs erode the limit. A high headline figure can provide limited cover for entrusted property when a sublimit applies.

Before taking on a different activity, exporting or adding a company to your group, get written confirmation of the scope. For the first discussion with COLOS, summarise activities and exposures and keep confidential contracts and claim files out of the form. To protect your own equipment and cover downtime after physical damage, see [business property and interruption insurance](page:business-property).

[Swiss SME Portal — Maximum damages and deductibles](https://www.kmu.admin.ch/en/insurance-policies-maximum-damages-and-deductible)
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

### Does private liability cover my self-employed work?
Check the private policy, including for part-time work or work from home.

### Is business liability insurance mandatory?
Check the rules for your activity and any separate customer requirements.

### Does it cover an error in advice?
Check the declared services and the definition of financial loss.

### Are subcontractors covered?
Confirm who is insured and what evidence of cover you need from the subcontractor.

### Is cyber risk included?
Check exclusions and extensions for the specific digital incident.
`),
  },
  closing: section("## Request business liability advice\nInclude your sector, services, company size and customer requirements. Leave out claim files."),
  more: {
    h2: "Private liability insurance",
    links: [["Private liability insurance", 'page:liability']],
  },
}

export default body
