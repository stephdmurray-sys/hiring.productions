// Checks the evidence files against the source bar (lib/evidence/sources.json)
// and the list rules (lib/evidence/benchmarks.json). Run monthly and before
// every deploy:  pnpm check:evidence
// Exits 1 on any failure, so a list or rating that breaks the bar can't ship
// quietly. Reads local files only; no network.
import { readFileSync } from 'node:fs'

const read = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'))
const sources = read('lib/evidence/sources.json')
const benchmarks = read('lib/evidence/benchmarks.json')
const atsLists = read('lib/evidence/ats-lists.json')
const resume = read('lib/scorecards/resume-tools.json')
const ats = read('lib/scorecards/ats-small-teams.json')
const guide = read('lib/evidence/resume-guide.json')

const failures = []
const warnings = []
const fail = (m) => failures.push(m)
const warn = (m) => warnings.push(m)

const today = process.env.EVIDENCE_TODAY ?? new Date().toISOString().slice(0, 10)
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000)
const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s))

// 1. Sources: known statuses, and the bar is written down.
const STATUSES = new Set(['foundation', 'secondary', 'permission-pending', 'excluded'])
const byId = Object.fromEntries(sources.sources.map((s) => [s.id, s]))
for (const s of sources.sources) {
  if (!STATUSES.has(s.status)) fail(`sources.json: ${s.id} has unknown status "${s.status}"`)
  if (!s.rule) fail(`sources.json: ${s.id} has no rule explaining its status`)
}
if (!sources.bar?.ratings?.length || !sources.bar?.lists) fail('sources.json: the source bar (bar.ratings, bar.lists) is missing')

// 2. Ratings: every platform maps to a source, and every figure is dated.
const PLATFORM_SOURCE = {
  G2: 'g2', Capterra: 'g2', GetApp: 'g2', 'Software Advice': 'g2',
  'Chrome Web Store': 'chrome-web-store', 'Google Play': 'google-play', 'App Store': 'app-store',
  'Product Hunt': 'product-hunt', TrustRadius: 'trustradius',
}
for (const t of resume.tools) {
  for (const r of t.sources.ratings) {
    const src = byId[PLATFORM_SOURCE[r.platform]]
    if (!src) fail(`resume-tools.json: ${t.name} cites "${r.platform}", which isn't a source in sources.json`)
    if (!isDate(r.as_of)) fail(`resume-tools.json: ${t.name} ${r.platform} has no valid as_of date`)
    if (typeof r.rating !== 'number' || typeof r.reviews !== 'number') fail(`resume-tools.json: ${t.name} ${r.platform} rating or count is not a number`)
  }
  const counted = t.sources.ratings.filter((r) => {
    const src = byId[PLATFORM_SOURCE[r.platform]]
    const g2Dupe = r.platform !== 'G2' && PLATFORM_SOURCE[r.platform] === 'g2' && t.sources.ratings.some((x) => x.platform === 'G2')
    return src && (src.status === 'foundation' || src.status === 'secondary') && !g2Dupe
  })
  const n = counted.reduce((a, r) => a + r.reviews, 0)
  if (t.sources.total_citable_reviews !== n) fail(`resume-tools.json: ${t.name} total_citable_reviews is ${t.sources.total_citable_reviews}, but the sources that count add to ${n}`)
  if ((t.computed.user_score === null) !== (n < 25)) fail(`resume-tools.json: ${t.name} user_score doesn't match the 25-review minimum (${n} citable)`)
}
for (const t of ats.tools) {
  for (const k of ['g2', 'capterra']) {
    const r = t.sources[k]
    if (r && !isDate(r.as_of)) fail(`ats-small-teams.json: ${t.name} ${k} has no valid as_of date`)
  }
}

