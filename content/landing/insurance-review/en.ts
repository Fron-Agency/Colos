import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Insurance policy review in Switzerland",
  intro: md("Review existing policies, renewal dates and the risks that deserve attention first."),
  sections: sections(`
## 1. Take stock of the policies you already have
A move, a new vehicle, the arrival of a child or a change in work can leave your insurance out of step with your situation. Start with the policies you remember and add benefits provided by an employer, an association or a credit card if they apply to you. For each contract, note the insurer, insured people or property, main benefits, premiums, sums insured, excesses, exclusions and renewal or cancellation dates. Mark any information that still needs confirmation.

Record what changed and when. For example, a move can change the address where your belongings are insured and the people who need liability cover. Self-employment can change what an employer provides and introduce business risks. Note which costs you could absorb from savings and which losses would be difficult to manage. Start the review with the risks that could materially affect your budget.

## 2. Distinguish an apparent overlap from a genuine gap
Two benefits with similar names may cover different people, causes or amounts. Compare the actual conditions and ask how the contracts coordinate. Check whether you can claim under both before counting both benefits in your budget.

| Finding | What to check | Possible decision |
| Apparent overlap | Same people, event, period and loss, plus how insurers coordinate | Keep both until you understand the difference |
| Missing or uncertain cover | Likely event, excluded cause or person, and potential cost | Ask for written clarification or a tailored offer |
| Excess too high for your budget | Amount you would have to pay yourself and the premium difference | Compare suitable excesses on equal terms |
| Cover that still fits | Terms and benefits you would retain, admission conditions and dates | Keep the policy if it still meets the need |

For example, a tenant might have a [household insurance package](page:household) with a liability section as well as a standalone [personal liability policy](page:liability). Both policy summaries mention damage to rented premises. Compare who is insured and whether each contract covers the same type of damage. One might exclude a particular cause or apply a different excess. Separately, the tenant has started working independently and has no confirmed protection against a prolonged loss of income. That potential gap may matter more than a modest premium overlap. Review existing benefits before considering [loss-of-earning-capacity cover](page:income-protection).

## 3. Compare written options on equal terms
Keep the existing contract as your baseline. If you ask for alternatives, compare the same people and assets, events, limits, excesses and start dates. Also check the whole-year cost, optional extras, exclusions and any acceptance conditions. A lower premium may reflect a higher excess or less cover. A policy you already have may contain terms that would be difficult to obtain again.

Ask for the available options and their consequences in writing. These may include keeping a policy, adjusting an existing one or requesting an offer. Ask the intermediary what its review includes, what it charges you, how it is remunerated and which insurers it considers. The [FINMA overview of insurance intermediation](https://www.finma.ch/en/authorisation/insurance-intermediaries/) explains the different roles and information duties. Savings depend on the available terms and your choices.

## 4. Decide what to keep, change or leave open
Make a short record of the decisions: what stays, what you want clarified and what you may change later. If replacing a policy, verify when you can give notice and obtain written confirmation of the new cover and its effective date before ending the old arrangement. For a specific notice or an existing claim, use the separate guidance on [cancellations and claims](page:cancellation-claims). An insurance review does not authorise anyone to cancel a contract, report a claim or act on your behalf. Any management mandate is handled separately.

For your first enquiry, describe the parts of your portfolio you want to review, the main change and any approaching deadline. Keep detailed policies, medical information, insurance numbers and identity documents out of the form. If documents become necessary, ask which pages are needed and how to share them securely. Tell COLOS if you want household and business policies reviewed so that the scope can be confirmed before exchanging documents.
`),
  form: {
    id: 'insurance-review-advice',
    product: 'review',
    heading: "Request an insurance review",
    intro: [],
    title: "Request an insurance review",
    description: "Include your situation and the categories you want reviewed. Leave out policy documents and identification details.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do I need every policy before I ask for a review?
You can start with what you know. Note the insurer and the type of cover, then flag missing schedules or renewal dates for follow-up.

### Does an insurance review change or cancel my policies?
Your enquiry starts a conversation. Any amendment, replacement or cancellation follows a separate procedure and requires confirmation.

### Must I sign a management mandate?
A request for a review does not grant authority to manage your policies. If you later want to delegate a specific task, confirm the scope and terms separately.

### Can I include business policies?
Mention the business activity and the types of cover in your enquiry. Ask COLOS to confirm which policies can be reviewed and keep business documents out of the first message.

### Does the review guarantee a lower premium?
No saving is guaranteed. The comparison may show that keeping your current cover makes sense, or that a different excess, limit or exclusion matters more than a premium difference.

### What should I compare before accepting an alternative?
Check the formal offer, acceptance conditions, coverage dates and any gaps or overlaps with your current policy. Confirm qualified cover in writing before you take steps to end an existing contract.
`),
  },
  closing: section("## Request an insurance review\nInclude your situation and the categories you want reviewed. Leave out policy documents and identification details."),
  more: {
    h2: "Related guidance",
    links: [["Contact COLOS", 'page:contact']],
  },
}

export default body
