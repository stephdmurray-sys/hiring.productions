import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { SourcingBoard, sourcingBoardCss } from '@/app/(rebrand)/_components/sourcing-board'
import { NextStep } from '@/app/(rebrand)/_components/next-step'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { moneyCss } from '@/lib/money'
import { keepLast } from '@/lib/site-line'
import { formatDate, hiringPick } from '@/lib/evidence'
import { sourcingAsOf, sourcingRanked } from '@/lib/evidence/sourcing'

/**
 * What sourcing tools cost (Stephanie, Dec 5, 2026: "we need to do a pricing page, what you'll pay
 * for a month, or a year ... easy on the user's eyes and they shouldn't have to scroll to figure
 * things out"). One table: every rated sourcing tool, what one recruiter pays for a month and for a
 * year, the free option, and the score. The same table is the answer to "We need to find people who
 * aren't applying" on /what-should-i-use. Prices live in lib/scorecards/sourcing-tools.json.
 */

const PATH = '/guides/sourcing-tool-prices'
const DEK = 'What one recruiter pays for a month or a year, for every sourcing tool we rate, read on each company’s own pricing page.'

const HOW = [
  'For a month is the cheapest way to pay for one month. Yearly only means the company doesn’t sell a single month.',
  'For a year is the cheapest way to pay for twelve months.',
  'Quote means the company prices by quote. Not listed means its pricing page doesn’t show a price. Tap a tool for its pricing page and the date we read it.',
]

const css = `
  .ph.ph-answer{padding:clamp(28px,4vw,48px) 0 clamp(28px,3.5vw,44px);}
  .ph-answer .dateline{margin-top:20px;}
  .sp-note{margin:0;font-size:17px;line-height:1.5;color:var(--ink-2);max-width:820px;}
  .sp-board{padding-top:28px;}
  .sp-in{max-width:880px;}
  .sp-how{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:16px;max-width:720px;}
  .sp-how li{font-size:18px;line-height:1.55;color:var(--ink);text-wrap:pretty;}
`

export const metadata: Metadata = {
  title: 'What Does a Sourcing Tool Cost? Prices for a Month or a Year',
  description: DEK,
  alternates: { canonical: PATH },
}

export default function Page() {
  const rows = sourcingRanked()
  const url = `${SITE}${PATH}`
  const ld = graph(
    {
      '@type': 'ItemList',
      '@id': `${url}#list`,
      name: 'What does a sourcing tool cost?',
      description: DEK,
      url,
      dateModified: sourcingAsOf,
      itemListElement: rows.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `https://${t.domain}` })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/guides` },
        { '@type': 'ListItem', position: 3, name: 'What does a sourcing tool cost?', item: url },
      ],
    },
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + moneyCss + sourcingBoardCss + css }} />
      <JsonLd data={ld} />
      <SiteNav active="hiring" side="hiring" />

      <header className="ph ph-answer">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / <a href="/guides">Guides</a> / What does a sourcing tool cost?
          </p>
          <h1 className="display">What does a sourcing tool&nbsp;cost?</h1>
          <p className="dateline">Prices checked {formatDate(sourcingAsOf)}. Nobody pays to be featured.</p>
        </div>
      </header>

      <section className="wrap sp-board" aria-label="Sourcing tool prices">
        <div className="sp-in">
        <p className="sp-note">{keepLast(`${DEK} Ranked by score. Stephanie’s face marks her pick, which never changes a score.`)}</p>
        <SourcingBoard rows={rows} pickId={hiringPick.id} />
        </div>
      </section>

      <section className="wrap sec" id="how">
        <h2>How we price</h2>
        <ul className="sp-how">
          {HOW.map((h) => (
            <li key={h}>{keepLast(h)}</li>
          ))}
        </ul>
      </section>

      <NextStep side="hiring" line="Not sure sourcing is the fix? Tell us what’s going wrong and get the tool that fits." button="Find the right tool" href="/what-should-i-use?side=hiring" />
      <SiteFooter />
    </>
  )
}