// A tool with a paid trial: the yearly figure on file must match its plans (trial, then every 4 weeks all year),
// because the homepage quotes one and the tables work out the other.
for (const [id, t] of Object.entries(guide.tools)) {
  if (!t.yearCost?.renewsEvery4Weeks) continue
  const plans = guide.plans[id] ?? []
  const trial = plans.find((p) => p.trial)
  const rolls = plans.find((p) => !p.trial && p.days === 28)
  if (!trial || !rolls) { fail(`resume-guide.json: ${id} renews every 4 weeks but its trial or 4-week plan is missing`); continue }
  const year = Math.round((trial.price + Math.ceil((360 - trial.days) / 28) * rolls.price) * 100) / 100
  if (year !== t.yearCost.amount) fail(`resume-guide.json: ${id} yearCost is ${t.yearCost.amount}, but its plans add to ${year}`)
}

// 3. Lists: a list that counts must pass every rule, on the live page, this year.
const LIST_STATUSES = new Set(['counts', 'unconfirmed', 'stale', 'below-bar', 'owner-conflict', 'ranks-itself', 'lead-page'])
const checkLists = (file, lists) => {
  for (const l of lists) {
    const id = `${file}: ${l.id}`
    if (!LIST_STATUSES.has(l.status)) fail(`${id} has unknown status "${l.status}"`)
    if (!l.url?.startsWith('https://')) fail(`${id} has no https url`)
    if (!l.reason) fail(`${id} has no reason`)
    if (!isDate(l.checked)) fail(`${id} has no valid checked date`)
    if (l.status !== 'counts') continue
    if (!l.verified) fail(`${id} counts but wasn't read on the live page (verified is false)`)
    if (!l.tested) fail(`${id} counts but the page doesn't describe hands-on testing`)
    if (!l.disclosure) fail(`${id} counts but has no disclosure on the page`)
    if (!isDate(l.updated)) fail(`${id} counts but has no visible updated date`)
    else if (daysBetween(l.updated, today) > 365) fail(`${id} counts but was last updated ${l.updated}, more than 12 months ago`)
    if (isDate(l.checked) && daysBetween(l.checked, today) > 45) warn(`${id} counts but was last checked ${l.checked}; re-read it`)
  }
}
checkLists('benchmarks.json', benchmarks.lists)

// 3b. The short label beside each publisher is about their list, never about our site, and matches the data.
for (const l of benchmarks.lists) {
  const id = `benchmarks.json: ${l.id}`
  if (!l.label) fail(`${id} has no label`)
  else if (/out of date|below our bar/i.test(l.label)) fail(`${id} label "${l.label}" reads as if it's about our site; say what's true of their list`)
  if (l.status === 'stale' && !l.label?.includes(l.edition)) fail(`${id} is stale, so its label should give the year on the list (${l.edition})`)
  if (l.updated && l.status !== 'stale' && daysBetween(l.updated, today) > 365) warn(`${id} was last updated ${l.updated}, more than 12 months ago: mark it stale and relabel it`)
}
checkLists('ats-lists.json', atsLists.lists)

// 4. House rules on anything a visitor reads.
const visitorText = [
  ...benchmarks.lists.flatMap((l) => [[`benchmarks.json ${l.id}`, l.reason], [`benchmarks.json ${l.id} label`, l.label]]),
  ...atsLists.lists.map((l) => [`ats-lists.json ${l.id}`, l.reason]),
  ...resume.tools.map((t) => [`resume-tools.json ${t.name}`, t.data_notes]),
  ...ats.tools.map((t) => [`ats-small-teams.json ${t.name}`, t.data_notes]),
  ...sources.sources.map((s) => [`sources.json ${s.id}`, s.rule]),
]
for (const [where, text] of visitorText) {
  if (text && /—/.test(text)) fail(`${where}: em dash in visitor-facing text`)
}

// 5. The refresh is logged and the next check is scheduled.
if (!isDate(guide.nextCheck)) fail('resume-guide.json: nextCheck is not a date')
else if (guide.nextCheck < today) warn(`resume-guide.json: the monthly check was due ${guide.nextCheck}`)

for (const w of warnings) console.log(`warning: ${w}`)
if (failures.length) {
  for (const f of failures) console.error(`FAIL: ${f}`)
  console.error(`\n${failures.length} problem(s). Fix the data, or change the status, before shipping.`)
  process.exit(1)
}
console.log(`Evidence check passed: ${sources.sources.length} sources, ${benchmarks.lists.length + atsLists.lists.length} lists, ${resume.tools.length + ats.tools.length} tools.`)
