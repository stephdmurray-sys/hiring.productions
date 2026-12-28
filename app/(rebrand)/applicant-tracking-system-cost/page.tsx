import type { Metadata } from 'next'
import { NextStep } from '@/app/(rebrand)/_components/next-step'
import { RepveraNote } from '@/app/(rebrand)/_components/repvera-note'
import { REPVERA_BESIDE_ATS } from '@/lib/repvera'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { keepLast } from '@/lib/site-line'
import { formatDate } from '@/lib/evidence'
import { ATS_TIER, atsAsOfDate, atsProfiles, atsReviewHref } from '@/lib/ats-profiles'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'

/**
 * "How much does an applicant tracking system cost?": every price in the
 * ATS scorecard data, in one table, answered in the first sentence. Built
 * Dec 5, 2026 because Search Console showed cost questions ("applicant
 * tracking system cost", "average cost of applicant tracking system",
 * "cheap ats") already sitting just off page one, and Google's answer was
 * built from vendor blogs. Every number comes from lib/scorecards, so the
 * monthly refresh updates this page with no edits here.
 */

const PATH = '/applicant-tracking-system-cost'

type Price = { amount: number; currency: 'USD' | 'EUR'; perUser: boolean; perYear: number }

/** Reads the first published price out of the scorecard's pricing line ("$15/user/mo annual", "$1,000/yr Hero", "EUR 109/mo"). Quote-only is null. */
function parsePrice(raw: string): Price | null {
  const m = raw.match(/(\$|EUR\s?)([\d,]+(?:\.\d+)?)\s*\/\s*(user\/mo|mo|yr)/i)
  if (!m) return null
  const amount = Number(m[2].replace(/,/g, ''))
  const currency = m[1].startsWith('$') ? 'USD' : 'EUR'
  const unit = m[3].toLowerCase()
  return { amount, currency, perUser: unit === 'user/mo', perYear: unit === 'yr' ? amount : amount * 12 }
}

const money = (n: number, c: 'USD' | 'EUR') => `${c === 'USD' ? '$' : '€'}${Math.round(n).toLocaleString('en-US')}`

const rows = atsProfiles()
  .map((p) => ({
    name: p.t.name,
    href: atsReviewHref(p.t.name),
    tier: ATS_TIER[p.tier] ?? p.tier,
    plain: p.t.sources.pricing_plain ?? '',
    free: p.t.sources.free_tier === true,
    price: parsePrice(p.t.sources.pricing ?? ''),
  }))
  .sort((a, b) => {
    if (a.price && !b.price) return -1
    if (!a.price && b.price) return 1
    if (a.price && b.price) return a.price.perYear - b.price.perYear
    return a.name.localeCompare(b.name)
  })

const published = rows.filter((r) => r.price)
const quoteOnly = rows.filter((r) => !r.price)
const usd = published.filter((r) => r.price!.currency === 'USD')
const cheapest = usd[0]
const priciest = usd[usd.length - 1]
const flat = usd.filter((r) => !r.price!.perUser)
const perUser = usd.filter((r) => r.price!.perUser)
const freeOnes = rows.filter((r) => r.free)
const CHECKED = formatDate(atsAsOfDate)
const TEAM = 5
const TEAM_WORD = 'five'

