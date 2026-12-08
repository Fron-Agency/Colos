import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// en-CH localization of COLOS 5-page package Article FR 2/5 « Newborn » (25 Nov 2026).
// Translation draft: requires editorial and legal review before publication.
const body: LandingBody = {
  h1: 'Health insurance for babies in Switzerland: before and after birth',
  intro: md(`
Preparing for a baby means making many decisions, and health insurance can easily slip behind medical and family arrangements.
This guide explains the enrolment deadline, the child deductible, what to compare and the steps to plan before and after the birth.
`),
  sections: sections(`
## Insure your baby from birth
In Switzerland, parents generally must enrol a newborn in compulsory basic health insurance within three months of birth. If you enrol on time, cover is backdated to birth and premiums are due from that date. Your baby needs their own policy even if you choose your own health insurer. A basic insurer operating in your area must accept the child regardless of health. Complete the basic KVG/LAMal enrolment on time while you compare optional cover.

If the three months have already passed, contact the insurer immediately and, if needed, the competent cantonal authority. Cover generally starts at enrolment when you apply late. A premium surcharge may apply if the delay is unjustified. Confirm the dates and ask how to deal with invoices received between birth and enrolment. If your baby is born overseas, your family moves, or cross-border rules apply, check the insurance obligation for your residence and circumstances.

[FOPH — Requirement to obtain insurance and when cover starts](https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland)

## Plan the steps before and after delivery
| When | What to do | What to keep |
| Before birth | Compare basic premiums and models for the expected place of residence. Ask about deadlines for any optional policy you want to consider. | Contact details, list of documents and any written acceptance. |
| Once the baby is born | Send the name, date of birth, address and documents requested by the insurer. | Evidence of sending and receipt. |
| Within three months | Check that basic enrolment is recorded with cover from the date of birth. | Policy or confirmation of cover naming the child. |
| As the child grows | Review outpatient, dental and hospital needs. | The terms and current limits of each contract. |

Suppose a baby is born on 24 December and the health insurer confirms timely enrolment in January. Basic cover starts in December and premiums are due from birth. For a birth partway through a month, the insurer calculates premiums by the day. Compare the rates for the two years separately when enrolment crosses New Year. Keep early invoices even if your child’s insurance card has not arrived. For a covered service, ask how to submit the documents once enrolment is confirmed.

## Compare basic insurance for the child’s actual profile
Use the same address, cover year, age bracket and accident setting in each quote. A baby is generally outside occupational accident insurance. Keep accident cover in basic insurance unless separate full coverage permits a confirmed suspension. The [COLOS premium calculator](page:calculator) uses premiums published on [Priminfo](https://www.priminfo.admin.ch/en/praemien). The insurer’s offer remains decisive.

The standard child deductible is CHF 0. An optional child deductible may go up to CHF 600 depending on the insurer’s options. For services concerned, the ordinary co-payment is 10% of costs above the deductible, generally capped at CHF 350 per year for a child, subject to the applicable exceptions. Consider the annual premium alongside the amount your family could pay itself if the child has several visits or courses of treatment.

Suppose two hypothetical offers for the same model differ by CHF 10 a month, with the CHF 300 deductible costing less than CHF 0. The annual premium saving is CHF 120. For CHF 500 of eligible treatment, your ordinary cost share would be CHF 50 without a deductible and CHF 320 with the higher deductible: CHF 300 plus 10% of the remaining CHF 200. The extra cost share of CHF 270 exceeds the premium saving in this example. Use the figures to see what the choice can mean for your budget. They do not represent actual rates or a binding reimbursement decision.

Check the care pathway before choosing a model. Who is the first point of contact, which paediatric practices are included and what happens in an emergency or if the child needs a specialist referral? Ask how invoices arrive and how parents can access the child’s administrative records. The model terms matter as much as how easy an app is to use. To compare several people in one household, see [family health insurance](page:health-family).

[FOPH — Optional deductibles and amounts for children](https://www.bag.admin.ch/en/health-insurance-optional-deductibles)

## Check optional prenatal applications separately
You can ask about [outpatient supplementary insurance](page:supplementary-outpatient) or [supplementary hospital insurance](page:supplementary-hospital) before birth. Both are optional. Prenatal deadlines, documents, health questions, exclusions and start dates vary by product. Ask whether you need to confirm the actual birth date or complete another step after delivery. An acknowledgement or preliminary quote does not guarantee acceptance. Wait for the written decision and verify the start date, conditions and exact benefits before relying on the policy.

Treat the mother’s and the baby’s arrangements separately. The mother’s insurer generally pays for a healthy newborn’s hospital stay with her. If the baby is ill and needs hospital treatment, the child’s own insurer is responsible under the applicable rules. Supplementary maternity cover does not replace the child’s policy. For the baby’s own hospital cover, check recognised facilities, admission conditions and the costs included.

[ch.ch — Health insurance benefits during pregnancy and after birth](https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/health-insurance-benefits/)

## Prepare a COLOS Baby enquiry
Note the expected month of birth or the actual date, the canton or postcode and the benefits you want to compare. Keep diagnoses, test results and medical records for the channel the insurer specifies. The form is for advice. The health insurer must confirm enrolment and cover. As your child grows, [COLOS Junior](page:colos-junior) helps you review changing insurance needs. For the newborn, the immediate task is confirming when their own basic insurance starts.
> Prepare my baby's health insurance with COLOS
`),
  form: {
    id: 'request-advice',
    heading: 'Is your baby due soon or just born?',
    intro: [
      'Request a conversation about basic health insurance and the next steps.',
      'Please do not include any medical information in this form.',
    ],
    title: "Prepare my baby's health insurance",
    description: 'Tell us your situation and a way to contact you. The COLOS team can then get in touch.',
    topicLabel: 'Your situation',
    topics: [
      'Baby expected',
      'Newborn (under three months)',
      "Question about the child's deductible",
    ],
    postcode: true,
    submit: 'Send my request',
    disclaimer: [
      "Submitting this form does not enrol your child: only the insurer's confirmation counts.",
    ],
  },
  faq: {
    h2: 'Frequently asked questions – baby health insurance',
    items: faq(`
### Is my baby automatically covered by my health insurance?
No. In Switzerland, every child needs their own basic insurance. Parents must arrange enrolment; the child is not automatically covered as an insured person under their policy.
### What is the deadline after the birth?
Enrolment must generally take place within three months of birth. If it is done on time, basic cover applies from birth and premiums are due from that date.
### Can I arrange insurance before the birth?
Yes, you can usually prepare the steps with insurers in advance. Ask which confirmations and details still need to be completed after the birth.
### Can an insurer refuse my baby for basic insurance?
An insurer operating in your region must accept a child who is required to be insured under the legal rules, regardless of their health. Supplementary insurance has different conditions.
### Which deductible should I choose for a newborn?
The standard deductible for children is CHF 0. Optional deductibles go up to CHF 600. Compare the premium reduction with the risk of higher costs before deciding.
### Does my child have to be with the same insurer as me?
No. Family members can choose different basic insurers. Administration and the specific conditions can factor into your decision.
### Is a model with a designated paediatrician worth considering?
That depends on the model's rules, the paediatrician's availability and your family's needs. Check that your preferred practice is eligible and how emergencies are handled.
### Should I take out supplementary insurance before the birth?
That depends on your needs and the product's conditions. Supplementary cover is optional; do not assume acceptance or that no health questions will be asked without the insurer's written confirmation.
### Can I compare baby premiums online?
Yes, as long as you use the correct address, year, age group and other settings. Priminfo shows approved basic insurance premiums.
### Does sending a request to COLOS insure my child immediately?
No. It is a request for advice. Enrolment takes effect under the applicable rules and the insurer's confirmation, not when a form is submitted.
`),
  },
  closing: section(`
## The essentials for your baby's health insurance
Your child needs their own basic insurance, arranged within three months of birth. Compare the premium, deductible and model for their profile, keep the insurer's confirmation and, if you wish, prepare your questions with COLOS.
> Ask COLOS for advice
~ Sources: FOPH – optional deductibles; Priminfo – FAQ and official premium comparison. Information checked on 25 November 2026.
`),
  more: {
    h2: 'Further reading',
    links: [
      ['Family health insurance', 'page:health-family'],
      ['Health insurance for newcomers', 'page:health-newcomers'],
      ['2027 premium calculator', 'page:calculator'],
      ['Contact us', 'page:contact'],
    ],
  },
}

export default body
