import type { Metadata } from 'next'
import { PickFace } from '@/app/(rebrand)/_components/pick-face'
import { verdictFor } from '@/lib/picks'
import { keepLast } from '@/lib/site-line'
import { NextStep } from '@/app/(rebrand)/_components/next-step'
import { RepveraNote } from '@/app/(rebrand)/_components/repvera-note'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { PAYS_US, moneyLine } from '@/lib/money'
import { JsonLd, graph, resumeRankingLd, toolReviewLd } from '@/app/(rebrand)/_components/structured'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { VideoEmbed } from '@/app/(rebrand)/_components/video-embed'
import { HashOpener } from '@/app/(rebrand)/_components/hash-opener'
import { Logo as BrandLogo } from '@/app/(rebrand)/_components/logo'
import { boardCss } from '@/app/(rebrand)/_components/scoreboard'
import { CostCalculator } from '@/app/(rebrand)/_components/cost-calculator'
import { OnTheRise, risingCss } from '@/app/(rebrand)/_components/rising'
import { calcCss, videoCardCss } from '@/app/(rebrand)/_components/widgets-css'
import { calcTools } from '@/app/(rebrand)/_components/data'
import { guidePageCss } from './guide-page-css'
import { Scoreboard } from '@/app/(rebrand)/_components/scoreboard'
import { seekerRow } from '@/app/(rebrand)/_components/data'
import { PUBLISHER_DOMAINS } from '@/app/(rebrand)/_components/logo'
import { StartHere, Swash, retroCss } from '@/app/(rebrand)/_components/retro'
import { NeedPicker, type NeedAnswer } from './need-picker'
import { TrapQuiz, type QuizItem } from './trap-quiz'
import { ListWall } from './list-wall'
import {
  listReason,
  MIN_REVIEWS,
  STANCE_LABEL,
  labelInline,
  VIDEO_KIND_LABEL,
  absenceUnconfirmed,
  formatCount,
  formatDate,
  formatMonth,
  gridCell,
  guide,
  hasUnverified,
  latestCheck,
  pricesCheck,
  plansFor,
  WEIGHTS,
  resumeLists,
  resumeTools,
  risingPick,
  videos,
  type Appearance,
  type ToolEvidence,
} from '@/lib/evidence'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'

export const metadata: Metadata = {
  alternates: { canonical: '/guides/best-resume-tools' },
  title: 'The Best Resume Tools of 2026: Builders and ATS Checkers, Ranked on Real Reviews and Prices',
  description:
    'Resume builders and ATS checkers ranked on public reviews and real prices, checked every month against the other lists you are likely to read, with labeled demo videos and what a year of each tool costs.',
}

const SEGMENT_LABEL = { checker: 'Checker', builder: 'Builder' } as const
const SEGMENT_SINGULAR = { checker: 'checker', builder: 'builder' } as const

const ON_THIS_PAGE = [
  ['short', 'Scoreboard'],
  ['rankings', 'How we score'],
  ['quiz', 'Pop quiz'],
  ['cost', 'What it costs'],
  ['agree', 'Do reviewers agree?'],
  ['videos', 'Videos'],
  ['evidence', 'Every tool in detail'],
  ['faq', 'Questions'],
] as const

function Logo({ domain, name, size = 28 }: { domain: string; name: string; size?: number }) {
  return <BrandLogo domain={domain} name={name} size={size} />
}

function money(n: number) {
  return n % 1 === 0 ? `$${n}` : `$${n.toFixed(2)}`
}

function shortDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

function placement(a: Appearance) {
  if (a.position) return `#${a.position}`
  return a.list.format === 'picks' ? 'pick' : 'listed'
}

function rankLabel(t: ToolEvidence) {
  if (!t.enoughEvidence) return 'Unranked'
  return `#${t.rank} ${SEGMENT_SINGULAR[t.segment]}`
}

function Stance({ t }: { t: ToolEvidence }) {
  return <span className={`stance stance-${t.call.stance}`}>{STANCE_LABEL[t.call.stance]}</span>
}

function Bar({ label, value, places = 1 }: { label: string; value: number | null; places?: number }) {
  return (
    <div className="sbar">
      <span>{label}</span>
      <span className="sbar-track" aria-hidden="true">
        {value !== null && <i style={{ width: `${(value / 5) * 100}%` }} />}
      </span>
      <b>{value !== null ? value.toFixed(places) : 'Not yet'}</b>
    </div>
  )
}

