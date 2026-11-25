import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// en-CH localization of COLOS 5-page package Article FR 3/5 « Franchise » (25 Nov 2026).
// The worked example uses fictitious premiums (labelled as such). Translation draft: requires review.
const body: LandingBody = {
  h1: 'Swiss health insurance deductible: CHF 300 versus CHF 2,500',
  intro: md(`
You look at your new health insurance premium and notice a big difference between a CHF 300 deductible and a CHF 2,500 deductible. The second option usually comes with a lower monthly premium.
That apparent saving is not enough to decide. This guide shows how to compare your total annual cost, with a worked example and the official rules.
`),
  sections: sections(`
## The highest deductible is not automatically the best choice
To decide well, you also need to consider cost sharing, the care model and your ability to pay unexpected bills. A high deductible can be the right choice in some situations and an expensive one in others.
In Switzerland, the deductible – called the "franchise" – is the annual amount of covered healthcare costs you pay yourself first under compulsory health insurance (KVG/LAMal). For adults, the standard deductible is **CHF 300**. Optional deductibles are CHF 500, CHF 1,000, CHF 1,500, CHF 2,000 and **CHF 2,500**. Insurers do not have to offer every option.
Different rules apply to children: the standard deductible is CHF 0 and optional deductibles go up to CHF 600. These amounts and their conditions are explained by the FOPH on its page about [optional deductibles](https://www.bag.admin.ch/en/health-insurance-optional-deductibles).
This guide helps you understand the difference between your premium and your possible out-of-pocket costs. It does not replace the [premium calculator](page:calculator), which looks up offers for your place of residence and profile. The goal here is different: making an informed decision about your deductible level, even if you prefer to stay with your current insurer.

## How do the deductible, co-payment and premium work together?
There are three separate elements. The **premium** is what you pay your insurer regularly for cover, even if you never see a doctor during the year. The **deductible** is your first annual contribution to covered treatment costs. Then you generally pay a **co-payment** on covered costs once the deductible has been used up. For adults, the co-payment is normally 10%, capped at CHF 700 per calendar year, subject to the applicable exceptions.
These elements are linked but should not be confused. The premium is due whether or not you see a doctor. The deductible and co-payment are your share of the cost of covered care, subject to special rules for certain benefits. A daily contribution towards hospital stays is another separate item that can affect the total cost depending on your situation. The official explanations are in the [Priminfo FAQ](https://www.priminfo.admin.ch/en/faq).
A sound comparison therefore does not consist of subtracting two monthly premiums and announcing a "guaranteed saving". Look at the total annual cost in several health scenarios, using the same year, the same insurer or genuinely comparable offers, and the same region. If the care model changes as well as the deductible, assess the first-contact rules and networks separately.

## Worked example: two deductibles, the same treatment
Imagine two fictitious policies for an adult. In the first scenario, the annual premium is CHF 6,000 with a CHF 300 deductible. In the second, it is CHF 4,800 with a CHF 2,500 deductible.
! Both premiums are invented to illustrate the calculation: they are not offers from COLOS or any insurer, and they are not approved premiums for your place of residence.
Now assume CHF 4,000 of fully covered treatment costs during the same year, subject to the ordinary deductible and co-payment rules.
| Fictitious example (adult, CHF 4,000 of covered costs) | CHF 300 deductible | CHF 2,500 deductible |
| Fictitious annual premium | CHF 6,000 | CHF 4,800 |
| Deductible paid | CHF 300 | CHF 2,500 |
| Co-payment (10% of the rest) | CHF 370 | CHF 150 |
| Your share of costs | CHF 670 | CHF 2,650 |
| Total annual cost | CHF 6,670 | CHF 7,450 |
With the CHF 300 deductible, you first pay CHF 300, then 10% of the remaining CHF 3,700, which is CHF 370; your share is therefore CHF 670, excluding any special costs. With the CHF 2,500 deductible, you pay CHF 2,500, then 10% of the remaining CHF 1,500, which is CHF 150; your share is CHF 2,650.
In this particular example, the CHF 300 deductible leads to the lower total cost despite its higher premium. If there were no covered treatment costs at all, the option with the lower premium would be cheaper instead. The result depends on the actual premium difference, how much care you use, the contract settings and any costs that are not covered.
This example is not a certified calculator: it shows why a monthly price on its own can give a false impression. For a real situation, use the official premiums for the relevant year and region, and the exact cost-sharing rules. Priminfo also offers an [official deductible calculator](https://www.priminfo.admin.ch/en/sparen/franchisenrechner).

## When is a CHF 300 deductible worth considering?
A low deductible may make sense if you expect regular covered medical costs, frequent doctor's visits or recurring treatment. It can also simplify budgeting for someone who prefers predictable costs and has limited reserves to absorb a large, unexpected bill. That does not mean CHF 300 is automatically the best option in these cases: only a comparison of premiums and possible costs can tell.
Planning your costs should not turn into collecting medical data. You can estimate your annual healthcare spending roughly without writing a diagnosis into a contact form. For a first conversation with COLOS, your postcode, the coverage year, your current deductible and a general description of what you need are enough.
One more point: if you change only your deductible and not your insurer, the process is different from cancelling your policy. Switching insurer involves its own cancellation deadlines and contract steps, which COLOS can explain if that is what you are considering.

## When can a CHF 2,500 deductible be attractive?
A high deductible may suit someone who wants to lower their regular premium and could easily pay a much higher annual share of costs if treatment became necessary. A premium saving does not guarantee a lower total cost. The size of your financial cushion is therefore a key criterion. It is better to plan explicitly for possible costs than to assume you will never need care.
A choice based only on last year's spending is fragile: health and needs can change. An accident or unexpected illness changes the costs. The deductible does not change the statutory benefits of basic insurance, but it does change the share of costs you pay first. Choose based on reasonable scenarios, not on a promised return.
The premium discount for an optional deductible is capped by regulation, so it does not tell you your actual saving in advance. The calculation has to use the exact premium of the insurer and model concerned. Be wary of tables promising savings of "up to CHF X" without a verifiable profile, year and method.

## Deductible and care model: two separate decisions
An insurer may offer the same deductible under several models, for example with free choice of provider or with a designated first point of contact. A lower premium may come from the model, the deductible, or both. To understand a cost difference, compare one variable at a time.
If you want to keep a particular practice, check the model's conditions before choosing a lower premium. Family doctor, telemedicine, health centre and other models may have specific rules. The point is not to rank one model as universally best, but to know whether its rules fit the way you use healthcare.
This guide focuses on the deductible. The differences between models are explained in our guide to [Swiss health insurance models](page:health-models), the general principles on our [Swiss health insurance](page:health) page, and the premiums for your region in the [calculator](page:calculator).

## Can I change my deductible every year?
The rules depend on the direction of the change. To move to a **lower** deductible (or the standard deductible) from 1 January, you must notify your insurer **in writing by the last working day of November**; this change is possible regardless of your health. A **higher** deductible can be chosen from the start of a calendar year; it is recommended to notify your insurer in writing **by mid-December at the latest**. Source: [Priminfo FAQ](https://www.priminfo.admin.ch/en/faq).
A higher deductible can only take effect at the start of a calendar year, even if you change insurer during the year. The deadlines for changing your deductible are not the same as for switching insurer, so check them each year in your insurer's documents.
If you plan to change your deductible, ask for written confirmation of the amount and the effective date. If your situation changes, check whether your care model and accident cover should also be adjusted. A change requested by email or form is not complete until the conditions are met and you have confirmation.

## Lowering your premium without miscalculating
The deductible is just one lever for your premium. It can also make sense to review your care model, accident cover where the legal conditions allow, and the official premiums in your region. Assess each change on its own. Comparing two figures in a promotional chart is not enough.
Start with the data for the correct year on [Priminfo](https://www.priminfo.admin.ch/en/praemien). The examples on this page are fictitious and labelled as such; no amount shown here is an offer. No specific saving can be promised without a verifiable comparison for the person concerned.
If you are thinking of switching insurer to get a different premium, that is a separate decision with its own deadlines. If you simply want to understand how the deductible affects your budget, stay on this page and prepare the information for a conversation.

## Four questions to answer before asking for advice
First: which canton and postcode do you live in? Second: which deductible and which model do you have today? Third: what is the annual premium for your policy and the year in question? Fourth: would you rather have a lower monthly premium with more risk of variable costs, or a more stable budget?
You can estimate your covered healthcare costs roughly without sharing health details. The aim is to compare realistic scenarios and then check the specific contract conditions. A conversation with COLOS can clarify the differences, but it guarantees neither a saving nor acceptance by a new insurer.
> Ask for advice on my deductible
`),
  form: {
    id: 'request-advice',
    heading: 'Unsure between CHF 300 and CHF 2,500?',
    intro: [
      'Ask for advice on your deductible or start with the premium calculator.',
      'The calculator uses the premiums published on Priminfo; amounts are indicative.',
    ],
    title: 'Ask for advice on my deductible',
    description: 'Choose your question and leave a way to contact you. No medical details are needed.',
    topicLabel: 'Your question',
    topics: [
      'Choosing my deductible for next year',
      'Comparing CHF 300 and CHF 2,500',
      'Deductible and care model',
    ],
    postcode: true,
    submit: 'Send my request',
    disclaimer: [
      "Submitting this form does not change your deductible: only the insurer's confirmation counts.",
    ],
  },
  faq: {
    h2: 'Frequently asked questions – Swiss health insurance deductible',
    items: faq(`
### What is the standard deductible for adults in Switzerland?
CHF 300 per calendar year in basic insurance. Optional deductibles of CHF 500, 1,000, 1,500, 2,000 and 2,500 are available, depending on the insurer's offer.
### Does a CHF 2,500 deductible always lower the total cost?
No. It can lower the premium, but it increases the costs you pay before your insurer contributes. The result depends on your care and the premium difference.
### What is the co-payment?
Generally 10% of certain covered treatment costs above the deductible, within legal limits. For adults, the standard annual cap is CHF 700.
### Do I pay the deductible if I never see a doctor?
No. The premium is always due, but the deductible is your share of covered treatment costs; if there are no such costs, there is no deductible to pay for them.
### Can I change my deductible without changing insurer?
Yes. For a lower deductible from 1 January, notify your insurer in writing by the last working day of November. A higher deductible can be chosen from the start of the year; notify your insurer in writing by mid-December at the latest. Keep the written confirmation.
### Do children also choose between CHF 300 and CHF 2,500?
No. Children have different amounts: CHF 0 as standard and optional deductibles up to CHF 600. Our page on baby health insurance explains what applies to newborns.
### Does a higher deductible change the statutory benefits?
No, basic insurance benefits remain defined by law. The deductible changes your initial share of costs, while the care model can change your treatment pathway.
### How do I know whether the figures shown are up to date?
Check the year, address, age group, accident cover, deductible, model and official source. Consult Priminfo.
### Can I choose CHF 2,500 if I am under regular medical care?
The deductible level is not restricted because of ongoing treatment in basic insurance, but whether it makes financial sense depends on your expected costs and your ability to pay them.
### Does COLOS automatically recommend the cheapest deductible?
No. A request for advice lets you examine several settings and scenarios, without any guaranteed saving or automatic sign-up.
`),
  },
  closing: section(`
## Compare the total cost, not just the premium
Choose a deductible with your annual premium, your share of costs and your financial cushion in mind. Use the official premiums for your region and, if you wish, discuss your scenarios with COLOS.
> Ask COLOS for advice
~ Sources: FOPH – optional deductibles; Priminfo – FAQ and deductible calculator. Information checked on 25 November 2026.
`),
  more: {
    h2: 'Further reading',
    links: [
      ['2027 premium calculator', 'page:calculator'],
      ['Swiss health insurance models', 'page:health-models'],
      ['Swiss basic health insurance', 'page:health'],
      ['Contact us', 'page:contact'],
    ],
  },
}

export default body
