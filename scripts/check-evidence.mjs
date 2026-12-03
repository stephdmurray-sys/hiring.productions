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
const notes = read('lib/scorecards/interview-notes.json')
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
// Interview notes board: every tool scored from a person's dated G2 read, with at least 25 reviews.
if (!isDate(notes.as_of)) fail('interview-notes.json: as_of is not a date')
for (const t of notes.tools) {
  const g = t.sources.g2
  if (!g || !isDate(g.as_of)) fail(`interview-notes.json: ${t.name} has no dated G2 read`)
  else if (typeof g.rating !== 'number' || typeof g.reviews !== 'number') fail(`interview-notes.json: ${t.name} G2 rating or count is not a number`)
  else if (g.reviews < 25) fail(`interview-notes.json: ${t.name} has ${g.reviews} G2 reviews, under the 25-review minimum`)
  else if (t.computed.user_score !== g.rating) fail(`interview-notes.json: ${t.name} user_score doesn't match its G2 rating`)
  if (typeof t.sources.published_price !== 'boolean' || typeof t.sources.free_tier !== 'boolean') fail(`interview-notes.json: ${t.name} needs published_price and free_tier as true or false`)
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
checkLists('ats-lists.json', atsLists.lists)

// 4. House rules on anything a visitor reads.
const visitorText = [
  ...benchmarks.lists.map((l) => [`benchmarks.json ${l.id}`, l.reason]),
  ...atsLists.lists.map((l) => [`ats-lists.json ${l.id}`, l.reason]),
  ...resume.tools.map((t) => [`resume-tools.json ${t.name}`, t.data_notes]),
  ...ats.tools.map((t) => [`ats-small-teams.json ${t.name}`, t.data_notes]),
  ...notes.tools.map((t) => [`interview-notes.json ${t.name}`, t.data_notes]),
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
