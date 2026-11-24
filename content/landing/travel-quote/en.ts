import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of FR-05 « devis assurance voyage ». Not published until reviewed.
const body: LandingBody = {
  h1: 'Travel insurance quote: find the right cover for your trip',
  intro: md(`
Your trip is booked. The tickets are bought. You have chosen your hotel.
But what if you have to cancel at the last minute? If you fall ill abroad? Or if something unexpected forces you to come home early?
Travel insurance can cover certain costs when the event is covered by your contract.
Planning a trip from Switzerland? **Request a travel insurance quote tailored to your destination, your stay and the cover you want.**
COLOS SA can support you in reviewing the available solutions.
> Request my travel quote
~ A contact request with no obligation to sign up. No automatic price is generated.
`),
  sections: sections(`
## What kind of trip are you planning?
### A weekend or holiday abroad
You mainly want to protect your bookings and have assistance if something unexpected happens.
### An expensive trip booked months in advance
You have committed a large budget to flights, accommodation or activities. Cancellation cost cover deserves particular attention.
### Several trips a year
You regularly go on holiday or travel for work. Annual insurance can be worthwhile, provided you check its limits.
### A family trip
You want to know whether all travellers are covered, including children, and which conditions apply.
### A stay outside Europe
You want to check medical costs, assistance and repatriation, especially in countries where healthcare can be very expensive.
Whatever your situation, start by sending us your request.
`),
  form: {
    id: 'travel-insurance-quote-request',
    heading: 'Request your travel insurance quote',
    intro: [],
    title: 'Your next trip deserves the right cover',
    description: 'Tell us what you want to insure. COLOS can contact you to clarify your needs.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Send my quote request',
    disclaimer: [
      'This form sends your request to COLOS. It does not confirm any cover and is not an immediate insurance offer.',
      'In your message, you can mention the destination, planned dates or the cover you are looking for.',
    ],
  },
  after: sections(`
## Cancellation, assistance, repatriation: which protection should you choose?
These covers do not serve the same purpose.
| Cover | What is it for? |
| Cancellation | Protects certain non-refundable costs if you cannot leave for an insured reason |
| Interruption | Can cover certain financial consequences of returning early |
| Assistance | Provides help and certain services in an emergency during the trip |
| Medical costs abroad | Can supplement your existing cover depending on the policy |
| Repatriation | Can organise and pay for a medically necessary return |
| Baggage | Can cover certain thefts, losses or damage, depending on the cover |
### Cancellation insurance
Imagine you have to give up a holiday you have already paid for because of a sudden illness.
If the reason is covered, cancellation insurance can pay the costs you would otherwise bear.
Simply changing your mind, however, is generally not an insured reason.
### Assistance during your stay
You are abroad and an unexpected event disrupts your trip.
Depending on the contract, assistance can help organise an early return or certain emergency steps.
### Baggage
Travel insurance does not automatically cover all lost or damaged luggage.
This cover may be optional and subject to limits for certain items.
**Our advice:** first check what is already insured, then choose the covers that fit your trip.
> Check the cover I need

## Single trip or annual insurance: how to choose?
Are you travelling only once this year?
Insurance for a specific trip may be enough if its conditions match your needs.
Do you travel often?
Annual insurance can make it simpler to cover several trips.
But before choosing, check three details:
### The maximum length of each trip
An annual policy may limit the number of days covered per trip.
### The geographical area
Cover valid in Europe is not necessarily suitable for a stay in the United States or Asia.
### The insured persons
A family contract does not necessarily cover everyone travelling with you.
The choice therefore depends on how you actually travel, not just on the number of trips.

## Is your health insurance enough abroad?
Not always.
In the European Union, EFTA and the United Kingdom, people insured under the Swiss system receive certain medically necessary benefits under the applicable rules.
Outside these countries, compulsory health insurance reimburses certain emergency treatment within legal limits.
In countries where healthcare is particularly expensive, this cover may be insufficient.
### What about medical repatriation?
Compulsory health insurance generally does not cover medical repatriation to Switzerland. Appropriate supplementary or travel insurance may be needed.
Before choosing a new policy, also check the benefits of your existing supplementary insurance.
To understand health cover better, see our page on [health insurance in Switzerland](page:health).

## Five questions to check before signing up for travel insurance
### 1. Are the cancellation reasons clearly stated?
Illness, accident or a serious family event can be covered under certain conditions.
But not every unexpected event gives the right to a refund.
### 2. When does cover start?
Cancellation and assistance cover can take effect on different dates.
Insurance taken out after a problem has occurred generally cannot cover that problem retroactively.
### 3. How much can be refunded?
Limits, deductibles and uninsured costs can vary.
For an expensive holiday, check that the sum insured matches the bookings concerned.
### 4. Does assistance work in the country you are visiting?
Check the territory covered, any exclusions and how to contact the assistance centre.
### 5. Do you already have some cover?
A credit card, supplementary health insurance or another contract may already include certain travel benefits.
Avoiding unnecessary double cover can be as important as taking out new cover.

## Three examples of what really matters
### Your child falls ill before departure
You have to cancel a family holiday you have already paid for.
Cancellation insurance can help if the illness is an insured reason and the contract conditions are met.
In particular, check which people and which bookings are covered.
### You are admitted to hospital during a trip to the United States
Medical costs can be very high.
Suitable supplementary cover can limit the risk of high costs not paid by your compulsory insurance.
Also check the arrangements for assistance and repatriation.
### Your suitcase doesn’t arrive at your destination
You have to buy essentials and want to know which costs can be refunded.
Your rights against the airline and the benefits of baggage insurance are two different things.
Keep your receipts and report the problem to the carrier quickly.

## How much does travel insurance cost in Switzerland?
The price depends mainly on the type of protection requested.
Cancellation insurance for a single trip doesn’t necessarily cost the same as annual insurance with assistance and additional cover.
Several details can help prepare a quote:
- Destination and length of stay
- Number of people to insure
- Cost of the bookings
- Single trip or regular travel
- Cover required
- Special activities, especially sports
Deductibles and limits should also be taken into account.
**Cheaper insurance is only worthwhile if it protects the risks that matter to you.**
You can contact COLOS to discuss the available solutions. Whether a quote can be prepared will depend on the information required and the products available.
> Request a quote for my trip

## Do you already have travel insurance?
A new policy is not always necessary.
You may already have an annual contract, cover linked to your credit card or assistance benefits in your supplementary insurance.
Before paying twice for similar protection, check the differences in cover.
There may be differences in particular regarding cancellation, repatriation, family members or sums insured.
You can also see our general [travel insurance](page:travel) page.
`),
  faq: {
    h2: 'Frequently asked questions about travel insurance quotes',
    items: faq(`
### Can I take out travel insurance after booking my tickets?
Yes, some products can be taken out after booking.
However, the conditions for when cover starts and events already known are important. It is best to check the available cover quickly.
### Which travel insurance should I choose for the United States?
Medical and hospital costs can be particularly high there.
Check medical cover abroad, assistance, repatriation and the compensation limits.
### Does travel insurance refund a cancellation without a reason?
Simply deciding not to travel is generally not covered by standard cancellation insurance.
Only the events defined in the policy can give the right to the benefits provided.
### Is annual travel insurance always cheaper?
No.
It can be worthwhile for people who travel several times, but that depends on prices, cover and the length of trips.
### Does my credit card already include travel insurance?
Some cards include cancellation insurance or other benefits.
These may depend on conditions, such as paying for part of the trip with the card.
Check your bank’s documents before taking out additional cover.
### Are repatriation costs covered by compulsory health insurance (KVG/LAMal)?
Medical repatriation to Switzerland is generally not a benefit of compulsory health insurance.
Supplementary or travel insurance can provide this cover depending on the contract conditions.
### Does travel insurance cover skiing?
Some sports can be covered and others are subject to exclusions or special conditions.
Don’t assume that every form of skiing is covered or excluded: check the contract and your planned activities.
### What happens if the airline cancels my flight?
Passenger rights and the airline’s obligations should be examined first.
Travel insurance may cover certain additional insured costs, but it does not automatically replace the carrier’s obligations.
### Does travel insurance cover pre-existing conditions?
Pre-existing conditions may be subject to exclusions or special conditions.
It is important to check the product’s rules. Do not send sensitive medical information through a simple public contact form.
### Can the whole family be insured under one contract?
Yes, some insurers offer family plans.
However, who counts as an insured person can vary between contracts, especially for adult children or people living at another address.
### Can I buy travel insurance once I am abroad?
That depends on the provider.
Some products must be taken out before departure or impose restrictions once the trip has started.
Check the conditions before relying on new insurance.
### How long before departure should I request a quote?
Ideally as soon as you know your plans and the bookings you want to protect.
The longer you wait, the greater the risk of facing an event that is already known or special conditions for taking out cover.
### Is travel insurance compulsory?
It is not generally compulsory for all trips.
However, some destinations or visa procedures may require medical cover meeting specific criteria.
Check the requirements that apply to your destination and situation.
### Will I receive a price immediately after filling in the form?
No.
The form lets you contact COLOS. Any personalised quote may require additional information.
### Can I request a quote if I am already insured?
Yes, you can contact COLOS to discuss your needs and insurance options.
Before replacing an existing contract, check its cover and cancellation conditions.
`),
  },
  closing: section(`
## Is your departure getting close?
You don’t need to know every insurance term to ask a question.
Tell us where you are going, what you want to protect and whether you are looking for cover for a single trip or for the whole year.
> Request my travel insurance quote
~ Your request will be sent to COLOS SA. No contract is concluded when you submit it.
`),
  more: {
    h2: 'More information',
    links: [
      ['Travel insurance — COLOS', 'page:travel'],
      ['Health insurance', 'page:health'],
      ['Legal protection insurance', 'page:legal-protection'],
      ['Contact us', 'page:contact'],
      ['Legal notice', 'page:legal'],
    ],
  },
}

export default body
