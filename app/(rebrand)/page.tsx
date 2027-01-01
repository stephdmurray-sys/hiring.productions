import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { tapeCss } from '@/app/(rebrand)/_components/tape'
import { retroCss } from '@/app/(rebrand)/_components/retro'
import { benchmarks } from '@/lib/evidence'
import { homeCss } from './home-css'
import { freeToolsCss } from '@/app/(rebrand)/_components/free-tools'
import { HomeTop, homeTopCss } from '@/app/(rebrand)/_components/home-top'
import { FollowStephanie, followStephanieCss } from '@/app/(rebrand)/_components/follow-stephanie'
import { FollowBand, followBandCss } from '@/app/(rebrand)/_components/follow'
import { FrontRowBand, ToolBand, frontRowBandCss } from '@/app/(rebrand)/_components/front-row-band'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'
import { TrackedLink } from '@/app/(rebrand)/_components/picker-track'
import { REPVERA_SIDES, repveraLink } from '@/lib/repvera'
import { voicearooLink } from '@/lib/voicearoo'
import { keepLast } from '@/lib/site-line'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  // The brand leads the title so a search for the name finds the homepage.
  // "Hiring Productions" alone collides with film and TV crew jobs, so the
  // rest of the title ties the name to hiring tools. absolute: skips the
  // "| hiring.productions" template so the name isn't said twice.
  title: { absolute: 'hiring.productions | Hiring Tools Ranked for Job Seekers and Hiring Teams' },
  description:
    'hiring.productions ranks hiring tools for job seekers and hiring teams: resume builders, ATS checkers and applicant tracking systems. Every score is dated and nobody pays to be featured.',
}

export default function Home() {
  const counting = benchmarks.filter((l) => l.status === 'counts')

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + tapeCss + homeCss + retroCss + freeToolsCss + homeTopCss + followStephanieCss + followBandCss + frontRowBandCss }} />
      <SiteNav />

      {/* Stephanie picked option A, "Clapperboards" (Nov 16, 2026). Dec 4, 2026: the page was cut from ten
          sections to six (she found it too long). Gone: Now playing, What should I use? (the clapperboard
          buttons open the same picker), the free tools band (Where are you stuck? now holds the questions
          each side searches for most, with one button to all of them) and The guides (they're in the nav).
          Jan 1, 2027: This month's scoreboard and its strip of scores came off (too long for the homepage). Every score is on
          /reviews and in the two guides that the first question on each side opens. */}
      <HomeTop />

      {/* Jan 1, 2027: moved up from the bottom and cut to one short row (Stephanie: "I don't want this to be about me but I
          know I need to be a part of it"). What's left is who she is, the two doors to RepVera and where to follow her. */}
      <section className="wrap sec" id="who-makes-this">
        <div className="who">
          <div>
            <h2>Who makes this</h2>
            <p>
              I&rsquo;m <a href="/about/stephanie">Stephanie Murray</a>. I&rsquo;ve spent nearly 20 years in talent acquisition, most of it on the hiring side.
              I also built{' '}
              <TrackedLink href={repveraLink('home')} event="repvera_profile_click" page="home" newTab>
                RepVera
              </TrackedLink>{' '}
              and{' '}
              <TrackedLink href={voicearooLink('home')} event="voicearoo_click" side="hiring" page="home" newTab>
                VoiceaRoo
              </TrackedLink>
              , so I don&rsquo;t score either&nbsp;one.
            </p>
            <ul className="who-rv">
              {(['seekers', 'hiring'] as const).map((side) => (
                <li key={side}>
                  <TrackedLink href={repveraLink(`home-${side}`, REPVERA_SIDES[side].path)} className={`who-rv-a who-rv-${side}`} event="repvera_profile_click" side={side} page={`home-${side}`} newTab>
                    <span>
                      <b>{side === 'seekers' ? 'RepVera for job seekers' : 'RepVera for hiring teams'}</b>
                      <span>{keepLast(REPVERA_SIDES[side].line)}</span>
                    </span>
                    <span className="arr" aria-hidden="true">&#8599;</span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
          <FollowStephanie small />
        </div>
      </section>

      {/* Good on Paper, Stephanie's newsletter (Dec 30, 2026): one card, the heading on the indigo to coral gradient and the
          form on white beside it. Right after Stephanie, so people meet her and then get asked for an email. */}
      <section className="wrap sec" id="signup">
        <div className="sg">
          <div className="sg-main">
            <h2><KeepLast text="Good on Paper, in your inbox" inset={94} /></h2>
            <p>Stephanie&rsquo;s newsletter on careers, hiring, and what it&rsquo;s really like to work with people. Every other week, by&nbsp;email.</p>
          </div>
          <div className="sg-form">
            <EvidenceSignup />
          </div>
        </div>
      </section>

      {/* Added Dec 31, 2026: Stephanie asked how to find The Front Row from here, and the footer was the only way.
          Jan 1, 2027: above Who to follow, so her own program comes before links to other people and the page isn't three white sections in a row. */}
      <FrontRowBand />
      <ToolBand />

      {/* Added Dec 29, 2026: Stephanie wants Who to follow to be a key part of the site. */}
      <FollowBand />

      {/* Jan 1, 2027: cut to its point. The six list cards are on the page the link opens. */}
      <section className="band" id="lists">
        <div className="wrap band-row">
          <h2>We check the other lists so you don&rsquo;t have to</h2>
          <div>
            <p>
              We read {benchmarks.length} &ldquo;best resume tool&rdquo; lists every month. {counting.length === 1
                ? 'Only 1 counts: it’s current, it says how it tested, and its publisher doesn’t sell what it\u00a0ranks.'
                : `Only ${counting.length} count: they’re current, they say how they tested, and their publishers don’t sell what they\u00a0rank.`}
            </p>
            <a className="tl tl-strong" href="/is-this-list-paid-for">
              See all {benchmarks.length} lists <span className="arr">&rarr;</span>
            </a>
            <a className="tl tl-strong" href="/reviews">
              See our scores <span className="arr">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
