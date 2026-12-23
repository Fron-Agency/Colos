// Run on a machine with a disposable, migrated loopback PostgreSQL database.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'
import pg from 'pg'

const connectionString = process.env.SEO_TEST_DATABASE_URL
assert(
  connectionString,
  'Set SEO_TEST_DATABASE_URL to a disposable local database',
)
assert(['localhost', '127.0.0.1'].includes(new URL(connectionString).hostname))
const pool = new pg.Pool({ connectionString })
const messages = new Map()
let rejectNext = false
const mail = createServer(async (req, res) => {
  const parts = []
  for await (const chunk of req) parts.push(chunk)
  assert.equal(req.headers.authorization, 'Bearer re_local_test')
  const key = req.headers['idempotency-key']
  if (rejectNext) {
    rejectNext = false
    res
      .writeHead(422, { 'Content-Type': 'application/json' })
      .end(
        JSON.stringify({
          name: 'validation_error',
          message: 'Fixture decline',
        }),
      )
    return
  }
  const data = JSON.parse(Buffer.concat(parts))
  if (messages.has(key)) assert.deepEqual(messages.get(key), data)
  messages.set(key, data)
  res
    .writeHead(200, { 'Content-Type': 'application/json' })
    .end(JSON.stringify({ id: 'fixture-' + key }))
})
mail.listen(0, '127.0.0.1')
await once(mail, 'listening')
const port = Number(process.env.SEO_FORM_PORT ?? '3115')
const base = 'http://localhost:' + port
const next = spawn(
  process.execPath,
  [
    'node_modules/next/dist/bin/next',
    'start',
    '-H',
    '127.0.0.1',
    '-p',
    String(port),
  ],
  {
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      PRISMA_DATABASE_URL: connectionString,
      DATABASE_URL: connectionString,
      RESEND_BASE_URL: 'http://127.0.0.1:' + mail.address().port,
      RESEND_API_KEY: 're_local_test',
      COLOS_STAGING_ORIGIN: base,
      ADMIN_EMAIL: 'test@example.invalid',
    },
  },
)
let output = ''
next.stdout.on('data', (s) => (output += s))
next.stderr.on('data', (s) => (output += s))
const post = (path, body, origin = base) =>
  fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', origin },
    body: JSON.stringify(body),
  })
