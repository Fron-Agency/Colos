import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Retirement planning in Switzerland",
  intro: md("Compare expected retirement income with spending and prepare decisions across all three pillars."),
  sections: sections(`
## Build your retirement plan around dates and cash flow
Retirement planning brings together the decisions that determine when money arrives and whether it covers the cost of living. The last salary, the first state pension and the first occupational pension may fall in different months. A pension fund may require a decision about a lump sum well before you leave work. Start by mapping those dates, then estimate your recurring income and the capital you actually intend to use. Do the exercise for each person in the household if their working lives end at different times.

The first pillar, occupational provision and private savings each have their own rules. Request figures directly from the institution responsible. Note whether the amount is a provisional projection, an estimate based on a specific date or a confirmed payment. A figure from last year may assume a different salary, longer contribution period or earlier investment balance. Keep the assumptions alongside the figures so you know what to update if you work less, change jobs or bring forward your departure. [FSIO – preparing for retirement](https://www.bsv.admin.ch/en/retirement-steps)

| Source | What it contributes to the plan | What to verify |
| State old-age pension, OASI / AHV | Regular first-pillar income | Contribution record, estimate, claim date and any early or deferred start |
| Occupational pension fund | Pension, eligible lump sum or combination | Projections, pension fund rules, notice deadlines and survivor benefits |
| Vested benefits held outside your current fund | Second-pillar capital in a separate institution | Confirmed balance, transfer status and applicable withdrawal window |
| Private savings and third-pillar provision | Capital or other resources to finance planned spending | Access dates, risk, surrender terms and tax treatment by product |

## Establish your state pension starting point
Ask your compensation office for an extract of your individual account and a pension estimate. Review periods abroad, interruptions and changes in employment. If more than one compensation office kept records, ask about a consolidated extract. Foreign entitlements may have a separate application, calculation or payment schedule. A missing entry should be checked with the responsible office before you budget around an estimated reduction. Requesting an estimate does not file your pension claim.

The usual OASI reference age is 65, but the transition differs by birth year for women. Women born in 1962 have a reference age of 64 years and six months under the schedule for 2026. Women born in 1963 have a reference age of 64 years and nine months under the schedule for 2027. Use your date of birth to identify the actual start month. Ask the office how drawing early, deferring or taking part of the pension would affect your case. Check separately whether you owe contributions during a period without salary. [FSIO – reference age and occupational provision](https://www.bsv.admin.ch/en/old-age-provision-occupational-benefits-plan) · [FSIO – state old-age insurance](https://www.bsv.admin.ch/en/old-age-insurance-system)

The 13th OASI old-age pension belongs in the annual budget as a separate December payment for eligible recipients. It does not raise the regular cash amount received in each month. If benefits start part way through the year, verify the amount for that year before counting an extra full month of income. The compensation office can explain how the annual payment is calculated. [FSIO – implementation of the 13th OASI pension (French)](https://www.bsv.admin.ch/fr/misenoeuvre-13-rente-avs)

## Compare early, standard and phased departures
Use the same spending assumptions for two or three feasible start dates. For an early exit, count the months in which salary stops before a planned pension begins. Ask for projections at each date and identify any reduction in benefits from starting earlier. Check any premiums or contributions that remain payable during the bridge. Before deciding how to finance it, establish the dates when your savings can actually be accessed. Money you expect several months later cannot pay an expense due now without another source of liquidity.

For a phased exit, ask the employer to confirm the working schedule and salary, and ask each pension institution how partial retirement is possible under its rules. One step can affect later choices about the form of the occupational benefit, so clarify the sequence in writing. At the reference age, build a base plan that uses payments confirmed for that start date. If you plan to continue working or defer a benefit, compare the additional salary, changes in contributions and expected replacement income with what you would receive on the base schedule.

## Calculate the monthly gap and the cash needed to bridge it
Review a year of spending to distinguish recurring costs from exceptional purchases. Include housing, health insurance premiums, transport, tax and support for other people where relevant. Divide annual costs, such as a home maintenance allowance, by twelve for comparison. Keep money for a known one-off cost separately so you can see when it is needed. Record pensions on a comparable net basis and show annual or occasional payments on the calendar.

Suppose essential spending is CHF 6,100 a month and confirmed net resources during a transition period total CHF 5,300 a month. The planning gap is CHF 800 a month, or CHF 19,200 over two years if the figures stay constant. That amount does not include exceptional expenses or a contingency reserve. If one pension starts after the first year, calculate each period separately. This example estimates the cash gap, not pension eligibility or the amount you should withdraw.

Test how the budget would react to higher housing or care expenses, the end of part-time work or a longer retirement. If you are using investments for recurring spending, consider how you would meet bills when you cannot sell at the price you expected. Run a second budget for the surviving household member if the death of one partner would change income materially. Retirement planning uses these tests to decide which spending needs dependable monthly funding and which can be financed from reserves.

If you will still have a mortgage, ask your lender how it will assess affordability after retirement and when it needs updated figures. Repaying debt uses cash that might otherwise cover the transition. Compare the upfront cost, recurring mortgage payments and the reserve left for maintenance or other planned spending.

## Decide how pension and capital would work together
Ask the pension fund what portion you may take as a lump sum, whether you can combine it with an annuity, and which notice and consent rules apply. Compare amounts on the same dates using the written projections. An annuity makes recurring income easier to budget but gives less control over the capital; ask what survivor benefits apply. A lump sum gives you control over withdrawals but leaves you responsible for investment losses, the lifetime of the money and the pace of spending. Combining the two may cover fixed costs with recurring income while leaving capital for specific purchases. [FSIO – occupational old-age provision](https://www.bsv.admin.ch/en/old-age-provision-occupational-benefits-plan)

Tax affects the net budget differently for recurring pensions and eligible pension lump sums. For direct federal tax, qualifying retirement lump sums are assessed separately from other income, and the canton applies its own rules and rates. Ask your tax authority about your domicile, timing and other pension payouts in the same year. A change in date or a combination with a partner's withdrawal can change the calculation. Seek an estimate before relying on a particular sequence and allow cash for the tax bill. [Fedlex – Federal Direct Tax Act, article 38 (French)](https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/fr#art_38)

## Gather the decisions in one calendar
Record the last working day, pension claim, pension fund election, anticipated private payments and any large bills in a single calendar. Review your current [occupational pension](page:employer-pension) certificate, and list [vested benefits](page:vested-benefits) held elsewhere. If you do not know which institution holds an old balance, start with the [pension assets finder](page:pension-assets-finder). Use the separate guides for [pillar 3a](page:pillar-3a) contribution and withdrawal rules and [pillar 3b](page:pillar-3b) access and contract terms. Retirement planning uses those answers to coordinate a household budget.

For a consultation, note your target dates, an approximate spending range and the decisions that need attention first. Bring the latest projections to the discussion when you can share them securely. Use the first contact form for the questions and time horizon, and keep tax documents, account information and social security numbers out of it.
`),
  form: {
    id: 'retirement-planning-advice',
    product: 'retirement',
    heading: "Request retirement planning advice",
    intro: [],
    title: "Request retirement planning advice",
    description: "Include your time horizon, the question you want to discuss and approximate budget. Leave out pension and tax documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### When should I send my state pension claim?
The FSIO recommends filing roughly three or four months before the reference age or desired early start. Confirm the relevant date, including any separate deadlines if you wish to defer. A pension projection is a different request.

### What if I have worked in another country?
Ask the Swiss compensation office which records and foreign institutions are involved. Establish whether a claim must be made separately and when each pension can begin. Budget on confirmed amounts and actual currencies.

### Can I collect all the capital from my pension fund?
Ask the fund what its rules allow and when the application is due. Compare a pension, the available capital option and a combination if permitted, using net figures and allowing for any consent requirements.

### Does the 13th OASI payment close a monthly gap?
It is a separate annual December payment for eligible recipients. Put it on the cash-flow calendar at that time and verify the actual amount. Essential bills in prior months need funds available then.

### How do I include a known vested benefits account?
Use the institution's statement and permitted payment or transfer dates. Check whether the assets must go to a new fund before assuming a withdrawal. An identified balance is treated differently from an unlocated one.

### How often should I review the figures?
Update the plan when the date, work schedule, household needs, available savings or major costs change. Confirm pension estimates and tax assumptions again before you make a decision with an application deadline.
`),
  },
  closing: section("## Request retirement planning advice\nInclude your time horizon, the question you want to discuss and approximate budget. Leave out pension and tax documents."),
  more: {
    h2: "Life insurance",
    links: [["Life insurance", 'page:life']],
  },
}

export default body
