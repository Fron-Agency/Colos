import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of DE-07 « krankenkasse wechseln ». Not published until reviewed.
// Time-sensitive: 30 November 2026 deadline for a switch on 1 January 2027.
const body: LandingBody = {
  h1: 'Switching health insurance for 2027: how to do it right',
  intro: md(`
Is your health insurance getting more expensive in 2027? Or would you like to find out whether another basic insurance plan suits your budget and everyday life better?
Switching health insurers in Switzerland does not have to be complicated. What matters is that you compare the offers properly, cancel your current insurance on time and register with the new insurer.
**To switch on 1 January 2027, your cancellation must reach your current health insurer by 30 November 2026 at the latest.**
Not sure which health insurer to choose? COLOS SA can help you discuss your options.
> Have my switch reviewed
~ An enquiry to COLOS is neither a cancellation nor a new insurance contract. Please respect the legal deadline regardless of your enquiry.
`),
  sections: sections(`
## Switching health insurer: what to know first
Before you decide on another health insurer, check these four questions:
- How high is your new monthly premium for 2027?
- Do you want to keep your current deductible (franchise)?
- Is a free choice of doctor important to you?
- Do you have supplementary insurance that you want to keep?
In compulsory basic insurance, the benefits covered by law are essentially the same. Premiums and the rules of the insurance models can still differ.
So you do not automatically have to switch to the cheapest insurer.
Your insurance should also suit you when you need medical care.

## Switching health insurer in 4 steps
### 1. Compare health insurance premiums for 2027
Start with your current premium and check which offers are available where you live.
The official [Priminfo premium calculator](https://www.priminfo.admin.ch/en/praemien) shows the premiums approved by the federal government.
Make sure you select the correct postcode, age group, deductible and accident cover.
Also compare the insurance models.
A low-cost telemedicine model can make sense for you. If you prefer to go straight to your family doctor, make sure you understand the conditions first.
### 2. Choose a new health insurer and register
Once you have found a suitable basic insurance plan, you can register with the new health insurer.
In compulsory basic insurance, insurers must accept everyone subject to compulsory insurance in their area of operation, regardless of their state of health.
No health check is required for basic insurance.
Coordinate your registration and your cancellation closely.
### 3. Cancel your current basic insurance
To switch on 1 January 2027, your written cancellation must reach your current insurer by 30 November 2026 at the latest.
What counts is the date the health insurer receives it, not the postmark.
Use a delivery method with proof of delivery and keep the confirmation.
### 4. Have the switch confirmed
The new health insurer must inform you and your previous insurer of your new membership.
Then check your insurance documents and the planned start date.
The switch only takes effect once the legal requirements are met.
> I'd like to discuss my switching options

## Cancelling health insurance: a template letter
Do you want to cancel your compulsory basic insurance with effect from 31 December 2026?
You can adapt the text below and use it for your cancellation. Cancellation letters to Swiss insurers are normally written in the language of your region or of your insurer.
\`\`\`
[First name Last name]
[Street and number]
[Postcode and town]
[Insured person number]

[Name of current health insurer]
[Address of health insurer]

[Place and date]

Subject: Cancellation of compulsory basic health insurance with effect from 31 December 2026

Dear Sir or Madam,

I hereby cancel my compulsory health insurance (basic insurance under the Health Insurance Act, KVG/LAMal) with your company with effect from 31 December 2026, in accordance with the notice period.

This cancellation concerns only my basic insurance. Any supplementary insurance is to remain unchanged.

Please confirm receipt of my cancellation in writing and inform me of the next steps.

Yours faithfully,

[First name Last name]
[Signature]
\`\`\`
Before sending, check the correct address and the cancellation channels your insurer accepts.
Further templates are available on the official [Priminfo template letters](https://www.priminfo.admin.ch/en/downloads/musterbriefe) page.
! **Important:** The letter does not replace registration with a new health insurer or checking the legal requirements for switching.

## Which is better: switching or adjusting your current insurance?
Switching is not always necessary to reduce your monthly costs.
Sometimes it makes sense to stay with your current health insurer and adjust your contract.
### Change your deductible
For adults, the deductible can be chosen between CHF 300 and CHF 2,500.
A higher deductible normally lowers the premium. In return, you pay more yourself at first when you need medical treatment.
So what matters is not just the monthly premium, but also your potential financial risk.
### Change your insurance model
Besides the standard model, there are models in which a family doctor's practice, a telephone advice service or a partner pharmacy is your first point of contact.
These models can be cheaper, but come with certain rules on how you receive medical care.
### Check your accident cover
If you are insured against occupational and non-occupational accidents through your employer and meet the legal requirements, you can have accident cover excluded from your basic insurance.
This can reduce your premium.
### Check cantonal premium reductions
Depending on your income, assets and canton of residence, you may be entitled to an individual premium reduction.
Contact the responsible cantonal office for details.
Not every way of saving requires a change of insurer.

## What happens to my supplementary insurance when I switch?
Many people would like to switch their basic insurance but are afraid of losing existing benefits.
This is the key distinction:
- **Basic insurance (KVG/LAMal):** the benefits are set by law. A new health insurer may not refuse you because of your state of health.
- **Supplementary insurance (VVG/LCA):** benefits and admission conditions depend on the contract. The insurer may ask health questions, impose restrictions or refuse an application.
You may take out basic insurance with a different health insurer and keep your existing supplementary insurance.
Only cancel existing supplementary insurance once you have checked the consequences and the new cover you want has been confirmed in writing.
More information on this distinction is available on our page on [health insurance in Switzerland](page:health).

## Three mistakes that can be costly when switching
### Sending the cancellation too late
You write the letter on 30 November and only post it that day.
That may be too late.
What counts for the deadline is when the cancellation reaches the health insurer.
### Looking only at the lowest premium
A cheaper model may have different rules for doctor visits.
Read the conditions before you decide.
### Cancelling supplementary insurance too early
Switching your basic insurance does not guarantee that another company will offer you the same supplementary benefits.
Cancelling too early can leave you with an unwanted gap in cover.
**If you are unsure which solution suits you, you can contact COLOS.**
> Send a personal enquiry
`),
  form: {
    id: 'health-insurance-switch-request',
    heading: 'Ask COLOS about switching health insurer',
    intro: [
      'Would you like to switch health insurer, review your premium or find out what options you have?',
      'Tell us briefly what you need help with.',
    ],
    title: 'Have your switch reviewed',
    description: 'Leave your contact details and describe your request. COLOS may then get in touch with you.',
    topicLabel: 'Your request',
    topics: [
      'Switch health insurer for 2027',
      'Compare premiums',
      'Review deductible or model',
      'Keep or review supplementary insurance',
      'Other question',
    ],
    postcode: false,
    submit: 'Send my switching enquiry',
    disclaimer: [
      'The form sends a contact request. COLOS does not automatically cancel your current health insurance or register you with a new insurer.',
      'Please do not enter medical diagnoses or other sensitive health data in the contact form.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about switching health insurer for 2027',
    items: faq(`
### Until when can I switch health insurer for 2027?
For a regular switch of compulsory basic insurance on 1 January 2027, your cancellation must reach your current insurer by 30 November 2026 at the latest.
The date of receipt counts, not the postmark.
### What happens if I miss the deadline?
If your cancellation arrives late, a regular switch on 1 January is normally no longer possible.
Under the legal conditions, the cancellation may take effect on the next possible date.
Check your specific situation with your insurer.
### Can I cancel my health insurance online?
It depends on which cancellation channels your health insurer accepts.
Some insurers offer digital options. What matters is that you obtain verifiable proof that you cancelled on time.
### Can I switch health insurer during ongoing treatment?
Yes. Ongoing medical treatment does not in principle prevent you from switching compulsory basic insurance.
However, check whether your treating doctor is included in the new insurance model.
### Can the new health insurer refuse me?
In compulsory basic insurance, a new health insurer may not refuse a person subject to compulsory insurance in its area of operation because of age or state of health.
Different rules apply to voluntary supplementary insurance.
### Can I switch with a CHF 2,500 deductible?
Yes, a regular switch on 1 January is in principle also possible with a higher deductible.
For a regular switch on 1 July, however, special conditions apply. For adults, these include the ordinary CHF 300 deductible and the standard model with free choice of doctor.
### Can I switch health insurer in the middle of the year?
A regular switch on 1 July is only possible under certain conditions.
For this, the cancellation must normally arrive by 31 March.
Rare special cases, such as certain premium increases during the year, can trigger their own cancellation rights.
### What happens if I still have unpaid health insurance bills?
Certain outstanding premiums, cost-sharing amounts and related claims can prevent the switch.
This applies in particular to amounts for which you received a reminder before the legal deadline and which are not paid in full by the end of the year.
Settle outstanding amounts with your current health insurer in good time.
### Can I keep my supplementary insurance with my old insurer?
Yes.
Basic and supplementary insurance can be held with different companies.
Your current insurer may not cancel your supplementary insurance simply because you switch basic insurance.
### How much can I save by switching?
That depends on your current premium, where you live and the insurance you choose.
A reliable comparison uses the same deductible, comparable models and the corresponding legal benefits.
No flat-rate saving can be promised to everyone.
### Can I switch my children's health insurance separately?
Yes. Family members can in principle be insured with different health insurers.
It can therefore make sense to compare offers for adults and children separately.
### When do I have to change my deductible for 2027?
The deadlines for changing your deductible are not the same as the cancellation deadline.
According to the Federal Office of Public Health, a lower deductible must be requested by 30 November 2026. A higher deductible for 2027 can be requested in writing until 31 December 2026.
### Should I cancel first or register with the new insurer first?
Both should be done promptly.
The official recommendation is to cancel your current basic insurance on time and register with the new health insurer at the same time.
Do not wait unnecessarily for a cancellation confirmation before preparing your registration.
### Does COLOS handle my switch automatically?
No. Filling in the form is only an enquiry.
The support COLOS can offer in your individual case is clarified when the responsible person contacts you.
`),
  },
  closing: section(`
## A good decision starts with a clear comparison
Perhaps you will find a cheaper health insurer. Perhaps adjusting your deductible or insurance model is enough.
What matters is that you understand the differences before you decide.
Would you like to discuss your options with COLOS?
> Ask about switching now
~ Please respect the cancellation deadline whether or not you have received a reply to your enquiry.
`),
  more: {
    h2: 'More information',
    links: [
      ['Health insurance in Switzerland – COLOS', 'page:health'],
      ['All insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
      ['Legal notice', 'page:legal'],
    ],
  },
}

export default body
