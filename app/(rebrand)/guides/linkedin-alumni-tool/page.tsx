import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { ToolHero, StepHead, toolPageCss } from '@/app/(rebrand)/_components/tool-hero'
import { RepveraNote } from '@/app/(rebrand)/_components/repvera-note'
import { NextStep } from '@/app/(rebrand)/_components/next-step'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { keepLast } from '@/lib/site-line'
import { formatDate } from '@/lib/evidence'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'

/**
 * How to use the LinkedIn Alumni tool (Nov 29, 2026). This replaces the old
 * /q/how-to-use-linkedin-alumni-tool page, which still had search traffic but
 * redirected to /for-job-seekers after the rebrand. The old URL now sends
 * people here with a permanent redirect.
 *
 * The steps were checked against school career pages on Nov 29, 2026:
 * Augustana's (updated Aug 24, 2026) says the year filter is gone and to type
 * "Class of 2015" in the alumni search bar instead; Wentworth's says to pick
 * the school page, not a company page, and that Next shows more filters.
 * The old page's response-rate numbers had no source and are not carried over.
 */

const PATH = '/guides/linkedin-alumni-tool'
const CHECKED = '2026-11-29'

const DEK =
  'Every school on LinkedIn has an Alumni tab that shows where its graduates work now. Here’s how to find it, narrow it down, and write a message an alum will want to answer.'

const FIND = [
  'Search for your school on LinkedIn and open its school page. Pick the one marked as a school, not a company page with the same name.',
  'Open the Alumni tab near the top of the school page.',
  'Narrow the list with the three filters: where they live, what they do, and keywords. Click Next to see more, like where they work.',
  'To find one graduating class, type it into the alumni search bar, for example Class of 2015. LinkedIn took away the old year slider.',
]

const WHO = [
  'Someone at a company you’d like to work for, on the team you’d join or one close to it.',
  'Someone a few years ahead of you, who still remembers what your search feels like.',
  'Someone who shares one more thing with you, like a major, a club or a city.',
]

const ASK = [
  'Ask about the work first, not for a job. If the conversation goes well, ask whether they’d be open to referring you.',
  'Keep the message short enough to read on a phone.',
  'Follow up once, about a week later. If you still hear nothing, move on to the next person.',
]

const MESSAGE =
  'Hi Jordan, I’m a 2019 grad from the same school, and I saw you work on the design team at Acme. I’m applying for the product designer role there and would love ten minutes to hear what the team is like. Any time that suits you works for me.'

const css = `
  .al-list{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:22px;margin:28px 0 0;padding:0;}
  .al-list li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:start;padding:22px;background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:6px 6px 0 var(--ink);font-size:clamp(17px,1.7vw,19px);line-height:1.55;font-weight:600;color:var(--ink);text-wrap:pretty;}
  .al-list.tint li{background:var(--indigo-tint);}
  /* Four steps sit two by two, never three and one. */
  @media(min-width:760px){.al-list:has(> :nth-child(4):last-child){grid-template-columns:repeat(2,minmax(0,1fr));}}
  .al-n{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:var(--indigo);color:#fff;border:3px solid var(--ink);font-weight:900;font-size:18px;line-height:1;}
  .al-msg{max-width:760px;margin-top:28px;padding:clamp(22px,3vw,32px);background:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:8px 8px 0 var(--ink);font-size:clamp(18px,1.8vw,20px);line-height:1.6;color:var(--ink);font-weight:600;text-wrap:pretty;}
  .al-msg-k{display:block;font-size:14px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--indigo-text);margin-bottom:10px;}
`

export const metadata: Metadata = {
  title: 'How to Use the LinkedIn Alumni Tool to Find a Job',
  description: DEK,
  alternates: { canonical: PATH },
}

function Numbered({ items, tint }: { items: string[]; tint?: boolean }) {
  return (
    <ol className={tint ? 'al-list tint' : 'al-list'}>
      {items.map((s, i) => (
        <li key={s}>
          <span className="al-n" aria-hidden="true">
            {i + 1}
          </span>
          <span>{keepLast(s)}</span>
        </li>
      ))}
    </ol>
  )
}

export default function Page() {
  const url = `${SITE}${PATH}`
  const ld = graph(
    {
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: 'How to use the LinkedIn Alumni tool',
      description: DEK,
      url,
      dateModified: CHECKED,
      step: FIND.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/guides` },
        { '@type': 'ListItem', position: 3, name: 'How to use the LinkedIn Alumni tool', item: url },
      ],
    },
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + toolPageCss + css }} />
      <JsonLd data={ld} />
      <SiteNav active="seekers" />
      <ToolHero
        side="seekers"
        crumbs={
          <>
            <a href="/">Home</a> / <a href="/guides">Guides</a> / LinkedIn Alumni tool
          </>
        }
        sticker="Free guide"
        title="How to use the LinkedIn Alumni tool"
        dek={DEK}
        dateline={`Last checked ${formatDate(CHECKED)}`}
      />

      <section className="wrap sec" id="find">
        <StepHead n={1} title="Find the people" sub="It takes about two minutes, and it’s free." />
        <Numbered items={FIND} />
      </section>

      <section className="wrap sec" id="who">
        <StepHead n={2} title="Pick who to message" sub="Three or four good fits beat fifty strangers." />
        <Numbered items={WHO} tint />
      </section>

      <section className="wrap sec" id="ask">
        <StepHead n={3} title="Write a message they’ll answer" sub="Say who you are, why them, and one small ask." />
        <div className="al-msg">
          <span className="al-msg-k">A message you can copy</span>
          {keepLast(MESSAGE)}
        </div>
        <Numbered items={ASK} />
      </section>

      <section className="wrap sec" id="refer">
        <h2><KeepLast text="When an alum offers to refer you" /></h2>
        <p className="lead">
          {keepLast('A referral puts their name next to yours, so they’ll want to know what you’re like to work with. Receipts from people you’ve worked with give them something real to look at.')}
        </p>
      </section>
      <RepveraNote side="seekers" page="linkedin_alumni" line="Give them the proof to back up that referral." />

      <NextStep side="seekers" line="Before the coffee chat, practice the questions they’re likely to ask about your work." button="Practice interview questions" href="/interview-practice" />
      <SiteFooter />
    </>
  )
}
