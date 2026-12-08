import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Welcome to Switzerland: insurance when relocating",
  intro: md("Plan insurance for your home, vehicle, health and accident cover as you move to Switzerland."),
  sections: sections(`
## Put your arrival, work and move-in dates on one calendar
Moving to Switzerland can create several insurance decisions at once. List when you take up residence, start work, receive the keys and plan to use a vehicle. Get written confirmation where a start date matters. For example, the date your employer insures you may be later than the day you arrive. A foreign policy can have its own residence or territorial limits, so ask its insurer when the existing protection ends. Keep the answers together rather than relying on a single moving date.

Check registration with your new commune promptly. A 14-day arrival deadline may apply, and documents and requirements depend on your situation. Confirm the procedure with the commune or migration authority, particularly if starting work or moving with family members. Keep the resulting proof of residence and your lease securely. [ch.ch – moving to Switzerland](https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/moving-to-switzerland/)

| When | What to check |
| Before or on arrival | Commune registration, residence date and when foreign policies stop |
| First days at work | Employer accident insurer, start date and whether leisure accidents are included |
| When you take the keys | Landlord requirements, inventory of belongings and liability for damage |
| Before driving | Customs declaration if importing, applicable registration and valid motor liability |
| After taking up residence | Compulsory health insurance deadline and confirmation for each family member |

## Confirm health and accident obligations separately
Most people taking up residence must arrange Swiss compulsory basic health insurance within three months. Each liable family member needs individual cover. If enrolled in time, cover starts at the beginning of the obligation and premiums are due from that date. Late enrolment can leave an uncovered period and may lead to a surcharge. Cross-border employment, posting and some other situations follow different rules. Ask the competent canton about a possible exemption instead of assuming that foreign insurance is enough. Use the [health insurance guide for newcomers](page:health-newcomers) for selecting and enrolling in basic cover. [FOPH – compulsory insurance for Swiss residents](https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland)

Employees working in Switzerland generally have compulsory cover for occupational accidents and diseases. At least eight hours a week with the same employer also qualifies for compulsory non-occupational accident cover. Ask each employer what applies and when it begins. Check the position for other family members individually. Where there is no equivalent statutory accident coverage, check the accident inclusion in your compulsory health policy. Ask the health insurer how and when a suspension is possible before removing that component. [FOPH – compulsory accident insurance](https://www.bag.admin.ch/en/accident-insurance-who-is-subject-to-compulsory-insurance)

Ask payroll whether you are affiliated to an [occupational pension scheme](page:employer-pension), which income the certificate reflects and when the affiliation starts. This matters especially if your workload changes or if you work for several employers. Keep the certificate with your accident insurance confirmation so the benefits can be checked separately.

## Prepare the lease and protect the belongings you bring
On the handover date, keep the signed condition report and photos of existing defects. Ask whether the landlord expects proof of personal liability or any particular form of rental security. A rental deposit or guarantee answers the landlord’s security requirement. Compare a blocked account and [rental deposit guarantee](page:rental-guarantee) if the landlord accepts both. [Household contents insurance](page:household) covers your own belongings against specified events, while [personal liability insurance](page:liability) concerns claims for damage to other people or their property. Check what the lease asks for, what each policy covers and what exclusions apply to rented property.

For example, a family takes the keys a week before its furniture arrives. It can record existing damage on day one and ask when its belongings are insured, including during removal and any storage. Damage to the landlord’s floor and damage to the family’s furniture should be assessed separately. Ask for start dates and covered causes in writing and keep the move inventory up to date.

## Check the vehicle before using it
For a vehicle you bring from abroad, ask customs about declaration on import and the cantonal licensing office about registration, certificates and applicable deadlines. Check whether your foreign insurance still applies for the intended use. Swiss registration requires motor third-party liability insurance. Arrange it in time and distinguish mandatory liability from optional cover for damage to your own vehicle. The [motor insurance guide](page:car) explains the comparison. [FOCBS – importing vehicles](https://www.bazg.admin.ch/en/vehicle-import-switzerland-customs-taxes)

## Prepare a focused consultation
Tell COLOS the canton, estimated arrival date, type of housing, work situation and whether a vehicle is involved. Mention what is already insured and which deadline comes first. Bring summaries or expiry dates if available. Keep identity documents, financial details and medical records out of the first enquiry. The consultation can help organise insurance decisions and compare relevant options. The commune, canton, customs office and insurers confirm their own requirements.
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Prepare my insurance for the move",
    intro: [],
    title: "Prepare my insurance for the move",
    description: "Include the canton, approximate arrival date and the insurance you want to prepare. Leave out identity documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can I arrange a residence permit through COLOS?
Contact the commune or migration authority. COLOS can discuss the insurance implications of moving dates and help you identify which documents to request.
### Does every family member need basic cover?
The obligation is assessed per person. Check individual enrolment and any confirmed exemption with the competent canton.
### Can I remove accident cover as soon as I have a job?
Confirm that occupational and non-occupational cover are both in force. Ask your health insurer about eligibility and the effective date of any suspension.
### Does contents insurance cover damage to the flat?
Review who owns the damaged property and how it happened. Tenant liability and damage to your own contents are different questions.
### Can I drive on foreign number plates after moving?
Ask customs and the cantonal licensing office about your residency, documents and permitted use. Verify valid insurance before driving.
### What should I include in my first enquiry?
Give your canton, approximate dates and the insurance decision you need help with. Keep personal documents for an appropriate channel.
`),
  },
  closing: section("## Prepare my insurance for the move\nInclude the canton, approximate arrival date and the insurance you want to prepare. Leave out identity documents."),
  more: {
    h2: "Related guidance",
    links: [["Basic health insurance for newcomers", 'page:health-newcomers']],
  },
}

export default body
