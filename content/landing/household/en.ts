import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of DE-04 « hausratversicherung vergleich ». Not published until reviewed.
const body: LandingBody = {
  h1: 'Compare household contents insurance: what do you really need?',
  intro: md(`
Water damage in your flat. A stolen bike. A burglary while you are on holiday.
These things happen unexpectedly. And often you only realise afterwards how much your belongings are actually worth.
Household contents insurance can protect you from the financial consequences of certain damage. But what cover do you need? How much does it cost? And are you properly protected by your current policy?
If you want to **compare household insurance in Switzerland**, COLOS SA helps you clarify the important points.
> Have my household insurance reviewed
~ Briefly describe your situation. COLOS can then contact you. The form does not create an insurance contract.
`),
  sections: sections(`
## When is it worth comparing household insurance?
Perhaps you recognise one of these situations.
### You are moving into a new home
A move is a good time to review your insurance.
Are your furnishings worth more than before? Are you moving in with someone? Or do you need your own policy for the first time?
### Your premium has gone up
You pay more every year and want to know whether the premium still matches your cover.
When comparing, look not only at the price but also at the sum insured, deductible and add-on cover.
### You have bought new, expensive items
A new e-bike, high-quality furniture or expensive electronic devices can significantly increase the value of your household contents.
Then it is worth checking your sum insured.
### You are not sure exactly what is insured
Many people have had the same policy for years without knowing all its benefits and exclusions.
There can be important differences, especially for theft away from home, glass breakage or damage you cause yourself.
> Review my existing household insurance

## What does household insurance cover in Switzerland?
Household contents are basically your movable personal belongings.
They include, for example:
- Furniture, carpets and clothes
- TVs, computers and other electronic devices
- Household appliances
- Bicycles and sports equipment
- Personal items and valuables
Typical household insurance can pay out for certain damage caused by fire, water, natural hazards and theft.
Exactly which risks are included is set out in the policy conditions.
### Example: water in the flat
A pipe bursts and damages furniture and a carpet.
Suitable household insurance can cover the insured damage to these items.
The cause of the damage, the cover and possible exclusions are decisive.
### Example: burglary while on holiday
After a burglary, your laptop and other items are missing.
Household insurance can compensate an insured burglary. Special limits may apply to cash, jewellery and other valuables.
### Example: bike stolen at the station
Your bike is stolen away from your home.
For this kind of simple theft away from home, you often need additional cover.
Not every household policy includes this protection automatically.
> Discuss my cover

## How much does household insurance cost?
The premium depends on your personal situation and the cover you choose.
These points are particularly important:
**Sum insured:** what is the total value of your insured belongings?
**Place of residence:** your address can influence the risk assessment and therefore the premium.
**Deductible:** how much of a claim do you pay yourself?
**Add-ons:** do you want to insure, for example, theft away from home, glass breakage or additional damage to belongings?
**Household:** the number of insured persons and your living situation can also play a role.
So there is no single household insurance that is cheapest for everyone.
A low annual premium sounds good. But what matters is what you actually receive when you claim.
### What should you look for when comparing?
| Criterion | Our recommendation |
| Annual premium | Compare costs for equivalent cover |
| Sum insured | Base it on the actual replacement value of your contents |
| Deductible | Consider the financial burden in the event of a claim |
| Theft away from home | Check the add-on cover and its limits |
| Glass breakage | Check which glass damage is included |
| Contract conditions | Read the exclusions and notice periods |
You don't have to assess these points on your own.
Send COLOS an enquiry if you would like to discuss your current policy or possible alternatives.
> Request household insurance

## Is your sum insured still right?
Imagine you had to buy new furniture, clothes, electronics and household appliances after a major loss.
How much would that cost?
That is exactly the question that matters for your sum insured.
### What is underinsurance?
Underinsurance occurs when your agreed sum insured is lower than the actual insurable replacement value of your household contents.
Depending on the contract, the insurer may then reduce the compensation in the event of a claim.
This can also happen with a claim that does not affect all your belongings.
### What should you do?
Check the value of your belongings regularly, especially after a move or major purchases.
Valuable individual items such as jewellery, watches or collections may be subject to special conditions and compensation limits.
If you are unsure whether your sum insured is still sufficient, you can mention it in your enquiry.

## Household insurance and personal liability: do I need both?
These policies are often offered together. But they serve different purposes.
### Household insurance – for your own belongings
It protects your household contents against the events insured in the contract.
Example: your furniture is damaged by insured water damage.
### Personal liability – for damage to others
It can protect you from financial claims if you cause insured damage to other people.
Example: you accidentally damage an item belonging to someone else.
Certain damage to rented property can also be covered by personal liability insurance, depending on the contract.
### Insure together or separately?
Both can be taken out as a combined household policy or separately.
A single contract can be practical. Separate contracts may offer more choice between providers.
Which solution makes more sense depends on the benefits and costs.
You will find more information on our [personal liability insurance](page:liability) page.

## What should you check before switching?
Do you want to switch household insurance?
First look at your existing contract.
**Notice period:** when can you cancel the policy in the ordinary way?
**Contract term:** does the contract renew automatically?
**New cover:** are your most important risks still insured?
**Start of cover:** will switching leave a gap in your cover?
Sometimes your existing insurance can be adjusted without changing provider.
So don't cancel too hastily.
> Switch household insurance – review my options

## Inventory the contents and check your canton
Work room by room through furniture, clothing, bedding, kitchen equipment and electronics. Include the cellar and any storage unit if your policy recognises those addresses. Ask how it treats equipment used for work at home. Record the replacement cost on the basis specified by your policy. Keep photographs and receipts securely. Your first enquiry needs an overall estimate, not an itemised list of valuables.
Suppose your contents have an insurable value of CHF 80,000, but your insured sum is CHF 60,000. With proportional reduction, CHF 12,000 of eligible damage could produce CHF 9,000 before deductibles and policy limits. Ask whether the policy waives that reduction in any circumstances. A suitable total does not remove category limits for valuables or bicycles.
Check any compulsory fire and natural hazard cover for the exact address. [ECA Vaud](https://www.eca-vaud.ch/assurances/assurance-mobilier-menage/) and [NSV Nidwalden](https://www.sichere-sache.ch/de/versichern/hausrat) explain their rules in French and German. For damage to fixed parts of the property, check [building insurance](page:building). A [rental deposit guarantee](page:rental-guarantee) serves separately as security for the landlord. When moving, ask which locations and dates the policy covers and whether transit is insured.
`),
  form: {
    id: 'household-insurance-request',
    heading: 'Request household insurance – simple and personal',
    intro: [
      'Would you like to review your household insurance or take out a new policy?',
      'You don’t need to fill in long forms with every detail of your household.',
      'Start with a short enquiry.',
    ],
    title: 'Request household insurance',
    description: 'Tell us what you need help with. A COLOS adviser may get in touch with you.',
    topicLabel: 'Your request',
    topics: [
      'New household insurance',
      'Compare my current insurance',
      'Switch insurer',
      'Household and personal liability',
      'Other question',
    ],
    postcode: true,
    submit: 'Send my household insurance enquiry',
    disclaimer: ['Your enquiry is sent to COLOS. Submitting it does not automatically create a binding quote.'],
  },
  faq: {
    h2: 'Frequently asked questions about household insurance',
    items: faq(`
### Which is the best household insurance in Switzerland?
That depends on your needs.
Good insurance should cover the risks relevant to you, have a suitable sum insured and a deductible you can afford.
So compare price and benefits together.
### Is household insurance compulsory in Switzerland?
In most cantons it is voluntary.
Vaud, Nidwalden, Fribourg and Jura have canton-specific insurance requirements for movable property.
Vaud and Nidwalden require fire and natural hazard cover from the cantonal insurer. In Fribourg and Jura, check precisely what the local requirement covers and how to meet it.
Additional cover is to be distinguished from this requirement.
### What is the difference between household and building insurance?
Household insurance covers your movable belongings, such as furniture and clothes.
Building insurance covers the building itself, for example walls and roof.
### Is my mobile phone covered by household insurance?
For certain insured events, your phone can count as part of your household contents.
However, a drop you cause yourself or the loss of the device is not automatically insured. Special add-on cover may be needed.
### Is my e-bike insured against theft?
That depends on the bike, where it is kept and the contract conditions.
For simple theft away from home, add-on cover is often required. Special insurance rules also apply to certain e-bike categories.
### Is household insurance useful in a flat share?
Yes, a review can be worthwhile.
What matters is which people and belongings are co-insured under a policy. A joint contract does not automatically cover every flatmate and all belongings.
### What happens in the event of water damage?
That depends on the cause of the water damage and your insurance cover.
For an insured event, household insurance can cover damage to your personal belongings.
Damage to the building must be considered separately.
### How high should my household sum insured be?
It should generally be based on the replacement value of the insured items.
Think not only of expensive furniture and electronics, but also of clothes, household appliances and smaller items. Together, their value can be considerable.
### Can I switch household insurance at any time?
Not necessarily.
Contract terms and notice periods apply. Under certain conditions, an extraordinary right of cancellation may also exist.
Check the conditions before ending an existing contract.
### What does an enquiry to COLOS cost?
Submitting this form is a contact request and not yet an insurance contract.
Whether further services incur costs, or how insurance brokerage is remunerated, should be clarified before you give any mandate.
### Will I receive an insurance quote immediately?
No. The form is for initial contact.
COLOS can discuss with you which details are needed for a personal review or a specific quote.
`),
  },
  closing: section(`
## Would you like to review your household insurance?
Perhaps you want a lower premium. Perhaps you have bought new furniture or are moving.
Or you simply want to know whether your current insurance still fits your life.
You don't have to answer these questions alone.
> Have my household insurance reviewed now
~ A short enquiry is enough to get in touch with COLOS SA.
`),
  more: {
    h2: 'More information',
    links: [
      ['Personal liability insurance', 'page:liability'],
      ['All insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
    ],
  },
}

export default body