const attrib = (path, category) => ({
  lead_id: randomUUID(),
  submitted_at: new Date().toISOString(),
  page_url: 'https://colos.ch' + path,
  landing_page: '/de/krankenversicherung',
  insurance_category: category,
  utm_source: 'google',
  utm_medium: 'organic',
  utm_campaign: 'gbp_health_de',
  utm_content: 'post_01',
})
let browser
try {
  for (let tries = 0; tries < 80; tries++) {
    if (next.exitCode !== null) throw Error(output)
    try {
      if ((await fetch(base + '/contact')).ok) break
    } catch {}
    await delay(250)
  }
  assert.equal((await post('/api/contact', { email: 'invalid' })).status, 400)
  assert.equal((await post('/api/contact', { email: 'test@example.invalid', attribution: attrib('/contact', 'car') })).status, 400, 'phone is required')
  assert.equal((await post('/api/quote', {})).status, 400)
  assert.equal(
    (
      await post(
        '/api/contact',
        { email: 'test@example.invalid' },
        'https://example.invalid',
      )
    ).status,
    403,
  )
  const contact = {
    firstName: 'Fixture',
    email: 'test@example.invalid',
    phone: '0000000000',
    message: 'Fixture message',
    referralSource: 'Friend',
    attribution: attrib('/de/kontakt', 'switch_health'),
  }
  // Country filter (proxy.ts + lib/lead-geo.ts): leads from outside Switzerland and nearby
  // countries are refused before any email or database write; allowed countries go through.
  const fromCountry = (path, body, country) =>
    fetch(base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: base, 'x-vercel-ip-country': country },
      body: JSON.stringify(body),
    })
  for (const [path, country] of [['/api/contact', 'JP'], ['/api/quote', 'NG'], ['/api/lead-contact', 'US']]) {
    const body = { ...contact, attribution: attrib('/contact', 'car') }
    const r = await fromCountry(path, body, country)
    assert.equal(r.status, 403, path + ' ' + country)
    assert.equal((await r.json()).error, 'region_not_supported')
    assert.equal(messages.has('contact/' + body.attribution.lead_id), false)
    assert.equal((await pool.query('SELECT 1 FROM "LeadConversion" WHERE "leadId"=$1', [body.attribution.lead_id])).rowCount, 0)
  }
  for (const country of ['CH', 'fr', 'XK']) {
    const body = { ...contact, attribution: attrib('/contact', 'car') }
    assert.equal((await fromCountry('/api/contact', body, country)).status, 200, country)
  }
  assert.equal((await fetch(base + '/', { headers: { 'x-vercel-ip-country': 'JP' } })).status, 200, 'pages stay public')
  // Unknown categories are refused before any email or write.
  assert.equal(
    (
      await post('/api/contact', {
        ...contact,
        attribution: attrib('/de/kontakt', 'banana'),
      })
    ).status,
    400,
  )
  // Every reinstated insurance line (form only, no calculator) is accepted and carries its intent.
  for (const [intent, path] of [
    ['car', '/de/autoversicherung'],
    ['household', '/services/assurance-habitation'],
    ['liability', '/de/privathaftpflichtversicherung'],
    ['life_pension', '/en/life-insurance'],
    ['legal_protection', '/services/assurance-protection-juridique'],
    ['travel', '/devis-assurance-voyage'],
    ['pets', '/de/tierversicherung'],
    ['supplementary_health', '/services/assurance-sante'],
  ]) {
    const body = { ...contact, attribution: { ...attrib(path, intent), landing_page: path } }
    const r = await post('/api/contact', body)
    assert.equal(r.status, 200, intent)
    const email = messages.get('contact/' + body.attribution.lead_id)
    assert(email.html.includes(intent), intent)
    const saved = await pool.query('SELECT "insuranceLine", "qualifiedAt" FROM "LeadConversion" WHERE "leadId"=$1', [body.attribution.lead_id])
    assert.equal(saved.rows[0].insuranceLine, intent === 'supplementary_health' ? 'health' : intent)
    assert.equal(saved.rows[0].qualifiedAt, null)
  }
  const quote = {
    postcode: '1000',
    town: 'Lausanne',
    locationId: 'fixture',
    currentInsurer: 'Fixture',
    yearOfBirth: '1980',
    franchise: 500,
    accidentIncluded: false,
    selectedTariff: 'HMO',
    contact: {
      name: 'Fixture',
      surname: 'Test',
      email: 'test@example.invalid',
      phone: '0000000000',
      yearOfBirth: '1980',
      householdSize: '1',
    },
    attribution: attrib('/de/praemienrechner', 'basic-health'),
  }
  const wrongLine = { ...quote, attribution: attrib('/de/praemienrechner', 'car') }
  assert.equal((await post('/api/quote', wrongLine)).status, 400)
  assert.equal(messages.has('quote/' + wrongLine.attribution.lead_id), false)
  for (const [path, body] of [
    ['/api/contact', contact],
    ['/api/quote', quote],
  ]) {
    rejectNext = true
    assert.equal((await post(path, body)).status, 500)
    assert.equal(messages.has('confirmation/' + body.attribution.lead_id), false)
    const query = 'SELECT * FROM "LeadConversion" WHERE "leadId"=$1'
    assert.equal(
      (await pool.query(query, [body.attribution.lead_id])).rowCount,
      0,
    )
    for (let i = 0; i < 2; i++) {
      const r = await post(path, body)
      assert.equal(r.status, 200)
      assert.equal((await r.json()).lead_id, body.attribution.lead_id)
    }
    const rows = await pool.query(query, [body.attribution.lead_id])
    assert.equal(rows.rowCount, 1)
    assert.equal(rows.rows[0].insuranceLine, 'health')
    assert.equal(rows.rows[0].requestKind, path === '/api/quote' ? 'calculator_quote' : 'consultation')
    assert.equal(rows.rows[0].qualifiedAt, null)
    assert.equal(rows.rows[0].source, 'google_business_profile')
    assert.equal(rows.rows[0].locale, 'de-CH')
    const confirmation = messages.get('confirmation/' + body.attribution.lead_id)
    assert.deepEqual([confirmation.to].flat(), ['test@example.invalid'])
    assert(confirmation.subject.startsWith('Ihre Anfrage zur Versicherungsberatung'))
    const email = messages.get(path.slice(5) + '/' + body.attribution.lead_id)
    for (const field of [
      'lead_id',
      'lead_source',
      'landing_page',
      'page_id',
      'page_url',
      'locale',
      'insurance_category',
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'submitted_at',
    ])
      assert(email.html.includes(field), field)
    assert(!JSON.stringify(rows.rows[0]).includes('test@example.invalid'))
  }
  assert.equal(
    (
      await pool.query('SELECT 1 FROM "Quote" WHERE "leadId"=$1', [
        quote.attribution.lead_id,
      ])
    ).rowCount,
    1,
  )
  // Health landing pages (run against a build where they are published):
  // every page's lead is accepted and attributed to its page id and locale.
  if (process.env.SEO_CHECK_LANDINGS === '1') {
    const landings = [
      ['vested-benefits', 'general_health_question', ['/services/libre-passage-lpp', '/de/freizuegigkeit-bvg', '/en/vested-benefits', '/it/libero-passaggio-lpp']],
      ['retirement-planning', 'life_pension', ['/services/prevoyance-retraite', '/de/pensionierungsplanung', '/en/retirement-planning', '/it/previdenza-pensionamento']],
      ['pillar-3b', 'life_pension', ['/services/troisieme-pilier-3b', '/de/saeule-3b', '/en/pillar-3b', '/it/terzo-pilastro-3b']],
      ['pillar-3a', 'life_pension', ['/services/troisieme-pilier-3a', '/de/saeule-3a', '/en/pillar-3a', '/it/terzo-pilastro-3a']],
      ['personal-accident', 'general_health_question', ['/services/assurance-accident', '/de/unfallversicherung', '/en/accident-insurance', '/it/assicurazione-infortuni']],
      ['motor-fleet', 'general_health_question', ['/services/assurance-flotte-automobile', '/de/flottenversicherung', '/en/fleet-insurance', '/it/assicurazione-flotta-auto']],
      ['employer-pension', 'general_health_question', ['/services/prevoyance-professionnelle-lpp', '/de/berufliche-vorsorge-bvg', '/en/occupational-pension', '/it/previdenza-professionale-lpp']],
      ['sickness-allowance', 'general_health_question', ['/services/perte-de-gain-maladie', '/de/krankentaggeldversicherung', '/en/sickness-daily-allowance-insurance', '/it/assicurazione-indennita-giornaliera-malattia']],
      ['business-liability', 'general_health_question', ['/services/responsabilite-civile-professionnelle', '/de/betriebs-berufshaftpflichtversicherung', '/en/business-professional-liability-insurance', '/it/responsabilita-civile-aziendale-professionale']],
      ['business-property', 'general_health_question', ['/services/assurance-choses-interruption-activite', '/de/sach-betriebsunterbrechungsversicherung', '/en/property-business-interruption-insurance', '/it/assicurazione-cose-interruzione-attivita']],
      ['business-legal', 'general_health_question', ['/services/protection-juridique-professionnelle', '/de/betriebsrechtsschutzversicherung', '/en/business-legal-protection-insurance', '/it/protezione-giuridica-professionale']],
      ['cyber-insurance', 'general_health_question', ['/services/cyberassurance', '/de/cyberversicherung', '/en/cyber-insurance', '/it/assicurazione-cyber']],
      ['hospital-cash', 'supplementary_health', ['/services/capital-hospitalisation', '/de/spitalkapital', '/en/hospitalisation-cash-benefit', '/it/capitale-ospedalizzazione']],
      ['colos-junior', 'family_children', ['/services/colos-junior', '/de/colos-junior', '/en/colos-junior', '/it/colos-junior']],
      ['rental-guarantee', 'general_health_question', ['/services/garantie-loyer', '/de/mietkautionsversicherung', '/en/rental-deposit-guarantee', '/it/garanzia-affitto']],
      ['income-protection', 'life_pension', ['/services/incapacite-de-gain', '/de/erwerbsunfaehigkeit', '/en/loss-of-earning-capacity', '/it/incapacita-guadagno']],
      ['insurance-review', 'general_health_question', ['/services/bilan-assurances', '/de/versicherungscheck', '/en/insurance-review', '/it/analisi-assicurativa']],
      ['cancellation-claims', 'general_health_question', ['/services/resiliation-et-sinistres', '/de/kuendigung-schadenfaelle', '/en/cancellation-and-claims', '/it/disdetta-sinistri']],
      ['welcome-switzerland', 'general_health_question', ['/services/bienvenue-en-suisse', '/de/willkommen-schweiz', '/en/welcome-to-switzerland', '/it/benvenuti-in-svizzera']],
      ['pension-assets-finder', 'general_health_question', ['/services/lpp-finder', '/de/bvg-guthaben-finden', '/en/pension-assets-finder', '/it/ricerca-averi-lpp']],
      ['occupational-accident', 'general_health_question', ['/services/assurance-accidents-professionnels', '/de/betriebsunfallversicherung-uvg', '/en/occupational-accident-insurance', '/it/assicurazione-infortuni-professionali']],
      ['building', 'general_health_question', ['/services/assurance-batiment', '/de/gebaeudeversicherung', '/en/building-insurance', '/it/assicurazione-stabili']],
      ['motorcycle', 'car', ['/services/assurance-moto', '/de/motorradversicherung', '/en/motorcycle-insurance', '/it/assicurazione-moto']],
      ['supplementary-dental', 'supplementary_health', ['/services/assurance-dentaire', '/de/zahnversicherung', '/en/dental-insurance', '/it/assicurazione-dentale']],
      ['supplementary-hospital', 'supplementary_health', ['/services/assurance-hospitalisation', '/de/spitalzusatzversicherung', '/en/supplementary-hospital-insurance', '/it/assicurazione-complementare-ospedaliera']],
      ['supplementary-outpatient', 'supplementary_health', ['/services/assurance-complementaire-ambulatoire', '/de/ambulante-zusatzversicherung', '/en/outpatient-supplementary-insurance', '/it/assicurazione-complementare-ambulatoriale']],
      ['health-newcomers', 'new_to_switzerland', ['/assurance-maladie-nouveaux-arrivants', '/de/krankenkasse-neuzuzueger', '/en/health-insurance-newcomers-switzerland']],
      ['health-newborn', 'family_children', ['/assurance-maladie-bebe', '/de/krankenkasse-baby', '/en/baby-health-insurance-switzerland']],
      ['health-franchise', 'franchise_model', ['/franchise-assurance-maladie', '/de/krankenkasse-franchise-vergleichen', '/en/swiss-health-insurance-deductible']],
      ['health-family', 'family_children', ['/assurance-maladie-famille', '/de/krankenkasse-familie', '/en/family-health-insurance-switzerland']],
      ['health-models', 'franchise_model', ['/modeles-assurance-maladie', '/de/krankenkassenmodelle-vergleichen', '/en/swiss-health-insurance-models']],
      // Clusters completed on 2026-11-26 (registry: content/registry/pages).
      ['switch-health', 'switch_health', ['/changer-caisse-maladie', '/de/krankenkasse-wechseln', '/en/switch-health-insurance']],
      ['switch-car', 'car', ['/changer-assurance-auto', '/de/autoversicherung-wechseln', '/en/switch-car-insurance']],
      ['liability', 'liability', ['/assurance-responsabilite-civile-privee', '/de/privathaftpflichtversicherung', '/en/personal-liability-insurance']],
      ['travel-quote', 'travel', ['/devis-assurance-voyage', '/de/reiseversicherung-offerte', '/en/travel-insurance-quote']],
      ['lausanne', 'household', ['/courtier-assurance-lausanne', '/de/versicherungsmakler-lausanne', '/en/insurance-broker-lausanne']],
    ]
    for (const [pageId, intent, paths] of landings)
      for (const [i, path] of paths.entries()) {
        const body = { ...contact, attribution: { ...attrib(path, intent), landing_page: path } }
        const r = await post('/api/contact', body)
        assert.equal(r.status, 200, path)
        const row = (await pool.query('SELECT * FROM "LeadConversion" WHERE "leadId"=$1', [body.attribution.lead_id])).rows[0]
        assert.equal(row.pageId, pageId, path)
        assert.equal(row.locale, ['fr', 'de', 'en', 'it'][i] + '-CH', path)
        assert.equal(row.landingPage, path, path)
        const email = messages.get('contact/' + body.attribution.lead_id)
        assert(email.html.includes(intent) && email.html.includes(pageId), path)
      }
    console.log(`${landings.reduce((sum, [, , paths]) => sum + paths.length, 0)} landing pages: leads accepted and attributed to page id, locale and intent.`)
  }
  console.log(
    'Contact and calculator passed validation, refusal, delivery, failure, retry, attribution and conversion deduplication checks.',
  )
  if (process.env.SEO_BROWSER_DRIVER) {
    const { chromium } = await import(
      pathToFileURL(process.env.SEO_BROWSER_DRIVER).href
    )
    browser = await chromium.launch({
      executablePath: process.env.SEO_BROWSER_BINARY,
      headless: true,
    })
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    })
    await page.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort())
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(
      base +
        '/de/autoversicherung?utm_source=google&utm_medium=organic&utm_campaign=gbp_auto_de&utm_content=post_02',
    )
    await page.locator('#contact-insurance').waitFor()
    assert.equal(await page.locator('#contact-insurance').inputValue(), 'car')
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      'mobile overflow',
    )
    await page.getByRole('button', { name: /Menü öffnen/i }).click()
    await page
      .locator('header a:visible')
      .filter({ hasText: /kontakt/i })
      .first()
      .click()
    await page.waitForURL('**/de/kontakt')
    const select = page.locator('header select')
    await select.selectOption('en')
    await page.waitForURL('**/en/contact')
    assert.equal(await page.locator('html').getAttribute('lang'), 'en-CH')
    await page.locator('#contact-insurance').selectOption('car')
    await page.locator('#contact-name').fill('Browser Fixture')
    await page.locator('#contact-email').fill('browser@example.invalid')
    // Name, email and phone are required for a consultation.
    await page.locator('#contact-phone').fill('0000000000')
    await page.locator('form button[type=submit]').click()
    await page.locator('footer [role=status]').waitFor()
    const funnel = await page.evaluate(() => (window.dataLayer ?? []).filter(item => ['enquiry_start', 'generate_lead'].includes(item.event)))
    assert.deepEqual(funnel.map(item => item.event), ['enquiry_start', 'generate_lead'])
    for (const item of funnel) {
      assert.equal(item.landing_page, '/de/autoversicherung')
      assert.equal(item.insurance_category, 'car')
      assert.equal(item.locale, 'en-CH')
      assert(!JSON.stringify(item).includes('browser@example.invalid'))
    }
    const sent = [...messages.values()].find((m) =>
      m.html.includes('browser@example.invalid'),
    )
    for (const value of [
      'gbp_auto_de',
      '/de/autoversicherung',
      '/en/contact',
      'en-CH',
      'post_02',
    ])
      assert(sent.html.includes(value), value)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(base + '/services/assurance-voiture')
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      'desktop overflow',
    )
    await page.route('**/locations.json', route => route.fulfill({ json: { index: { '1000': ['fixture'] }, names: { fixture: '1000 Testville' } } }))
    await page.route('**/api/get-insurers', route => route.fulfill({ json: { insurers: [{ value: 'fixture', name: 'Fixture' }] } }))
    const tariff = {
      insurer: 'Fixture', model: 'Fixture', source_model: 'BASE', monthly_rebate: '0', yearly_rebate: '0',
      monthly_premium_value: 1, monthly_total_value: 1, yearly_premium_value: 12, yearly_total_value: 12,
    }
    await page.route('**/api/premiums?*', route => route.fulfill({ json: { results: { rows: [tariff] } } }))
    await page.goto(base + '/en/calculator')
    const calculator = page.locator('#calculator')
    await calculator.locator('input').first().fill('1000')
    await calculator.getByRole('button', { name: /Testville/ }).click()
    await calculator.locator('select').first().selectOption('fixture')
    await calculator.getByPlaceholder('YYYY').fill('1980')
    await calculator.getByRole('button', { name: 'Continue', exact: true }).click()
    await page.waitForFunction(() => window.dataLayer.some(item => item.event === 'calculator_complete'))
    const results = await page.evaluate(() => window.dataLayer.filter(item =>
      ['enquiry_start', 'calculator_complete', 'generate_lead'].includes(item.event)))
    assert.deepEqual(results.map(item => item.event), ['enquiry_start', 'calculator_complete'])
    assert(results.every(item => item.insurance_category === 'health'))
    assert(!JSON.stringify(results).includes('1980'))
    assert.deepEqual(errors, [])
    console.log(
      'Browser passed mobile menu, equivalent language switching, category preselection, form submission, first-touch campaign retention and desktop width checks.',
    )
  }
} finally {
  if (browser) await browser.close()
  next.kill()
  mail.close()
  await pool.end()
}
