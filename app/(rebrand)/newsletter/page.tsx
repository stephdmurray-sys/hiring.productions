import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { NEWSLETTER_NAME } from '@/lib/newsletter'

/**
 * The monthly email's own page: what's in it, how often, who writes it.
 * The signup is the same one used across the site (source newsletter_page).
 * No subscriber counts or quotes until there are real ones (CLAUDE.md).
 */

export const metadata: Metadata = {
  title: `${NEWSLETTER_NAME}: One Email a Month on What Changed in Hiring Tools`,
  description:
    'A five minute monthly email for job seekers and hiring teams: which tools moved in the ratings, which prices went up, new tools worth watching, and one thing to try for your side.',
  alternates: { canonical: '/newsletter' },
}

const css = `
  .nl-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:start;}
  .nl-parts{list-style:none;padding:0;margin:0;border-top:1px solid var(--rule);}
  .nl-parts li{padding:20px 0;border-bottom:1px solid var(--rule);}
  .nl-parts b{display:block;font-size:19px;font-weight:800;color:var(--ink);}
  .nl-parts span{display:block;margin-top:6px;color:var(--ink-2);font-size:16.5px;line-height:1.55;}
  .nl-card{border-top:1px solid var(--ink);padding-top:28px;}
  .nl-card h2{font-size:clamp(28px,3.4vw,38px);margin-bottom:10px;}
  .nl-card .sublead{margin-bottom:20px;}
  .nl-who p{color:var(--ink-2);max-width:680px;}
  @media(max-width:860px){.nl-grid{grid-template-columns:1fr;gap:32px;}}
`

const PARTS = [
  {
    name: 'What changed this month',
    text: 'After every rating, list and price is checked again: the tools that moved, the prices that went up, and new tools that started showing up on independent lists.',
  },
  {
    name: 'If you’re looking',
    text: 'One thing to try this week that helps you stand out, like finding people from your school at the company you want and what to send them.',
  },
  {
    name: 'If you’re hiring',
    text: 'One thing to try in your next interview loop, like asking every candidate the same questions and scoring them on the same scale.',
  },
  {
    name: 'Ask the other side',
    text: 'Reply to any issue with a question. When the answer helps other people, it goes in the next one, without your name. Job seekers get to ask how hiring teams decide, and hiring teams get to ask what candidates see.',
  },
]

export default function NewsletterPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + css }} />
      <SiteNav />

      <header className="ph">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / {NEWSLETTER_NAME}
          </p>
          <h1 className="display">{NEWSLETTER_NAME}</h1>
          <p className="dek">
            One email a month on what changed in the tools people use to find work and to hire, plus one thing to try for your side. It takes
            about five minutes to&nbsp;read.
          </p>
        </div>
      </header>

      <section className="wrap sec-tight">
        <div className="nl-grid">
          <div>
            <h2>What&rsquo;s in each one</h2>
            <ul className="nl-parts">
              {PARTS.map((p) => (
                <li key={p.name}>
                  <b>{p.name}</b>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="nl-card" id="signup">
            <h2>Get the next one</h2>
            <p className="sublead">It lands the first week of the month. Pick your side and you get the part for you first.</p>
            <EvidenceSignup source="newsletter_page" />
          </div>
        </div>
      </section>

      <section className="wrap sec nl-who">
        <h2>Who writes it</h2>
        <p>
          Stephanie Murray, who runs hiring.productions. Every tool in it is held to the same rules as the rest of the site: ratings come
          from public reviews, nobody pays to be in it, and RepVera, which Stephanie also built, is never ranked. See{' '}
          <a className="tl" href="/how-we-review">
            how we review
          </a>
          .
        </p>
      </section>

      <SiteFooter />
    </>
  )
}
