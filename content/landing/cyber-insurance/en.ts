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

## Link each coverage section to specific costs
For your own costs, ask whether the policy separates emergency assistance, investigation, reinstatement of systems and recovery of data. Check whether internal overtime, reinstallation, replacement equipment and temporary equipment hire are eligible. Restoring a system to its previous condition and improving it after an incident can be treated differently. A supplier’s invoice may include several items, each subject to different terms.
For example, a retailer needs to restore its order platform and rent a temporary working environment. It asks whether verifying the recovered data and renting the temporary service count towards the same limit. It also checks whether its own response provider is eligible or the insurer must appoint one. A restoration benefit can pay costs defined in the contract. It cannot guarantee that all data will be recovered or that the business can restart order fulfilment immediately.

## Compare the effect of an outage at a service provider
A practice relies on an external provider for billing. If the service is unavailable for 48 hours, invoices may be delayed while some appointments have to be cancelled. Distinguish work postponed from revenue actually lost, and record the expense of providing a temporary service. A fall in billings during those two days alone does not show what an insurer would pay.
For that scenario, ask each insurer whether the policy covers external providers, the location where the service is hosted and the specific cause of the interruption. Check whether a security incident is required or a non-malicious outage can also qualify. Establish which event starts the clock and how the waiting period works. Depending on the wording, the waiting period can operate as a condition for cover or as a period for which the business bears the loss. Confirm the maximum amount, the indemnity period and the treatment of a partial recovery.
Review the provider’s commitments on availability, assistance and communication. Ask whether service credits or other recoveries reduce the amount claimed and how they must be reported to the insurer. Where a dependency is indirect, such as a software provider that uses a separate hosting company, ask for written confirmation of how that dependency is treated. Two policies may describe external providers in different ways even when their headlines use similar wording.

## Distinguish liability, fraudulent payments and assistance
If a customer alleges that your company compromised personal data, ask who is insured, which claims are included and how defence costs count towards the available amount. They may reduce the policy limit or be treated differently depending on the terms. Ask whether obligations your company has accepted in customer contracts are broader than the liability otherwise covered. Confirm when prior consent is required before admitting liability or agreeing a settlement. Compare this cover with your [professional liability insurance](page:business-liability).
Money lost in a fraudulent transfer is a separate question. Ask whether the cyber policy covers the loss of money or whether a separate insuring clause is needed. Use an example in which the business authorised a payment after receiving a deceptive request. Check how an authorised transfer is treated, which approval procedures the insurer requires and what event sublimit applies. Use the bank’s official reporting channels and the contacts in the relevant insurance contracts. Recovery from the bank or insurer depends on the circumstances and applicable terms.
For extortion, ask whether specialist assistance is available and under what conditions. Establish who can make decisions with management, the insurer and qualified advisers. The existence of cover does not determine whether an expense is lawful or whether it will be reimbursed.

## Compare premiums and limits on the same facts
Request the deductible and limit for each section, along with any limit shared across different costs from the same event. If two offices suffer the same outage or several customers make claims, ask how those losses are grouped. Record per-event and annual limits and any sublimits. For earlier events or circumstances, verify the applicable coverage period, the treatment of known facts and when protection begins. Ask which policy would respond if an event is discovered around renewal.
Give each insurer the same description of your activity, geographical scope and essential services. Set out which safeguards are in use at each site and who verifies that they remain in place. A fully protected head office and a subsidiary still rolling out a measure do not present the same position. If you change hosting provider, add an entity or start a different line of business, ask what must be reported, to whom and by when.
Estimate how much the business could have to fund itself, including the deductible, the waiting period and costs above a sublimit. For a team that relies almost entirely on an outsourced service, targeted provider cover may matter more than an increase in the headline limit. Ask for a written response to the scenario likely to cause the greatest financial loss.

## Decide who is responsible before an incident
Agree who coordinates the response, contacts the insurer, assesses data-protection obligations and can authorise emergency expenditure. Keep alternative contact details available independently of the usual email system. With the IT provider, establish what information it can supply to document timing and recovery. Keep a decision log and retain confirmations, quotations and invoices by cost category, with access limited to those who need them.
If personal data security is breached, the controller must assess Article 24 of the Swiss Federal Act on Data Protection. When a breach is likely to pose a high risk to the personality or fundamental rights of the people affected, the controller must report it to the FDPIC as soon as possible. A processor must inform the controller of the breach as soon as possible. People affected must be informed where necessary for their protection or where the FDPIC requires it. Identify who makes and approves that assessment even when only partial information is available. Keep a record of the facts known at the time and who is responsible for updating the assessment as further information becomes available.
Critical infrastructure reporting is separate. Operators subject to the duty must report qualifying cyberattacks to the NCSC within 24 hours of discovery. Check whether your organisation falls within the statutory scope and whether any sector-specific or contractual duties also apply. Reporting to the insurer does not replace those steps. Set up separate responsibilities and contact details in the response plan so the insurance decision does not delay a notification required by law.
[FDPIC – Guidelines on reporting data breaches](https://www.edoeb.admin.ch/en/guidelines-data-breach)
[NCSC – Reporting obligations for critical infrastructure](https://www.ncsc.admin.ch/dam/ncsc/de/dokumente/meldepflicht/Merkblatt-BACS-Meldepflicht_en.pdf.download.pdf/Merkblatt-BACS-Meldepflicht_en.pdf#page=1)

## Prepare for a review without sharing sensitive information
For the first meeting, list the business functions that would stop if your applications were unavailable, the suppliers that matter most and the time needed to reach an acceptable level of service. Describe categories of data in general terms. Bring an overview of safeguards and the internal response procedure and note when your main policies renew. A comparison works better when you can show which functions can operate temporarily without the usual systems, which need a substitute and what that substitute would cost. Leave customer data, passwords and claims evidence out of the initial enquiry. Agree an authorised channel if a sensitive document is needed later.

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

### Does cyber insurance replace tested backups?
Keep backups whose recovery has been tested. The policy can fund specified costs, but the business still needs a viable way to restore critical functions and meet the safeguards it declared.

### Is a fraudulent transfer automatically covered?
Check the insuring clause for loss of money, the definition of a covered payment and the required approval controls. Cover for an IT disruption does not establish cover for a transfer.

### Does an outage at a hosting provider trigger cover?
Ask whether the provider and the type of outage are within scope. Compare when the waiting period starts, the eligible costs and the separate maximum payable for this situation.

### Does every breach have to be reported to the FDPIC?
The controller assesses whether the breach is likely to pose a high risk to the people affected. The processor, meanwhile, reports the breach to the controller as soon as possible.

### Is business liability insurance enough?
Compare digital exclusions and the handling of claims. Check your own recovery costs and business interruption losses separately, as different coverage clauses may need to apply.

### What if a circumstance was known before the policy began?
Check disclosure questions, known circumstances and the relevant dates. Before changing policies, clarify the treatment of an incident discovered shortly before or after renewal.
`),
  },
  closing: section("## Request cyber insurance advice\nInclude your sector, size and essential digital services. Leave out credentials, logs and secrets."),
  more: {
    h2: "Related guidance",
    links: [["Professional liability insurance", 'page:business-liability']],
  },
}

export default body
