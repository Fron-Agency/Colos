import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Preparing insurance cancellations and claims",
  intro: md("Check the recipient, deadlines and paperwork before cancelling a policy or reporting a claim."),
  sections: sections(`
## Start with the task and its deadline
Cancelling an insurance contract ends cover on an agreed or legally permitted date. Reporting a claim puts an event before the insurer for assessment. Check the applicable rules and recipient before sending anything. Keep a record of the event or renewal date, the action you took and the insurer’s response. If a deadline is close, contact the designated insurer or authority directly. A request to COLOS is a consultation and does not take the place of any notice or claim.

| Situation | First step | Record to keep |
| Ordinary cancellation | Check the contract, notice period, effective date and recipient | Signed or submitted notice and proof of delivery |
| Replacement of cover | Check acceptance, effective date and any exclusions | Written confirmation of the new contract and old end date |
| Urgent damage | Protect people, contact local emergency services if needed and notify the appropriate insurer as soon as you can | Photos taken safely, event timeline and emergency invoices |
| Claim decision you question | Request the written reasons and check the applicable review deadlines | Decision, correspondence, policy and relevant evidence |

## Check what governs a cancellation
Identify the policy, the insurance type and why you want it to end. Check the contract term, renewal date, notice period and any statutory rules that apply to that insurance. If an insurer announces a change or a special situation arises, verify whether it gives you a separate cancellation right and how to exercise it. A date for one contract cannot be carried over to another. Confirm the correct address or electronic channel, who may sign, and whether the notice must be received by a particular day. Keep a copy of everything you send and proof that the insurer received it.

For an ordinary change of Swiss compulsory basic health insurance effective 1 January, the [Federal Office of Public Health](https://www.bag.admin.ch/en/premiums-and-costs-answers-to-frequently-asked-questions) says your current insurer must receive your notice by 30 November. Its guidance also explains how the new insurer confirms continuity and which conditions can affect a switch. Supplementary health policies follow different rules, and admission may depend on the new insurer. Our [health insurance switching guide](page:switch-health) addresses the basic insurance procedure separately.

If you still need the protection you are replacing, obtain written confirmation of the new cover and compare the dates, insured people and exclusions before ending your current cover. An offer or acknowledgement of an application might not confirm acceptance. Keep the two confirmations together and resolve any date mismatch with the insurers. If you still need to decide which policies to retain, use the [insurance review](page:insurance-review) to compare the portfolio before sending a cancellation.

## Report a claim and keep a clear record
Deal with immediate danger first. Call the appropriate emergency services where necessary and take reasonable measures to make the situation safe. Notify the insurer promptly using the channel required for that policy. Provide the time, place and facts you know, and ask which steps require advance approval. Avoid committing to non-urgent repairs or discarding damaged property before asking what the insurer needs. Do not keep damaged items where they present a safety or hygiene risk. Keep photographs, reports, quotes, itemised invoices and any instructions you receive.

For example, water from a failed connection damages a rented flat and some furniture. If safe, stop the flow and alert the property manager or landlord, then contact the relevant insurers. Photograph the affected rooms and objects, record what was done to prevent further damage and retain any emergency plumber’s invoice. Check whether the building, [household contents](page:household) or [personal liability](page:liability) contracts are relevant to each part of the loss. Which policy responds depends on the cause, damage and policy terms. Keep immediate safety work separate from foreseeable repairs and ask what to approve before work goes ahead.

## Follow the insurer’s decision and identify the next route
Ask for the claim reference and find out who is handling each item. If the insurer offers part payment or denies the claim, request its reasoning in writing, including any applicable clauses, limits and excess. Check the steps and deadlines for review. The [FINMA guidance on problems with insurers](https://www.finma.ch/en/finma-public/fragen-und-probleme/zu-einer-versicherung/) explains which ombuds services may assist and how private disputes differ from supervisory reports. Check whether the insurer is affiliated and whether time limits continue while you seek help. Seek specialist advice for a legal dispute where appropriate.

COLOS can help you organise the facts and understand the next steps within the agreed scope. The insurer determines coverage and payment under the applicable rules. The consultation alone gives COLOS no authority to act for you. During first contact, share the type of insurance, the task and the deadline. Keep medical records, policy numbers and detailed claim files out of the form and ask for the appropriate secure channel if evidence is needed.
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Ask about the next step",
    intro: [],
    title: "Ask about the next step",
    description: "Include the type of request and any approaching deadline. Leave out claim files and sensitive documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can COLOS cancel a policy for me automatically?
Submitting the form does not send notice to an insurer. Any later authority to act, and its scope, would need to be agreed separately.

### Is proof that I posted the notice sufficient?
Some deadlines depend on actual receipt. Check the required channel and keep both the notice and proof of delivery.

### When should I cancel the policy I want to replace?
Identify the required deadline and verify acceptance, commencement and conditions of the replacement in writing before ending cover you still need.

### Should I wait until I have every invoice before reporting a claim?
Check the policy and notify the insurer promptly. Ask which evidence is needed and how to send supporting documents later.

### Is compensation guaranteed after I report damage?
The insurer checks the circumstances, covered events, exclusions, limits and excess. Reporting the event starts that assessment.

### What if the deadline is imminent?
Contact the designated insurer or authority immediately through the prescribed channel. A consultation or an ombuds enquiry may leave your original deadline in force.
`),
  },
  closing: section("## Ask about the next step\nInclude the type of request and any approaching deadline. Leave out claim files and sensitive documents."),
  more: {
    h2: "Related guidance",
    links: [["Switch health insurers", 'page:switch-health']],
  },
}

export default body