function RankTable({ tools }: { tools: ToolEvidence[] }) {
  return (
    <div className="tscroll">
      <table className="ledger rank-table">
        <thead>
          <tr>
            <th className="num">#</th>
            <th>Tool</th>
            <th>Best for</th>
            <th>Free for real?</th>
            <th>Price</th>
            <th className="num">Overall</th>
            <th className="num">Users</th>
            <th className="num">Popularity</th>
            <th className="num">Best-of lists</th>
            <th className="num">Value</th>
          </tr>
        </thead>
        <tbody>
          {tools.map((t) => (
            <tr key={t.id}>
              <td className="num">{t.enoughEvidence ? t.rank : '–'}</td>
              <td className="tool-cell">
                <Logo domain={t.domain} name={t.name} />
                <a href={`/reviews/${t.id}`}>{t.name}</a>
              </td>
              <td>{t.bestFor}</td>
              <td>{t.freeTier}</td>
              <td>{t.pricing}</td>
              <td className="num tscore">{t.overall !== null ? t.overall.toFixed(2) : <span className="faint">Not yet&dagger;</span>}</td>
              <td className="num">{t.userScore !== null ? t.userScore.toFixed(1) : <span className="faint">Not yet&dagger;</span>}</td>
              <td className="num">{t.marketScore.toFixed(2)}</td>
              <td className="num">{t.criticsScore.toFixed(2)}</td>
              <td className="num">{t.valueScore.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function EvidenceFile({ t }: { t: ToolEvidence }) {
  const ratingsDate = t.ratings.length ? t.ratings.map((r) => r.asOf).sort().slice(-1)[0] : null
  return (
    <details className="efile" id={`evidence-${t.id}`}>
      <summary>
        <span className="ef-rank">
          {t.enoughEvidence ? `#${t.rank}` : '–'} {SEGMENT_LABEL[t.segment]}
        </span>
        <span className="ef-name">
          <Logo domain={t.domain} name={t.name} size={30} />
          {t.name}
        </span>
        <span className="ef-score">{t.overall !== null ? t.overall.toFixed(2) : 'Not yet'}</span>
        <Stance t={t} />
        <span className="ef-toggle" aria-hidden="true" />
      </summary>

      <div className="ef-body">
        <p className="ef-call">{keepLast(t.call.line)}</p>
        <div className="ef-grid">
          <div className="sbars">
            <Bar label="User" value={t.userScore} />
            <Bar label="Popularity" value={t.marketScore} places={2} />
            <Bar label="Best-of lists" value={t.criticsScore} places={2} />
            <Bar label="Value" value={t.valueScore} places={2} />
          </div>
          <dl className="facts">
            <div>
              <dt>What users say</dt>
              <dd>
                {t.enoughEvidence ? (
                  <p>
                    {t.rawUserScore?.toFixed(1)} from {formatCount(t.citableReviews)} public reviews.
                  </p>
                ) : (
                  <p>
                    Not enough reviews yet: {formatCount(t.citableReviews)} public review{t.citableReviews === 1 ? '' : 's'}, and we need{' '}
                    {MIN_REVIEWS}.
                  </p>
                )}
                <ul>
                  {t.ratings.length === 0 && <li>No public reviews found.</li>}
                  {t.ratings.map((r) => (
                    <li key={r.platform} className={r.droppedBecause ? 'faint' : undefined}>
                      {r.rating} from {formatCount(r.reviews)} on {r.platform}
                      {r.sourceStatus === 'permission-pending' && !r.droppedBecause && <span className="flag"> (permission pending)</span>}
                      {r.droppedBecause && <> (not counted: {r.droppedBecause.charAt(0).toLowerCase() + r.droppedBecause.slice(1)})</>}
                    </li>
                  ))}
                </ul>
                {ratingsDate && <p className="mono faint">Read {shortDate(ratingsDate)}</p>}
              </dd>
            </div>
            <div>
              <dt>What other reviewers rank</dt>
              <dd>
                {t.counted.length === 0 && (
                  <p>
                    {absenceUnconfirmed(t)
                      ? 'Not on the current lists we’ve checked so far. Full lists are confirmed at the next check.'
                      : 'Not named on any current list we track.'}
                  </p>
                )}
                <ul>
                  {t.counted.map((a) => (
                    <li key={a.list.id}>
                      <a className="tl" href={a.list.url} target="_blank" rel="noopener noreferrer">
                        {a.list.publication}
                      </a>{' '}
                      {placement(a)} ({a.list.edition})
                    </li>
                  ))}
                  {t.notCounted.map((a) => (
                    <li key={a.list.id} className="faint">
                      {a.list.publication} {placement(a)} (not counted: {labelInline(a.list.label)})
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>Demos</dt>
              <dd>
                <p>{t.walkthrough ? `Walked through with the vendor on ${formatDate(t.walkthrough.date)}.` : 'Our walkthrough is not booked yet.'}</p>
                <ul>
                  {t.videos.map((v) => (
                    <li key={v.youtubeId}>
                      <a className="tl" href={`https://www.youtube.com/watch?v=${v.youtubeId}`} target="_blank" rel="noopener noreferrer">
                        {v.title}
                      </a>{' '}
                      ({VIDEO_KIND_LABEL[v.kind].toLowerCase()}
                      {v.year && !v.title.includes(String(v.year)) ? `, ${v.year}` : ''})
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>What it costs</dt>
              <dd>
                <p>{keepLast(t.pricingLine)}</p>
                {t.yearCost && (
                  <p className="faint">
                    A paid year: {t.yearCost.approx ? 'about ' : ''}
                    {money(t.yearCost.amount)} ({t.yearCost.how.charAt(0).toLowerCase() + t.yearCost.how.slice(1)})
                  </p>
                )}
              </dd>
            </div>
          </dl>
        </div>

        {t.verdict && (
          <dl className="verdict">
            <div>
              <dt>Best if</dt>
              <dd>{t.verdict.bestIf}</dd>
            </div>
            <div>
              <dt>Skip it if</dt>
              <dd>{t.verdict.skipIf}</dd>
            </div>
            <div>
              <dt>What we like</dt>
              <dd>{t.verdict.like}</dd>
            </div>
            <div>
              <dt>Watch for</dt>
              <dd>{t.verdict.watch}</dd>
            </div>
          </dl>
        )}
        <p className="ef-visit">
          <a href={`/reviews/${t.id}`} className="tl tl-strong">
            Read the full {t.name} review <span className="arr">&rarr;</span>
          </a>
          <span className="faint"> &middot; </span>
          <a href={`/go/${t.id}`} className="tl">
            Visit {t.name} &#8599;
          </a>
          <span className="money">{moneyLine(t.id)}</span>
        </p>
      </div>
    </details>
  )
}

function Faq({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="faq-item">
      <summary>{q}</summary>
      <p>{children}</p>
    </details>
  )
}

export default function Page() {
  const { checkers, builders, all } = resumeTools()
  const lists = resumeLists()
  const counting = lists.filter((l) => l.status === 'counts')
  const notCounting = lists.length - counting.length
  const byId = Object.fromEntries(all.map((t) => [t.id, t]))
  const breaks = all.filter((t) => t.call.stance === 'breaks')
  const featured = videos.filter((v) => v.featured)
  const checked = latestCheck()
  const ratingPlatforms = Array.from(new Set(all.flatMap((t) => t.ratings.map((r) => r.platform))))
  const ratingsRead = all.flatMap((t) => t.ratings.map((r) => r.asOf)).sort().slice(-1)[0]
  const rising = byId[risingPick.tool]
  const teal = byId['teal']
  const kick = byId['kickresume']
  const trapTools = all.filter((t) => t.yearCost?.renewsEvery4Weeks)
  const resumeIo = byId['resume-io']
  const zety = byId['zety']
  const flowcv = byId['flowcv']
  const trialOf = (id: string) => plansFor(id).find((p) => p.trial)
  const renewalOf = (id: string) => plansFor(id).find((p) => !p.trial && p.days === 28)
  const yearLine = (t: ToolEvidence) => (t.yearCost ? `${t.yearCost.approx ? 'About ' : ''}${money(t.yearCost.amount)} for a paid year.` : '')
  const scoreNote = (t: ToolEvidence) =>
    t.enoughEvidence ? `#${t.rank} ${SEGMENT_SINGULAR[t.segment]}, from ${formatCount(t.citableReviews)} public reviews` : 'Not scored yet: too few public reviews'
  const toolAnswer = (t: ToolEvidence, cost: string) => ({
    id: t.id,
    name: t.name,
    domain: t.domain,
    score: t.overall,
    scoreNote: scoreNote(t),
    cost,
    money: moneyLine(t.id),
  })
  const needs: NeedAnswer[] = [
    {
      id: 'check',
      ask: 'Check my resume against a job post',
      href: `/reviews/${teal.id}`,
      verdict: `Use ${teal.name}.`,
      why: 'It’s our top-rated checker, and the free version actually does something useful.',
      tool: toolAnswer(teal, `Free to start. ${yearLine(teal)}`),
    },
    {
      id: 'build',
      ask: 'Build a resume that looks sharp',
      href: `/reviews/${kick.id}`,
      verdict: `Use ${kick.name}.`,
      why: `Our top-rated builder. ${guide.picks.find((p) => p.tool === kick.id)?.line ?? ''}`.trim(),
      tool: toolAnswer(kick, 'Free basic templates.'),
    },
    {
      id: 'track',
      ask: 'Keep every application in one place',
      href: `/reviews/${rising.id}`,
      verdict: `Use ${rising.name}.`,
      why: `${risingPick.line.split('. ')[0].replace(/\.$/, '')}. It’s Stephanie’s up‑and‑coming favorite.`,
      tool: toolAnswer(rising, `${risingPick.facts ? risingPick.facts.charAt(0).toUpperCase() + risingPick.facts.slice(1) + '.' : ''} ${yearLine(rising)}`.trim()),
    },
    {
      id: 'trap',
      ask: 'Not get charged every 4 weeks',
      href: '#cost',
      verdict: `Skip ${trapTools.map((t) => t.name).join(' and ')}.`,
      why: `Both hook you with a trial under ${money(Math.ceil(Math.max(...trapTools.map((t) => trialOf(t.id)?.price ?? 0))))}, then bill you every 4 weeks. That adds up to 13 charges a year, and ${resumeIo.name} hits you for ${money(renewalOf(resumeIo.id)!.price)} every time.`,
      more: { href: '#cost', label: 'See what your search costs' },
    },
  ]
  const rioTrial = trialOf(resumeIo.id)
  const rioRenew = renewalOf(resumeIo.id)
  const zTrial = trialOf(zety.id)
  const zRenew = renewalOf(zety.id)
  const quiz: QuizItem[] = [
    {
      id: 'rio',
      statement: `${resumeIo.name}’s ${money(rioTrial!.price)} trial is a one-time charge.`,
      answer: false,
      explain: `It renews at ${money(rioRenew!.price)} every 4 weeks, which works out to 13 charges a year.`,
    },
    {
      id: 'flow',
      statement: `${flowcv.name} lets you download a PDF with no watermark for free.`,
      answer: flowcv.freeLevel === 'full',
      explain: flowcv.freeAnswer.replace(/^(Yes|No)\.\s*/, ''),
    },
    {
      id: 'zety',
      statement: `${zety.name}’s free download is a PDF you can send to an employer.`,
      answer: !/\.txt/.test(zety.freeTier),
      explain: `The free download is a plain .txt file, which no employer wants. To get a PDF you need the ${money(zTrial!.price)} trial, and that renews at ${money(zRenew!.price)} every 4 weeks.`,
    },
    {
      id: 'lists',
      statement: `Most of the ${lists.length} “best resume tool” lists we read pass our source bar.`,
      answer: counting.length > lists.length / 2,
      explain: `Only ${counting.length} ${counting.length === 1 ? 'does' : 'do'}. The others are more than a year old, don’t say how they tested or how they earn, send you to their partners, or come from a company selling the very tools it ranks.`,
    },
  ]
  const wall = lists.map((l) => ({
    id: l.id,
    publication: l.publication,
    domain: PUBLISHER_DOMAINS[l.publication] ?? '',
    counts: l.status === 'counts',
    status: keepLast(l.label),
    reason: listReason(l.reason),
  }))
  const unscored = (seg: 'checker' | 'builder') => all.filter((t) => t.segment === seg && !t.enoughEvidence)
  const boardRows = (tools: ToolEvidence[]) =>
    tools
      .filter((t) => t.enoughEvidence)
      .map((t) => ({ ...seekerRow(t), tag: guide.picks.find((p) => p.tool === t.id)?.label }))

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + boardCss + risingCss + calcCss + videoCardCss + retroCss + guidePageCss }} />
      <JsonLd data={graph(resumeRankingLd(), ...all.map(toolReviewLd))} />
      <HashOpener prefix="evidence-" />
      <SiteNav active="seekers" />

      <header className="ph rh">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / <a href="/for-job-seekers">For job seekers</a> / Resume tools
          </p>
          <div className="rh-grid">
            <div className="rh-copy">
              <h1>
                The <Swash>best</Swash> resume tools of&nbsp;2026
              </h1>
              <p className="dek">
                We ranked {all.length} builders and ATS checkers on what real users say and what they cost, then checked our picks
                against the {lists.length} other lists you&rsquo;re probably already reading. We redo it every&nbsp;month.
              </p>
              <div className="rh-logos" aria-label="Every tool on this page">
                {all.map((t) => (
                  <a key={t.id} href={`#evidence-${t.id}`} aria-label={t.name} data-tip={t.overall !== null ? `${t.name} ${t.overall.toFixed(2)}` : `${t.name}: not scored yet`}>
                    <Logo domain={t.domain} name={t.name} size={44} />
                  </a>
                ))}
              </div>
              <p className="dateline">
                Lists and videos checked <span className="nw">{shortDate(checked)}</span> &middot; ratings read{' '}
                <span className="nw">{shortDate(ratingsRead)}</span> &middot; next check{' '}
                <span className="nw">{formatMonth(guide.nextCheck)}</span> &middot; <a href="/how-we-review">how we review</a>
              </p>
              <p className="disclosure">
                {PAYS_US.size === 0
                  ? 'We don’t make a dime off any link on this page right now, and nobody gets to pay their way into a ranking or a score.'
                  : 'Some links below earn us a commission, and the line under each one tells you which. Nobody gets to pay their way into a ranking or a score.'}{' '}
                <a href="/advertiser-disclosure">Full disclosure</a>
              </p>
            </div>
            <StartHere side="seekers">
              <NeedPicker answers={needs} />
            </StartHere>
          </div>
        </div>
      </header>

      {hasUnverified() && (
        <div className="demo-note">
          <div className="wrap">
            <b>Still being confirmed.</b> A list placement or video on this page was read from a search listing and is confirmed on the live
            page at the next monthly check.
          </div>
        </div>
      )}

      <nav className="toc-bar" aria-label="On this page">
        <div className="wrap">
          {ON_THIS_PAGE.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section className="wrap sec" id="short">
        <h2>
          <KeepLast text="This month’s scoreboard" />
        </h2>
        <p className="lead">Point at a tool to see what went into its score, or open it for the full&nbsp;review.</p>
        <div className="rb-boards">
          <Scoreboard
            side="seekers"
            title="ATS resume checkers"
            checked={`checked ${shortDate(ratingsRead)}`}
            rows={boardRows(checkers)}
            foot={
              unscored('checker').length > 0 ? (
                <>
                  Not scored yet:{' '}
                  {unscored('checker').map((t, i) => (
                    <span key={t.id}>
                      {i > 0 && ', '}
                      <a className="tl" href={`#evidence-${t.id}`}>
                        {t.name}
                      </a>
                    </span>
                  ))}
                  . Not enough public reviews&nbsp;yet.
                </>
              ) : undefined
            }
          />
          <Scoreboard
            side="seekers"
            title="Resume builders"
            checked={`checked ${shortDate(ratingsRead)}`}
            rows={boardRows(builders)}
            foot={
              <>
                Not scored yet:{' '}
                {unscored('builder').map((t, i) => (
                  <span key={t.id}>
                    {i > 0 && ', '}
                    <a className="tl" href={`#evidence-${t.id}`}>
                      {t.name}
                    </a>
                  </span>
                ))}
                . Not enough public reviews yet, so we show you their prices and leave the score&nbsp;blank.
              </>
            }
          />
        </div>

        <aside className="steph" aria-label={risingPick.label}>
          <div className="steph-face">
            <PickFace verdict={verdictFor(risingPick.tool)} size={88} />
          </div>
          <div className="steph-body">
            <p className="steph-label">{risingPick.label.replace(/'/g, '\u2019')}</p>
            <p className="steph-name">
              <Logo domain={rising.domain} name={rising.name} size={36} />
              {rising.name}
            </p>
            <p className="steph-line">{risingPick.line}</p>
            <p className="pick-by">
              <Image src="/stephanie.jpg" alt="" width={36} height={36} />
              <span>
                <b>
                  <a href="/about/stephanie">Stephanie Murray</a>
                </b>{' '}
                Talent Advisor, nearly 20 years experience
              </span>
            </p>
          </div>
          <div className="steph-go">
            <p className="pick-facts">
              <span className="nw">
                {rising.rawUserScore?.toFixed(1)} from {formatCount(rising.citableReviews)} ratings
              </span>{' '}
              &middot;{' '}
              <span className="nw">
                #{rising.rank} {SEGMENT_SINGULAR[rising.segment]}
              </span>
              {risingPick.facts && (
                <>
                  {' '}
                  &middot; <span className="nw">{risingPick.facts}</span>
                </>
              )}
            </p>
            <a href={`/go/${rising.id}`} className="btn btn-indigo">
              Visit {rising.name} &#8599;
            </a>
            <span className="money">{moneyLine(rising.id)}</span>
          </div>
        </aside>
      </section>

      <section className="wrap sec" id="rankings">
        <h2>How we score&nbsp;them</h2>
        <p className="lead">
          Every score has 4 parts, and you can see where each one came from and when. If a tool has fewer than {MIN_REVIEWS} public
          reviews, we don&rsquo;t score it at&nbsp;all.
        </p>
        <div className="wt" role="img" aria-label={`Users ${Math.round(WEIGHTS.user * 100)}%, popularity ${Math.round(WEIGHTS.market * 100)}%, best-of lists ${Math.round(WEIGHTS.critics * 100)}%, value ${Math.round(WEIGHTS.value * 100)}%`}>
          <span className="wt-bar" aria-hidden="true">
            <i className="k-u" style={{ flexGrow: WEIGHTS.user }} />
            <i className="k-m" style={{ flexGrow: WEIGHTS.market }} />
            <i className="k-c" style={{ flexGrow: WEIGHTS.critics }} />
            <i className="k-v" style={{ flexGrow: WEIGHTS.value }} />
          </span>
        </div>
        <dl className="wt-keys">
          <div>
            <dt>
              <i className="k-u" />
              Users <b>{Math.round(WEIGHTS.user * 100)}%</b>
            </dt>
            <dd>Star ratings from places we trust, like the app stores and the Chrome Web Store. A tool with 12 ratings doesn&rsquo;t get to beat one with&nbsp;3,000.</dd>
          </div>
          <div>
            <dt>
              <i className="k-m" />
              Popularity <b>{Math.round(WEIGHTS.market * 100)}%</b>
            </dt>
            <dd>How much traffic the site gets, how many people bother to rate it, and how fast that number is&nbsp;climbing.</dd>
          </div>
          <div>
            <dt>
              <i className="k-c" />
              Best-of lists <b>{Math.round(WEIGHTS.critics * 100)}%</b>
            </dt>
            <dd>We only count lists that are up to date, show how they tested, and don&rsquo;t sell the tools they&rsquo;re&nbsp;ranking.</dd>
          </div>
          <div>
            <dt>
              <i className="k-v" />
              Value <b>{Math.round(WEIGHTS.value * 100)}%</b>
            </dt>
            <dd>What a full paid year costs you, whether the free plan is worth anything, and whether it sneaks in a charge every 4&nbsp;weeks.</dd>
          </div>
        </dl>
        <details className="lists-details rk-fold">
          <summary>See every number in a table</summary>
        <h3 className="h3">ATS resume checkers</h3>
        <p className="sublead">Tools that read your resume the way applicant tracking software does, before a recruiter ever sees it.</p>
        <RankTable tools={checkers} />
        <h3 className="h3">Resume builders</h3>
        <p className="sublead">Where you write the thing. Read the &ldquo;Free for real?&rdquo; column first.</p>
        <RankTable tools={builders} />
        <p className="footnote">
          Ratings read {formatDate(ratingsRead)}. &dagger;Not yet: fewer than {MIN_REVIEWS} public reviews so far.{' '}
          <a href="/how-we-review">How scores work</a>
        </p>
        </details>
      </section>

      <section className="wrap sec" id="quiz">
        <h2>Can you spot the&nbsp;trap?</h2>
        <p className="lead">4 claims about the tools on this page, and a couple are trickier than they look. Every answer comes from the same dated data behind the&nbsp;scores.</p>
        <TrapQuiz items={quiz} more={{ href: '#cost', label: 'Now see what your search will cost' }} />
      </section>

      <section className="wrap sec" id="cost">
        <h2>What will your search cost?</h2>
        <p className="lead">
          That cheap price you see first is usually just the trial. Slide this to however long you think your search will take, and every
          tool re-sorts by the cheapest way to pay for it. You&rsquo;ll also see what the first year costs if you forget to cancel, which
          happens to all of&nbsp;us.
        </p>
        <div style={{ marginTop: 36 }}>
          <CostCalculator tools={calcTools()} checked={shortDate(pricesCheck())} />
        </div>
        <p className="boxnote">
          <b>If you take one thing from this page:</b> never leave a <Swash>4-week</Swash> resume trial running. Resume.io and Zety let you build your whole
          resume for free, then make you pay to download anything better than plain&nbsp;text.{' '}
          <a className="tl" href="/pricing-traps">
            Which tools keep charging you
          </a>
        </p>
      </section>

      <section className="wrap sec" id="agree">
        <h2>Do the other reviewers agree?</h2>
        <p className="lead">
          Every month we read {lists.length} other &ldquo;best resume tool&rdquo; lists so you don&rsquo;t have to. Only {counting.length}{' '}
          {counting.length === 1 ? 'of them is' : 'of them are'} good enough to count, and here&rsquo;s how they all stack up against&nbsp;ours.
        </p>
        <ListWall lists={wall} />
        <details className="lists-details rk-fold">
          <summary>See where every tool lands</summary>
        <div className="tscroll">
          <table className="ledger agree-grid">
            <thead>
              <tr>
                <th>Tool</th>
                <th>Our rank</th>
                <th className="num">Users</th>
                {counting.map((l) => (
                  <th key={l.id} className="col-list">
                    {l.publication}
                    <span className="mono">{l.edition}</span>
                  </th>
                ))}
                <th className="col-list">
                  Not counted
                  <span className="mono">{notCounting} lists</span>
                </th>
                <th>Our call</th>
              </tr>
            </thead>
            <tbody>
              {all.map((t) => (
                <tr key={t.id}>
                  <td className="tool-cell">
                    <Logo domain={t.domain} name={t.name} />
                    <a href={`#evidence-${t.id}`}>{t.name}</a>
                  </td>
                  <td className="nowrap">{rankLabel(t)}</td>
                  <td className="num nowrap">
                    {t.userScore !== null ? (
                      <>
                        <b>{t.userScore.toFixed(1)}</b> <span className="faint">({formatCount(t.citableReviews)})</span>
                      </>
                    ) : (
                      <span className="faint">too few</span>
                    )}
                  </td>
                  {counting.map((l) => {
                    const c = gridCell(t, l)
                    return (
                      <td key={l.id} className="cell">
                        {c.state === 'named' && <b>{c.label}</b>}
                        {c.state === 'unknown' && (
                          <span className="faint" title="Full list not confirmed yet">
                            ?
                          </span>
                        )}
                        {c.state === 'not-named' && <span className="faint">no</span>}
                        {c.state === 'not-covered' && <span className="faint">&middot;</span>}
                      </td>
                    )
                  })}
                  <td className="cell">
                    {t.notCounted.length > 0 ? (
                      <span title={t.notCounted.map((a) => a.list.publication).join(', ')}>{t.notCounted.length}</span>
                    ) : (
                      <span className="faint">&middot;</span>
                    )}
                  </td>
                  <td>
                    <Stance t={t} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="footnote">
          A position (#1) or &ldquo;Pick&rdquo; means the list names the tool. A question mark means we haven&rsquo;t confirmed the full list
          yet. A dot means the list doesn&rsquo;t cover that kind of tool.
        </p>
        </details>

        {breaks.length > 0 && (
          <>
            <h3 className="h3">Where we disagree with other lists</h3>
            <div className="rows">
              {breaks.map((t) => (
                <div className="row" key={t.id}>
                  <span className="row-title">
                    <Logo domain={t.domain} name={t.name} size={30} /> {t.name}
                  </span>
                  <div>
                    <p>{t.call.line}</p>
                    <a className="tl" href={`#evidence-${t.id}`}>
                      See the details
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="owner">
          <h3 className="h3">Who owns the list you&rsquo;re reading?</h3>
          <p className="lead">
            One company, BOLD, owns MyPerfectResume, LiveCareer and Zety. It also owns FlexJobs and Monster, and guess whose brands end up on
            top of their &ldquo;best resume builder&rdquo; lists? We still show you those lists, we just don&rsquo;t count&nbsp;them.
          </p>
          <p style={{ marginTop: 14 }}>
            <a className="tl" href="/is-this-list-paid-for">
              The five checks to run on any list
            </a>
          </p>
        </div>

        <details className="lists-details">
          <summary>
            All {lists.length} lists we checked, and why {notCounting} don&rsquo;t count
          </summary>
          <div className="tscroll">
            <table className="ledger">
              <thead>
                <tr>
                  <th>List</th>
                  <th>Edition</th>
                  <th>What we found</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                {lists.map((l) => (
                  <tr key={l.id}>
                    <td>
                      <b>{l.publication}</b>
                      <br />
                      <a className="tl" href={l.url} target="_blank" rel="noopener noreferrer">
                        {l.title}
                      </a>
                    </td>
                    <td className="mono">{l.edition}</td>
                    <td className="nowrap">
                      {l.status === 'counts' ? <b>{l.label}</b> : <span className="faint">{l.label}</span>}
                    </td>
                    <td>{listReason(l.reason)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="footnote">
            A list counts when the page shows an update within the last 12 months, says how the tools were tested, discloses on the page
            how it earns, and its publisher doesn&rsquo;t own what it ranks. Every list is re-checked monthly.
          </p>
        </details>
      </section>

      <section className="wrap sec" id="signup">
        <div className="g-signup">
          <div>
            <h2>Good on Paper, in your inbox</h2>
            <p className="sublead">Stephanie&rsquo;s newsletter on careers, hiring, and what it&rsquo;s really like to work with people. Every other week, by&nbsp;email.</p>
          </div>
          <EvidenceSignup />
        </div>
      </section>

      <section className="wrap sec" id="videos">
        <h2>Watch before you pay</h2>
        <p className="lead">
          Seeing a tool in action beats any review. We label every video so you know whether the company made it or an independent creator
          did, and we add new ones every&nbsp;month.
        </p>
        <div className="vid-grid">
          {featured.slice(0, 3).map((v) => {
            const t = byId[v.tool]
            return (
              <figure className="vid" key={v.youtubeId}>
                <VideoEmbed youtubeId={v.youtubeId} title={v.title} />
                <figcaption className="vid-meta">
                  <Logo domain={t.domain} name={t.name} size={36} />
                  <span>
                    <b>
                      <a href={`/reviews/${t.id}`}>{t.name}</a>
                    </b>
                    <span className="vid-title">{v.title}</span>
                    <span className={`vid-kind k-${v.kind}`}>{VIDEO_KIND_LABEL[v.kind]}</span>
                    <span className="mono faint vid-check">
                      {v.year && !v.title.includes(String(v.year)) ? `${v.year} · ` : ''}
                      {v.verified ? 'channel confirmed' : 'label from the title, channel check pending'}
                    </span>
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
        {featured.length > 3 && (
          <details className="vid-more">
            <summary>See {featured.length - 3} more videos</summary>
            <div className="vid-grid">
              {featured.slice(3).map((v) => {
                const t = byId[v.tool]
                return (
                  <figure className="vid" key={v.youtubeId}>
                    <VideoEmbed youtubeId={v.youtubeId} title={v.title} />
                    <figcaption className="vid-meta">
                      <Logo domain={t.domain} name={t.name} size={36} />
                      <span>
                        <b>
                          <a href={`/reviews/${t.id}`}>{t.name}</a>
                        </b>
                        <span className="vid-title">{v.title}</span>
                        <span className={`vid-kind k-${v.kind}`}>{VIDEO_KIND_LABEL[v.kind]}</span>
                      </span>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </details>
        )}
      </section>

      <section className="wrap sec" id="evidence">
        <h2>Every tool, in detail</h2>
        <p className="lead">Open any tool to see exactly where its numbers came from and when we checked&nbsp;them.</p>
        <div className="efiles">
          {all.map((t) => (
            <EvidenceFile key={t.id} t={t} />
          ))}
        </div>
        <ul className="refresh-log">
          {guide.refreshLog.map((entry) => (
            <li key={entry.date}>
              <span className="mono">{shortDate(entry.date)}</span> {entry.what}. {entry.how}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap narrow sec" id="faq">
        <h2>Questions job seekers ask</h2>
        <div className="faq">
          <Faq q="Are free resume builders really free?">
            Most of the time, no. The usual trick is you build for free, then hit a paywall the second you try to download something you can
            actually send. On this page, only FlowCV gives you a watermark-free PDF for nothing, and Teal and Kickresume have free tiers that
            make real documents. Everyone else charges you on the way&nbsp;out.
          </Faq>
          <Faq q="Do ATS scores mean anything?">
            Kind of. The keyword and formatting checks catch real problems, and Jobscan&rsquo;s per-job reports are useful. The score itself
            is mostly a sales move, though: you get a so-so number for free and a paid path to a better one. I&rsquo;ve recruited in a lot
            of applicant tracking systems, and not one of them graded anybody out of 100. Use the checks and ignore the&nbsp;number.
          </Faq>
          <Faq q="What should a resume tool cost?">
            For most people, $0. FlowCV plus Teal&rsquo;s free tier covers everything you need. If you&rsquo;re applying to a lot of jobs,
            $54 to $79 covers three months of the best paid tools. Anything that bills you every 4 weeks is counting on you to forget about&nbsp;it.
          </Faq>
          <Faq q="Why don't you count every “best resume builder” list?">
            Because some of the biggest ones are put out by companies that sell resume builders. If the company that owns the list also owns
            the tools at the top of it, that&rsquo;s an ad, not a review. We still show you every list we checked and tell you why it counts
            or&nbsp;doesn&rsquo;t.
          </Faq>
          <Faq q="How often does this page change?">
            Every month. In the first week we recheck every rating and every list, pull in new demo videos and save each pricing page to the
            Internet Archive. If a tool moves up or down, the details on this page tell you&nbsp;why.
          </Faq>
        </div>
      </section>

      <RepveraNote side="seekers" page="best-resume-tools" line="Once your resume’s ready, send the proof that sets you apart." />

      <NextStep side="seekers" line="Still deciding? Answer a few questions and get your best match." button="Help me choose" href="/what-should-i-use?side=seekers#questions" />
      <SiteFooter />
    </>
  )
}