const list = (names: string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`)
const unit = (r: (typeof rows)[number]) => (r.price!.perUser ? ' a user' : '')

const ANSWER = `Published prices run from ${money(cheapest.price!.amount, 'USD')}${unit(cheapest)} a month (${cheapest.name}) to ${money(
  priciest.price!.perYear / 12,
  'USD',
)}${unit(priciest)} a month (${priciest.name}). Of the ${rows.length} systems we track, ${quoteOnly.length} won't show you a price at all, so you're on a sales call before you find out.`

// Kept under 160 characters so Bing and Google show it whole.
const META_DESCRIPTION = `ATS prices run from ${money(cheapest.price!.amount, 'USD')}${unit(cheapest)} a month (${cheapest.name}) to ${money(
  priciest.price!.perYear / 12,
  'USD',
)}${unit(priciest)} a month (${priciest.name}). ${quoteOnly.length} of the ${rows.length} we track won't show a price until you get on a sales call.`

const FREE_ANSWER = freeOnes.length
  ? `${list(freeOnes.map((r) => r.name))} ${freeOnes.length === 1 ? 'has' : 'have'} a free plan. ${freeOnes
      .map((r) => r.plain.split('. ').slice(1).join('. '))
      .filter(Boolean)
      .map((x) => (/[.!?]$/.test(x) ? x : `${x}.`))
      .join(' ')} None of the others has a free plan. Most give you a trial or a demo instead.`
  : `None of the ${rows.length} systems we track has a free plan right now. Most give you a trial or a demo instead.`

const PER_USER_ANSWER = perUser.length
  ? `${list(perUser.map((r) => r.name))} charge${perUser.length === 1 ? 's' : ''} for every person who logs in. For a hiring team of ${TEAM_WORD}, that's ${list(
      perUser.map((r) => `${money(r.price!.amount * TEAM * 12, 'USD')} a year on ${r.name}`),
    )}. ${list(flat.map((r) => r.name))} charge a flat price instead, so adding a hiring manager costs nothing extra.`
  : ''

const QUOTE_ANSWER = `Because they'd rather talk to you first. ${list(quoteOnly.map((r) => r.name))} all send you to sales. Ask for the full yearly number in writing, what it renews at, and what happens if you add users halfway through the year.`

const CHEAP_ANSWER = `${cheapest.name}, at ${cheapest.plain.charAt(0).toLowerCase() + cheapest.plain.slice(1)}. The cheapest flat price is ${flat[0].name}: ${flat[0].plain.charAt(0).toLowerCase() + flat[0].plain.slice(1)}. Cheapest isn't always right, so check which team size each one is built for in the table.`

const FAQS = [
  { q: 'How much does an applicant tracking system cost?', a: ANSWER },
  { q: 'Is there a free applicant tracking system?', a: FREE_ANSWER },
  { q: 'What does an ATS cost for a team of five?', a: PER_USER_ANSWER },
  { q: 'Why won’t some ATS companies show a price?', a: QUOTE_ANSWER },
  { q: 'What’s the cheapest ATS for a small team?', a: CHEAP_ANSWER },
].filter((f) => f.a)

export const metadata: Metadata = {
  title: 'How Much Does an Applicant Tracking System Cost?',
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
}

const css = `
  .cost-answer{font-size:clamp(20px,2vw,24px);line-height:1.5;font-weight:700;max-width:820px;margin-top:18px;}
  .cost-tbl td:first-child{white-space:nowrap;}
  .cost-tbl td a{color:var(--ink);font-weight:800;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;}
  .cost-tbl td a:hover{color:var(--coral-text,var(--ink));text-decoration-thickness:2px;}
  .cost-tbl td a:focus-visible{outline:3px solid var(--indigo);outline-offset:2px;border-radius:2px;}
  .cost-tbl .muted{color:var(--ink-3);}
  .cost-tbl .plain{min-width:260px;}
  .cost-note{font-size:14px;line-height:1.6;color:var(--ink-3);margin-top:14px;max-width:820px;}
`

export default function AtsCostPage() {
  const url = `${SITE}${PATH}`
  const ld = graph(
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      name: 'How much does an applicant tracking system cost?',
      dateModified: atsAsOfDate,
      author: { '@id': `${SITE}/#person` },
      publisher: { '@id': `${SITE}/#organization` },
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a, url } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'For hiring teams', item: `${SITE}/for-hiring-teams` },
        { '@type': 'ListItem', position: 3, name: 'What an ATS costs', item: url },
      ],
    },
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + css }} />
      <JsonLd data={ld} />
      <SiteNav active="hiring" />

      <header className="ph">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / <a href="/for-hiring-teams">For hiring teams</a> / What an ATS costs
          </p>
          <h1 className="display"><KeepLast text="How much does an applicant tracking system cost?" size={44} ls={-0.03} /></h1>
          <p className="cost-answer">{keepLast(ANSWER)}</p>
          <p className="dateline">
            Prices from each company&rsquo;s own pricing page, checked {CHECKED}. Nobody pays to be on this page.
          </p>
        </div>
      </header>

      <section className="wrap sec-tight" id="prices" aria-labelledby="prices-h">
        <h2 id="prices-h"><KeepLast text="Every price we could find" /></h2>
        <p className="lead">{keepLast('Cheapest year first. The ones that hide their price are at the bottom, because you can’t budget for a number you can’t see.')}</p>
        <div className="tscroll">
          <table className="ledger cost-tbl">
            <thead>
              <tr>
                <th>System</th>
                <th>What they charge</th>
                <th className="num">A year at that price</th>
                <th>Free plan</th>
                <th>Built for</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name}>
                  <td>
                    <a href={r.href}>{r.name}</a>
                  </td>
                  <td className="plain">{r.price ? r.plain : <span className="muted">No price published. Ask sales.</span>}</td>
                  <td className="num tscore">
                    {r.price ? (
                      <>
                        {money(r.price.perYear, r.price.currency)}
                        {r.price.perUser ? ' a user' : ''}
                      </>
                    ) : (
                      <span className="muted">Unknown</span>
                    )}
                  </td>
                  <td>{r.free ? 'Yes' : 'No'}</td>
                  <td>{r.tier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="cost-note">
          {keepLast(
            `A year is the published price times twelve, before tax. Small teams make under 20 hires a year, growing teams 20 to 50, scaling teams more than 50.`,
          )}{' '}
          <a className="tl" href="/guides/best-ats-for-small-teams">
            See them ranked by team size
          </a>
          .
        </p>
      </section>

      <section className="wrap sec" id="what-changes-the-price">
        <h2><KeepLast text="What actually changes the price" /></h2>
        <div className="rows">
          {perUser.length > 0 && (
            <div className="row">
              <span className="row-title">Per user or flat</span>
              <p>{keepLast(PER_USER_ANSWER)}</p>
            </div>
          )}
          <div className="row">
            <span className="row-title">The fine print on the plan</span>
            <p>
              {keepLast(
                'A lot of these prices only hold up to a certain company size or number of open jobs. Read what the plan covers before you budget, not after the invoice shows up.',
              )}
            </p>
          </div>
          <div className="row">
            <span className="row-title">Paying monthly</span>
            <p>{keepLast('Most published prices assume you pay for the year up front. Month to month usually costs more, so ask for both numbers.')}</p>
          </div>
        </div>
      </section>

      <RepveraNote side="hiring" page="ats-cost" line={REPVERA_BESIDE_ATS} />

      <section className="wrap sec" id="faq" aria-labelledby="faq-h">
        <h2 id="faq-h"><KeepLast text="Questions people ask" /></h2>
        <div className="faq">
          {FAQS.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{keepLast(f.q)}</summary>
              <p>{keepLast(f.a)}</p>
            </details>
          ))}
        </div>
      </section>

      <NextStep side="hiring" line="Know your budget? Now pick the one that fits your team." button="Help me choose" href="/what-should-i-use?side=hiring#questions" />
      <SiteFooter />
    </>
  )
}
