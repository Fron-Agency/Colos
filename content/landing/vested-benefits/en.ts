import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Vested pension benefits in Switzerland",
  intro: md("Prepare to transfer or preserve known occupational pension assets when changing jobs or taking a career break."),
  sections: sections(`
## Follow the money when you leave a Swiss pension fund
A vested benefit is the amount an occupational pension institution calculates when an insured person leaves before a pension event such as retirement, death or disability. It is also called an exit benefit. The calculation and the split between statutory BVG assets and any extra-mandatory portion come from the former fund. The balance remains earmarked for pension provision. Changing employers usually means transferring it within that system. When coverage stops without a new pension fund, a vested benefits arrangement can hold it in the meantime.

Start with the [FSIO guide to changing jobs](https://www.bsv.admin.ch/dam/en/sd-web/cwZHEQJEqC2o/bsv-merkblatt-stellenwechsel-en.pdf). On the exit statement, look for the date of departure, the amount available for transfer and the statutory component. Older notices can also record a housing advance, a repayment or a transfer after divorce. Ask the former fund to explain an unfamiliar entry before you compare its statement with a later balance. Keep the final settlement and transfer confirmations together even if you receive them from different institutions.

## Transfer to the new fund when you join one
Request the official payment instructions from the new pension fund and pass them to the former fund or any vested benefits institution holding your assets. Ask the receiving fund for the correct reference and which evidence it requires. Keep a copy of your instruction, record the processing date and check the new certificate or transfer acknowledgment. Compare the amount received with the outgoing confirmation. If dates, interest or amounts differ, ask both institutions to reconcile the same transaction before treating the difference as a missing balance. The money moves between pension institutions rather than through your everyday bank account.

A gap between jobs may require two steps. If the new membership has not started, tell the former fund and check where the assets will remain in the meantime. Once the new membership begins, ask the holding institution to make the transfer. Do not assume the new employer knows about balances from earlier career breaks. A voluntary buy-in is a different transaction from bringing forward the money you have already earned. Review the incoming transfer before discussing additional contributions with the new fund. Our guide to [occupational pension provision](page:employer-pension) covers the ongoing scheme, including contributions and benefits while employees are affiliated.

## Compare arrangements for an interruption in affiliation
When you do not join another fund immediately, contact the former fund to arrange an eligible vested benefits account or policy with a suitable institution. If you give it no destination, the former fund must send the exit benefit to the Substitute Occupational Benefit Institution no earlier than six months and no later than two years after departure. That default route protects continuity, but choosing a destination yourself makes it easier to match the arrangement to your expected next step and know whom to contact.

When leaving the last pension fund, you can direct the exit benefit to a maximum of two vested benefits institutions under the applicable rules. Ask the former fund to confirm the instructions before the first transfer. A later transfer of one existing balance between vested benefits institutions does not split it. [FSIO – transfer of exit benefits (French)](https://sozialversicherungen.admin.ch/fr/d/6358/download#page=83)

| Arrangement | Situation it addresses | What to compare or confirm |
| Cash-based vested benefits account | Capital to preserve during an interruption without market exposure from securities | Current interest terms, administrative charges and time to transfer |
| Securities-based vested benefits solution | A potentially longer interval in which investment fluctuations are acceptable | Allocation, custody and fund costs, sale process and risk of loss |
| Vested benefits insurance policy | An insurance arrangement for preserving vested assets under its own terms | Contract value, any insured components, costs and conditions on transfer |
| New employer’s pension fund | Affiliation has begun again and vested benefits must be transferred in | Official payment instructions, credited amount and updated certificate |

An arrangement that invests in securities can lose value. Compare the asset mix, the total cost over your likely holding period and the value you could transfer if a job started earlier than expected. Read the provider’s rules on liquidation, pricing and any transfer fees. A plain account avoids fluctuations from selling securities, but check how its interest rate changes. For a policy, ask the institution to identify each guaranteed amount and its conditions separately from projections. Compare the expected transfer value on the same date for each option rather than choosing on the basis of an advertised rate.

## Identify whether a payout may be available
Cash payouts before ordinary retirement are limited to circumstances allowed by law. These include certain permanent departures from Switzerland, starting self-employment and ceasing to be subject to compulsory occupational pension coverage, or having an exit benefit smaller than your own annual contribution. Ask the institution which proof it needs for your situation. Starting freelance work alongside an employment contract does not by itself establish that compulsory coverage has ended. If you are married or in a registered partnership, ask about the required written consent for a cash payment before gathering and certifying documents.

Financing a main home is a distinct occupational pension route. The institution checks eligible use and applicable restrictions. Do not budget a payment for a holiday home, a general home expense or an investment property on the assumption that the main-home rules apply. Before relying on pension capital for a purchase deadline, ask how the advance or pledge would affect the amount you keep for retirement and what happens if you later sell.

### Example: moving to an EU country, Iceland or Norway
Suppose an exit statement shows CHF 90,000, made up of CHF 55,000 in statutory BVG assets and CHF 35,000 above that amount. If you permanently move to an EU country, Iceland or Norway where you are compulsorily insured for old age, disability and survivors’ benefits, the statutory CHF 55,000 generally cannot be paid out on that departure basis. You may be able to request the CHF 35,000 extra-mandatory portion if the institution confirms that the applicable conditions are met. The remaining money stays in Swiss pension provision. The example illustrates the distinction and promises no amount. Confirm the country-specific rules, compulsory insurance status and the documentation before treating any amount as available. A permanent move to Liechtenstein does not qualify for a cash payout on departure. [FSIO – departure and vested benefits (French)](https://faq.bsv.admin.ch/fr/prevoyance-professionnelle/est-ce-que-je-peux-retirer-mon-capital-lpp-si-je-quitte-la-suisse)

## Separate transfers from taxable capital payments
A direct transfer that keeps the benefit in recognised pension provision does not put cash at your disposal. An authorised capital payout is a different transaction. If you live in Switzerland, ask the cantonal tax authority how the amount and timing would be assessed, including whether other pension lump sums in the same year matter. If you live abroad, Swiss withholding can apply and your country of residence can have its own reporting and taxation rules. Whether a treaty permits a refund depends on the treaty and your evidence. The [Federal Tax Administration’s withholding tax guidance (French)](https://www.estv.admin.ch/fr/impot-a-la-source) explains where to ask about a Swiss deduction. Keep the payout statement and distinguish the gross entitlement from the cash you actually receive.

If you are close to retirement, ask for the first and last withdrawal dates applicable to your birth date and employment status. Pension and vested benefits institutions can apply different rules. Before assuming you can postpone payment, check any transitional rules and evidence of employment for your specific case. [Retirement planning](page:retirement-planning) addresses the wider timetable across first-pillar pension, pension fund assets and private savings. The vested benefits decision here concerns this particular balance and the institution holding it.

## Prepare the next step for an identified balance
Write down the former and new employer, the dates affiliation ends or begins, the name of the holding institution and whether you expect the next step to be transfer or preservation. If you are unsure where the balance is held, begin with the [pension assets finder](page:pension-assets-finder). It helps identify the institution that might hold a forgotten balance. Once it is found, ask that institution to confirm its amount and status. The COLOS consultation can help you coordinate the next questions. It leaves the transfer, payment decision and custody with the competent institutions. Keep social security numbers and pension statements out of the initial enquiry.
`),
  form: {
    id: 'vested-benefits-advice',
    product: 'vestedBenefits',
    heading: "Request vested benefits advice",
    intro: [],
    title: "Request vested benefits advice",
    description: "Say whether you are changing jobs or taking a career break. Leave out your social security number and pension statements.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does a transfer pay me cash?
A standard transfer goes directly to the new fund or an eligible vested benefits institution. Ask the sending and receiving institutions for confirmation of the date and amount credited.

### Can I keep a vested benefits arrangement once I have joined a new fund?
Tell the new fund about your vested assets and provide the payment instructions to the institutions that hold them. Ask the new fund how to handle any amount it cannot accept under its rules rather than keeping it aside on your own initiative.

### Where does the money go if I send no instructions?
The former fund sends it to the Substitute Occupational Benefit Institution within the statutory window of six months to two years after leaving the fund. Check your final correspondence to confirm the destination before arranging a second transfer.

### Can I move from an invested arrangement to a new fund at short notice?
Ask how investments are sold, whether a sale instruction is required and when cash can be transferred. The amount available may reflect price changes between your last statement and the sale date.

### Does leaving Switzerland give me access to the whole balance?
The destination country, compulsory social insurance status and statutory versus extra-mandatory split can affect the result. Obtain confirmation from the competent institutions before using the expected payment in your budget.

### Who decides about a cash payout and its tax treatment?
The pension institution reviews entitlement, documents and any required consent. The competent tax authorities determine the tax treatment. COLOS can help you prepare questions for both.
`),
  },
  closing: section("## Request vested benefits advice\nSay whether you are changing jobs or taking a career break. Leave out your social security number and pension statements."),
  more: {
    h2: "Life insurance",
    links: [["Life insurance", 'page:life']],
  },
}

export default body
