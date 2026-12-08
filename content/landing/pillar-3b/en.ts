import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Pillar 3b in Switzerland",
  intro: md("Compare unrestricted private provision based on liquidity, fees and the protection you need."),
  sections: sections(`
## What counts as pillar 3b in Switzerland?
Pillar 3b is the unrestricted part of Swiss private provision. It can include a savings account, investments and certain life insurance contracts. It describes a way to set aside private resources, so there is no single 3b product, standard return or common withdrawal procedure. Your rights depend on the instrument you choose and, for insurance, the wording of your policy. The [Federal Social Insurance Office’s third pillar overview (French)](https://www.bsv.admin.ch/fr/le-troisieme-pilier) explains the distinction between tied and unrestricted provision.

Start with the expense you want to finance and the latest date you expect to pay it. Money for a family project in three years may need more predictable access than capital you intend to hold through retirement. If you have several goals, separate the amount that needs to stay available from the amount you can commit for longer. The [pillar 3a guide](page:pillar-3a) covers the specific contribution, deduction and withdrawal rules for tied savings. For a projection of future household income across different sources, see [retirement planning](page:retirement-planning).

## Compare access to money, costs and protection
Ask each provider for comparable figures on the same payment schedule and dates. For savings or investments, request the balance or proceeds available after applicable charges. For insurance, request the contractual death benefit and both guaranteed and projected values where applicable. Compare the figure you could withdraw when you need it, as well as the figure illustrated at the end of the term.

| Option | What it can fund | What to verify before committing |
| Bank savings | A reserve or a project with a relatively fixed payment date | Interest rate conditions, notice periods, withdrawal limits and fees |
| Securities portfolio | Longer-term capital when you can absorb market fluctuations | Diversification, custody and fund fees, trading and currency costs, and the time needed to sell |
| Cash-value life insurance | Long-term funding combined with insurance benefits under one contract | Amount spent on protection and charges, obligations to pay premiums, and surrender values |
| Separate risk cover and savings | A family protection need alongside an independently managed reserve | Scope and cost of the policy, access to savings, and total outgoings across both contracts |

A savings account may limit withdrawals over a stated amount. A portfolio that is easy to sell may still be worth less on the day you need the funds. A policy may end or change protection when it is surrendered. These are three different constraints. Ask whether the provider can transfer only part of the funds, when cash would arrive, and how much would remain available or insured after the transaction.

Third-party interests can also affect access. If a policy is pledged as security, ask the provider and lender whether their consent would be needed for a surrender, transfer or beneficiary change. Obtain the answer before relying on the policy as an emergency reserve.

## Test two realistic scenarios before choosing
### CHF 200 per month for a five-year goal
CHF 200 paid each month for five years adds up to CHF 12,000 in payments. That is an arithmetic reference for comparison. An account balance can reflect interest and charges. Securities can gain or lose value and create trading costs. A combined policy uses some premium for insurance and costs, so the amount available at the end of year five can differ from the premiums paid. Ask for the net amount available at that point under stated assumptions and for the written notice or sale procedure.

If part of the savings is for work on a home, record when the contractor wants its deposit and subsequent instalments. The same overall five-year target can require several withdrawals rather than one. Compare the implications of keeping those instalments liquid ahead of each due date with selling investments or requesting a policy payout shortly before an invoice falls due.

### A fall in income during a longer contract
Imagine that in year four of a long-term plan you can afford only half the original monthly payment. With an investment standing order, verify whether it can be reduced and which recurring administration charges continue. With a policy, request written values for keeping the terms, reducing future premiums if permitted, or terminating. A pause may affect insured benefits or require later payments. If the contract allows it to become paid up, ask for the resulting benefits and any remaining charges. The choice should account both for the cash you release and for what stays covered.

If you need a replacement policy to keep your family protected, confirm that the new insurer has formally accepted the application, which terms it has applied and when the cover starts, before ending the old policy. Detailed underwriting and death benefit comparison belong under [life and death insurance](page:life). If the primary need is recurring income when illness or an accident prevents work, compare [loss of earning capacity protection](page:income-protection) separately.

## Identify the costs and read the policy illustrations
The better basis for comparing two offers is an equal contribution, term and withdrawal date. For a portfolio, check the costs of custody, the investments themselves, purchases, sales and currency conversions. Ask which costs are already included in the performance figures. For a policy, ask the insurer to distinguish the premium spent on insured risks, distribution and administration costs, and the amount credited towards capital. Request the scheduled benefits at matching dates, especially if an illustration relies on future bonuses or investment growth.

Read three figures independently: the premium total, the contractual amount payable in a specified event, and any projected payout. A price or return assumption may be useful for scenario planning, but only the insurer’s contractual wording establishes a guarantee and its conditions. Ask for current surrender figures for any existing policy directly from the insurer. They may be below premiums paid, especially in earlier years, and surrender can end protection. [FINMA’s guidance on insurance problems](https://www.finma.ch/en/finma-public/fragen-und-probleme/zu-einer-versicherung/) explains the steps available if there is an issue with reduction or surrender.

Look at the downside in francs. Check whether a policy illustration keeps premiums and costs constant while varying performance, which account assumptions can change, and how much you would receive under an unfavourable scenario. Compare the effect of being able to stop allocating new money to an investment with the contractual consequences of stopping premium payments. That difference can matter as much as the projected final value if income varies from year to year.

## Check Swiss tax treatment by instrument and canton
Ordinary unrestricted saving does not qualify for the pillar 3a contribution deduction. Swiss direct federal income tax and cantonal taxes should be assessed separately. Distinguish any taxable income while holding assets from the tax treatment of an insurance payout or surrender. Also ask how to declare the assets or any relevant surrender value for cantonal and communal wealth tax.

The [Federal Tax Administration’s lists of surrenderable 3b capital insurance (German)](https://www.estv.admin.ch/de/listen-rueckkaufsfaehigen-kapitalversicherungen-saeule-3b) distinguish certain policy types. A listing by itself cannot establish the tax result for you. Ask whether your premium pattern, policy structure and timing satisfy the applicable requirements. In particular, do not assume that proceeds from early surrender or a policy funded by a single premium receive the same treatment as monthly savings. If the outcome materially affects the decision, provide the proposal terms and intended holding period to the relevant cantonal tax authority or a qualified adviser before contracting.

## Prepare a comparison with COLOS
Bring your target amount and date, approximate monthly budget, minimum accessible reserve and the details of existing protection. An adviser can compare the trade-offs between savings, investment and insurance and help identify which figures to request in writing. If changing an existing policy, gather its current benefits and surrender information. Keep bank details and sensitive underwriting information out of the initial consultation enquiry.
`),
  form: {
    id: 'pillar-3b-advice',
    product: 'p3b',
    heading: "Request pillar 3b advice",
    intro: [],
    title: "Request pillar 3b advice",
    description: "Describe your goal, your time horizon and when you might need the money. Leave out bank details.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not open an account or enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is pillar 3b compulsory?
No. It is unrestricted private provision. It can complement pension saving when you choose to set money aside for a goal or need accessible capital outside the rules for tied provision.

### Can I use pillars 3a and 3b at the same time?
Yes, if you meet the eligibility conditions for 3a and have room in your budget. Compare when you could access each pot before allocating money that you might need before retirement.

### Can I withdraw the money immediately?
Check the particular instrument. A bank may apply notice or withdrawal limits, securities must be sold, and a policy has contractual terms for surrender and payment. Request the amount payable and the expected date in writing.

### Can a 3b policy protect my family?
Some policies include a death benefit. Confirm the insured amount, what triggers a payment and who is named as beneficiary. Compare the same death benefit against the cost of a separate term policy and independent savings.

### Can I reduce or stop premiums without a cost?
Read the contract and ask for consequences in francs. Depending on the policy, protection or maturity benefits can decrease, remain subject to charges, or end. Ask which options are available and how any change affects later benefits.

### Do the pillar 3a tax advantages apply?
The 3a deduction is specific to tied provision. For taxes on ordinary assets or the proceeds of insurance, obtain an assessment of the individual instrument and your circumstances before signing.
`),
  },
  closing: section("## Request pillar 3b advice\nDescribe your goal, your time horizon and when you might need the money. Leave out bank details."),
  more: {
    h2: "Compare with pillar 3a",
    links: [["Compare with pillar 3a", 'page:pillar-3a'], ["Life insurance and family protection", 'page:life']],
  },
}

export default body
