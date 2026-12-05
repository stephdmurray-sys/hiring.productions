import type { Metadata } from 'next'
import { JsonLd, graph, resumeRankingLd, atsRankingLd } from '@/app/(rebrand)/_components/structured'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { Logo, PUBLISHER_DOMAINS } from '@/app/(rebrand)/_components/logo'
import { boardCss } from '@/app/(rebrand)/_components/scoreboard'
import { ScoreCards, scoreCardsCss } from '@/app/(rebrand)/_components/score-cards'
import { retroCss } from '@/app/(rebrand)/_components/retro'
import { atsAsOf, atsTools, hiringBoard, money, seekerBoard, shortDate } from '@/app/(rebrand)/_components/data'
import { listReason, STATUS_LABEL, benchmarks, formatMonth, guide, latestCheck, resumeTools, risingPick, atsLeaders } from '@/lib/evidence'
import { homeCss } from './home-css'
import { freeToolsCss } from '@/app/(rebrand)/_components/free-tools'
import { HomeTop, homeTopCss } from '@/app/(rebrand)/_components/home-top'
import { FollowStephanie, followStephanieCss } from '@/app/(rebrand)/_components/follow-stephanie'
import { keepLastHead } from '@/lib/site-line'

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

/** The podium holds the number one tool and two columns of three beside it. */
const HIRING_ON_HOME = 7

export default function Home() {
  const { all } = resumeTools()
  const byId = Object.fromEntries(all.map((t) => [t.id, t]))
  const checked = latestCheck()
  const resumeIo = byId['resume-io']

  const SEG_LABEL: Record<string, string> = { small: 'Small teams pick', growing: 'Growing teams pick', scaling: 'Scaling teams pick' }
  const ATS_TAGS: Record<string, string> = Object.fromEntries(Object.entries(atsLeaders()).map(([seg, name]) => [name, SEG_LABEL[seg]]))
  const TAGS: Record<string, string> = Object.fromEntries([
    ...guide.picks.map((p) => [p.tool, p.label]),
    [risingPick.tool, risingPick.label],
  ])
  const counting = benchmarks.filter((l) => l.status === 'counts')
  // The band shows every list that counts and one example of each reason a list doesn't; the guide shows all of them.
  const bandLists = [...counting, ...benchmarks.filter((l, i, all) => l.status !== 'counts' && all.findIndex((x) => x.status === l.status) === i)]

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + boardCss + scoreCardsCss + homeCss + retroCss + freeToolsCss + homeTopCss + followStephanieCss }} />
      <JsonLd data={graph(resumeRankingLd(), atsRankingLd())} />
      <SiteNav />

      {/* Stephanie picked option A, "Clapperboards" (Nov 16, 2026). Dec 4, 2026: the page was cut from ten
          sections to six (she found it too long). Gone: Now playing, What should I use? (the clapperboard
          buttons open the same picker), the free tools band (Where are you stuck? now holds the questions
          each side searches for most, with one button to all of them) and The guides (they're in the nav). */}
      <HomeTop />

      <section className="wrap sec" id="scoreboard">
        <div className="sec-head">
          <div>
            <h2>This month&rsquo;s&nbsp;scoreboard</h2>
            <p className="lead">Open any tool for the full review.</p>
          </div>
        </div>
        <div className="boards">
          <input type="radio" name="board" id="b-seek" className="sr-only" defaultChecked />
          <input type="radio" name="board" id="b-hire" className="sr-only" />
          <div className="board-tabs">
            <label htmlFor="b-seek">
              <i />
              Resume tools
            </label>
            <label htmlFor="b-hire">
              <i />
              Applicant tracking
            </label>
          </div>
          <div className="p-seek">
            <ScoreCards
              side="seekers"
              title="Resume builders and checkers"
              checked={`checked ${shortDate(checked)}`}
              rows={seekerBoard().map((r) => ({ ...r, tag: TAGS[r.id] }))}
              foot={
                <>
                  {resumeIo.name} costs <b>{money(resumeIo.yearCost!.amount)}</b> a year if you forget to
                  cancel.{' '}
                  <a className="tl" href="/guides/best-resume-tools#cost">
                    What will your search cost?
                  </a>
                </>
              }
            />
          </div>
          <div className="p-hire">
            <ScoreCards
              side="hiring"
              title="Applicant tracking systems"
              checked={`data as of ${shortDate(atsAsOf)} · next check ${formatMonth(guide.nextCheck)}`}
              rows={hiringBoard(HIRING_ON_HOME).map((r) => ({ ...r, tag: ATS_TAGS[r.id] }))}
              foot={<>Top {HIRING_ON_HOME} of {atsTools.length}. <a className="tl" href="/guides/best-ats-for-small-teams">The guide ranks all of them by team size</a>: small, growing and scaling.</>}
            />
          </div>
        </div>
      </section>

      <section className="band" id="lists">
        <div className="wrap band-grid">
          <div>
            <h2>We check the other lists so you don&rsquo;t have to</h2>
            <p>
              We read {benchmarks.length} &ldquo;best resume tool&rdquo; lists every month. {counting.length === 1
                ? 'Only 1 counts: it’s current, it says how it tested, and its publisher doesn’t sell what it\u00a0ranks.'
                : `Only ${counting.length} count: they’re current, they say how they tested, and their publishers don’t sell what they\u00a0rank.`}
            </p>
            <a className="tl tl-strong" href="/is-this-list-paid-for">
              See all {benchmarks.length} lists <span className="arr">&rarr;</span>
            </a>
          </div>
          <div className="pubs">
            {bandLists.map((l) => (
              <div key={l.id} className={`pub${l.status === 'counts' ? ' counts' : ''}`} data-tip={listReason(l.reason)} tabIndex={0}>
                <Logo domain={PUBLISHER_DOMAINS[l.publication]} name={l.publication} size={64} round />
                <span>
                  <b>{l.publication}</b>
                  <span>{l.status === 'counts' ? 'Counts' : STATUS_LABEL[l.status]}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec" id="who-makes-this">
        <div className="who who-follow">
          <div>
            <h2>Who makes this</h2>
            <p>
              I&rsquo;m Stephanie Murray. I&rsquo;ve spent nearly 20 years in talent acquisition, most of it on the hiring side, picking and using
              tools like the ones on this&nbsp;site.
            </p>
            <p className="who-later">I also built RepVera. It&rsquo;s listed here, and it&rsquo;s the only tool I don&rsquo;t&nbsp;score.</p>
            <a className="tl tl-strong" href="/about/stephanie">
              More about Stephanie <span className="arr">&rarr;</span>
            </a>
          </div>
          <FollowStephanie />
        </div>
      </section>

      {/* The monthly email is the page's first goal, so it gets the closing moment (Dec 5, 2026): a
          ticket in the indigo to coral gradient, with the form on a white stub past a perforation. */}
      <section className="wrap sec" id="signup">
        <div className="ticket">
          <div className="ticket-main">
            <span className="ticket-shadow" aria-hidden="true" />
            <h2>{keepLastHead('Get an email when these rankings change')}</h2>
            <p>One email a month: the tools that moved and the prices that went&nbsp;up.</p>
          </div>
          <div className="ticket-stub">
            <span className="ticket-shadow" aria-hidden="true" />
            <span className="ticket-perf" aria-hidden="true" />
            <EvidenceSignup />
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
