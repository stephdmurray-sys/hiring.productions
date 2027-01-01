import type { Metadata } from 'next'
import { JsonLd, graph, resumeRankingLd, atsRankingLd } from '@/app/(rebrand)/_components/structured'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { Logo, PUBLISHER_DOMAINS } from '@/app/(rebrand)/_components/logo'
import { boardCss } from '@/app/(rebrand)/_components/scoreboard'
import { ScoreBoard, ScoreBoards, ScoreTicker, scoreCardsCss } from '@/app/(rebrand)/_components/score-cards'
import { retroCss } from '@/app/(rebrand)/_components/retro'
import { atsAsOf, atsTools, hiringBoard, money, seekerBoard, shortDate } from '@/app/(rebrand)/_components/data'
import { listReason, benchmarks, formatMonth, guide, latestCheck, resumeTools, risingPick, atsLeaders } from '@/lib/evidence'
import { homeCss } from './home-css'
import { freeToolsCss } from '@/app/(rebrand)/_components/free-tools'
import { HomeTop, homeTopCss } from '@/app/(rebrand)/_components/home-top'
import { FollowStephanie, followStephanieCss } from '@/app/(rebrand)/_components/follow-stephanie'
import { FollowBand, followBandCss } from '@/app/(rebrand)/_components/follow'
import { FrontRowBand, frontRowBandCss } from '@/app/(rebrand)/_components/front-row-band'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'
import { TrackedLink } from '@/app/(rebrand)/_components/picker-track'
import { REPVERA_SIDES, repveraLink } from '@/lib/repvera'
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

/** Each board shows its number one and the next three, so both sides line up row for row. */
const ON_HOME = 4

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
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + boardCss + scoreCardsCss + homeCss + retroCss + freeToolsCss + homeTopCss + followStephanieCss + followBandCss + frontRowBandCss }} />
      <JsonLd data={graph(resumeRankingLd(), atsRankingLd())} />
      <SiteNav />

      {/* Stephanie picked option A, "Clapperboards" (Nov 16, 2026). Dec 4, 2026: the page was cut from ten
          sections to six (she found it too long). Gone: Now playing, What should I use? (the clapperboard
          buttons open the same picker), the free tools band (Where are you stuck? now holds the questions
          each side searches for most, with one button to all of them) and The guides (they're in the nav). */}
      <HomeTop />

      <section className="sb-stage" id="scoreboard">
        <ScoreTicker
          groups={[
            { side: 'seekers', label: 'Resume tools', rows: seekerBoard() },
            { side: 'hiring', label: 'Applicant tracking', rows: hiringBoard() },
          ]}
        />
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>
                <KeepLast text="This month’s scoreboard" />
              </h2>
              <p className="lead">Open any tool for the full review.</p>
            </div>
          </div>
          <ScoreBoards>
            <ScoreBoard
              side="seekers"
              label="For job seekers"
              title="Resume builders and checkers"
              checked={`Checked ${shortDate(checked)}`}
              rows={seekerBoard()
                .slice(0, ON_HOME)
                .map((r) => ({ ...r, tag: TAGS[r.id] }))}
              foot={
                <>
                  <span>
                    {resumeIo.name} costs <b>{money(resumeIo.yearCost!.amount)}</b> a year if you forget to&nbsp;cancel.
                  </span>
                  <a className="tl" href="/guides/best-resume-tools#cost">
                    What will your search cost? <span className="arr">&rarr;</span>
                  </a>
                </>
              }
            />
            <ScoreBoard
              side="hiring"
              label="For hiring teams"
              title="Applicant tracking systems"
              checked={`Data as of ${shortDate(atsAsOf)}`}
              rows={hiringBoard(ON_HOME).map((r) => ({ ...r, tag: ATS_TAGS[r.id] }))}
              foot={
                <>
                  <span>
                    The top {ON_HOME} of {atsTools.length}. Next check: {formatMonth(guide.nextCheck)}.
                  </span>
                  <a className="tl" href="/guides/best-ats-for-small-teams">
                    All {atsTools.length}, ranked by team size <span className="arr">&rarr;</span>
                  </a>
                </>
              }
            />
          </ScoreBoards>
        </div>
      </section>

      {/* Added Dec 29, 2026: Stephanie wants Who to follow to be a key part of the site. */}
      <FollowBand />

      {/* Added Dec 31, 2026: Stephanie asked how to find The Front Row from here, and the footer was the only way. */}
      <FrontRowBand />

      <section className="band" id="lists" style={{ marginTop: 'clamp(96px,11vw,140px)' }}>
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
                  <span className="pub-say">{keepLast(l.label)}</span>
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
            <ul className="who-rv">
              {(['seekers', 'hiring'] as const).map((side) => (
                <li key={side}>
                  <TrackedLink href={repveraLink(`home-${side}`, REPVERA_SIDES[side].path)} className={`who-rv-a who-rv-${side}`} event="repvera_profile_click" side={side} page={`home-${side}`} newTab>
                    <span>
                      <b>{side === 'seekers' ? 'Job seekers' : 'Hiring teams'}</b>
                      <span>{keepLast(REPVERA_SIDES[side].line)}</span>
                    </span>
                    <span className="arr" aria-hidden="true">&#8599;</span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
            <a className="tl tl-strong" href="/about/stephanie">
              More about Stephanie <span className="arr">&rarr;</span>
            </a>
          </div>
          <FollowStephanie />
        </div>
      </section>

      {/* Good on Paper, Stephanie's newsletter (Dec 30, 2026), is the page's first goal, so it gets the closing moment (Dec 5, 2026): one card,
          the heading on the indigo to coral gradient and the form on white beside it. */}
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

      <SiteFooter />
    </>
  )
}
