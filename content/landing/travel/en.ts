import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Travel and cancellation insurance in Switzerland",
  intro: md("Compare the costs you could lose before departure and the help you might need while abroad. Review your itinerary, existing insurance and booking terms before choosing cover."),
  sections: sections(`
## Match the cover to the point at which a trip goes wrong
Cancellation concerns a trip you cannot start. Interruption applies once you have left. Medical expenses abroad concern treatment bills. Assistance is the service that helps coordinate a response, and repatriation concerns transport back to Switzerland when the medical and policy criteria are met. These benefits can be sold together or separately. A policy that lists one does not necessarily include the others.

| Cover | What to compare |
| Cancellation | Listed reasons before departure, eligible non-refundable costs, insured amount and excess |
| Interruption | Unused bookings or necessary rebooking after departure, time limits and proof |
| Medical expenses abroad | Eligible treatment, destination, limits, excess and coordination with existing insurance |
| Emergency assistance | When to call, what the provider can arrange and who authorises spending |
| Medical repatriation | Medical criteria, suitable transport, approval procedure and who pays |

## Calculate what you could lose if you cancel
Make a list of flights, accommodation and activities, then ask each provider what it would refund on the date you cancel. A traveller might prepay CHF 2,800 and receive CHF 900 in refunds. The CHF 1,900 left is the amount potentially eligible for a claim, before checking the reason, the policy excess and limits. Deduct any other confirmed refunds. If a provider offers a credit instead of cash, keep its conditions and ask how the insurer treats it.

Illness before departure may trigger cover when it meets the insured-event definition. Check whose illness qualifies and what evidence the insurer needs, such as a dated medical certificate. A change of mind or an event already known when you took out cover may fall outside the policy. After an eligible interruption, the insurer might consider unused bookings and necessary extra travel costs. Keep those amounts separate, since the benefits may have different conditions. If you need to document a charge or a claim, see [cancellations and claims](page:cancellation-claims).

## Check how treatment abroad would be paid for
For people covered by Swiss compulsory health insurance on a temporary trip to the EU, EFTA or the UK, a European Health Insurance Card can give access to medically necessary care under the destination’s statutory system. The type of care and likely length of the stay matter. Local terms and patient charges can apply. Before departure, check whether the destination’s public or contracted providers accept the card, whether you may need to pay up front and how to obtain a refund. A private clinic may bill you outside the statutory system, and the card does not arrange transport home. See the [FOPH guidance on treatment abroad](https://www.bag.admin.ch/en/treatment-abroad-for-policyholders-resident-in-switzerland).

Outside those destinations, compulsory insurance may contribute towards urgent treatment when a return to Switzerland is medically impossible. Swiss reference costs can limit reimbursement. A hospital’s bill can exceed that contribution, especially where treatment is costly. Ask your [health insurer](page:health) which medical and accident cover applies, what documentation is needed and whether any supplementary cover fills the gap. Compare travel policies using the same medical expense limit and find out which insurer deals with the bill first.

## In an emergency abroad, get help locally and call assistance when safe
If someone needs urgent care, call the local emergency services. Once it is safe, contact the assistance number on the policy. Give the traveller’s name, location, policy number and a callback number. If the person is already at a hospital, share the treating team’s contact details so the assistance provider can obtain medical information through the appropriate channel. Before travelling, save the numbers offline and check the [FDFA’s travel and emergency guidance](https://www.eda.admin.ch/en/consular-assistance-emergencies-abroad).

Ask the assistance provider what it can arrange and what the insurer has approved for payment. Help finding a hospital, a referral to a doctor or arranging a vehicle is separate from any promise to pay a bill. If it offers direct settlement, ask which charges are authorised and whether the hospital accepted the arrangement. Keep a record of times, names and approval references. Request itemised invoices, proof of payment, medical reports and any police or rescue records that the insurer needs. If it was impossible to call first, report what happened when you can and ask what evidence is required.

Medical repatriation depends on the circumstances, medical advice and the policy. A return to Switzerland may be considered when suitable local treatment is unavailable or a medically appropriate transfer is needed. Ask who makes the decision, who coordinates with the treating doctor and which destination and means of transport qualify. Search and rescue, an ambulance to a local hospital, transport back to Switzerland and travel for a companion can have separate limits. Check authorisation before booking non-urgent transport yourself.

### Example: an accident during a holiday
After a fall on a walking holiday, you may need help reaching the local hospital. Start with the local rescue services if evacuation or immediate care is needed. A hospital invoice, a rescue charge and a later transfer to Switzerland would be three separate requests to check with the relevant insurers. If the treating doctor says you can travel on a regular flight later, ask the assistance provider whether it can arrange the change and whether the costs are eligible. Keep the new ticket and cancellation confirmation for the unused return journey.

### Baggage and equipment
Baggage cover is separate. Check insured events, per-item limits and rules for valuables, sports equipment and belongings left unattended. If baggage is missing or arrives damaged, request a report from the carrier and check the policy’s notification deadline.

## Compare policies against the same itinerary
A single-trip policy may suit one defined trip. Annual cover can simplify repeat travel, but check the permitted length of each stay and whether all destinations, transit countries and travellers are included. Check each person’s eligibility, including children and travellers living at another address. Compare pricing for the same start and end dates, benefits, limits and excesses.

Check exclusions for pre-existing or already known events, activities such as off-piste skiing or diving, and restrictions relating to travel advice. Read the conditions for business, study or a long stay. Compare any travel benefits from your credit card with the policies you are considering. Card cover may depend on which bookings were paid with the card. Confirm the eligible people, activation date and sums insured, and ask how overlapping contracts coordinate.

For a tailored [travel insurance quote](page:travel-quote), prepare the itinerary, the cost that would remain after refunds, the people travelling and the help you want abroad. Keep those details ready so you can compare offers on the same basis.
`),
  form: {
    id: 'travel-advice',
    product: 'travel',
    heading: "Discuss your travel cover",
    intro: [],
    title: "Discuss your travel cover",
    description: "Tell us which destination, travel dates and types of cover you want to review.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This enquiry starts a consultation. It provides neither immediate cover nor an emergency response."],
  },
  faq: {
    h2: "Questions about travel cover and assistance",
    items: faq(`
### When should I arrange cancellation cover?
Check the deadline after your first booking and the date cover starts. Ask whether an event already known at that time is excluded and whether later bookings need to be added.

### Does annual cover include a long trip?
Check the maximum days per trip, territory and purpose of travel. Continuous cover over a year does not itself establish that one extended stay is eligible.

### Can I choose any clinic using my European card?
First check whether the clinic is part of the destination’s statutory system. Ask how it applies local charges and whether you need to pay before seeking reimbursement.

### Does emergency assistance include medical repatriation?
The medical and policy requirements may differ. Confirm who decides whether repatriation is needed and who can approve the transport and costs in advance.

### What if the hospital asks for an immediate deposit?
Seek urgent care first. When safe, call your assistance provider, ask whether it can give a guarantee to the hospital and retain evidence of any amount you pay.

### What proof is useful when notifying a claim?
Keep booking conditions, cancellation notices, refund statements, receipts and the relevant event report or medical certificate. Provide authorisation details and check the applicable reporting deadlines.
`),
  },
  closing: section("## Discuss your travel cover\nHave the dates, itinerary and non-refundable bookings to hand."),
  more: {
    h2: "Related travel and health guidance",
    links: [
      ["Request a travel insurance quote", 'page:travel-quote'],
      ["Compare Swiss health insurance", 'page:health'],
      ["Cancellations and claims", 'page:cancellation-claims'],
    ],
  },
}

export default body
