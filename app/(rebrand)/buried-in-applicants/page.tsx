import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { StepHead, toolPageCss } from '@/app/(rebrand)/_components/tool-hero'
import { Dots, Zigzag } from '@/app/(rebrand)/_components/retro'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'
import { RepveraNote } from '@/app/(rebrand)/_components/repvera-note'
import { NextStep } from '@/app/(rebrand)/_components/next-step'
import { keepLast } from '@/lib/site-line'
import { formatDate } from '@/lib/evidence'
import { recFramework, recommend, situations } from '@/lib/evidence/recommend'
import { MYTH, SILENT } from '@/lib/evidence/ats-explainer'
import { AskSheet, GoodSheet, KeepSheets, NoSheets, QuestionsSheet, RulesSheet, ScoreSheet, SheetProvider } from './sheets'
import { css } from './css'

/**
 * "We're buried in applicants", worked through start to finish: six steps in order, each with a sheet to copy.
 * Every number comes from recommend.json or ats-explainer.ts, where it has its source.
 *
 * PREVIEW ONLY (Dec 29, 2026). The yellow boxes hold places for Stephanie's own words and video. Until they're
 * filled and she says to put it live, the page is a 404 on the live site, is not in the sitemap, and nothing links to it.
 * Going live means: fill or remove every <Slot>, drop the guard and the robots line, then add it to the sitemap,
 * the hiring hub and the picker's answer.
 */

export const metadata: Metadata = {
  title: 'Buried in Applicants? Six Steps to Get Through Them, With a Sheet for Each',
  description: 'What to do when too many people apply: agree on what good looks like, check your own rules, ask two questions, score everyone the same way, and say no clearly.',
  alternates: { canonical: '/buried-in-applicants' },
  robots: { index: false, follow: false },
}

const STEPS = [
  'Agree on what good looks like.',
  'Check who your own rules turned away.',
  'Ask two questions only someone who’s done the job can answer.',
  'Score every application the same way.',
  'See what your shortlist is like to work with.',
  'Give everyone else a clear no.',
]

type Src = { source: string; url: string }

function Sources({ items }: { items: Src[] }) {
  return (
    <p className="ba-src">
      {items.length > 1 ? 'Sources: ' : 'Source: '}
      {items.map((s, i) => (
        <span key={s.url}>
          {i > 0 && '; '}
          <a href={s.url} rel="nofollow noopener" target="_blank">
            {keepLast(s.source)}
          </a>
        </span>
      ))}
    </p>
  )
}

/** A place held for Stephanie's own words. Preview only. */
function Slot({ what, ask }: { what: string; ask: string }) {
  return (
    <div className="ba-slot">
      <b>{what}</b>
      <p>{keepLast(ask)}</p>
    </div>
  )
}

const otherSide = (id: string) => recFramework.hiring.problems.find((p) => p.id === id)!.otherSide

export default function Page() {
  if (process.env.VERCEL_ENV === 'production') notFound()

  const volume = otherSide('too-many-applicants')
  const longApps = otherSide('spreadsheets')
  const hidden = recFramework.seekers.problems.find((p) => p.id === 'no-callbacks')!.otherSide
  const answer = recommend(situations().find((s) => s.slug === 'too-many-applicants')!.ask)
  const pick = answer.pick

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + toolPageCss + css }} />
      <div className="demo-note">
        <div className="wrap">
          <b>This is a preview.</b> The yellow boxes are where your words and your video go, and they won’t be on the live&nbsp;page.
        </div>
      </div>
      <SiteNav active="hiring" />

      <main className="ba">
        <header className="sl-hero sl-hero-hiring">
          <div className="wrap sl-hero-in ba-hero">
            <div>
              <p className="crumbs">
                <a href="/">Home</a> / <a href="/for-hiring-teams">For hiring teams</a> / Buried in applicants
              </p>
              <h1 className="display">
                <KeepLast text="Buried in applicants?" size={44} ls={-0.03} />
              </h1>
              <p className="dek">{keepLast('Do these six things in order. Each one has a sheet to copy, and you can start with the stack of applicants you already have.')}</p>
              <p className="dateline">Free, no sign-up. What you type stays in your&nbsp;browser.</p>
            </div>
            <div className="ba-toc-box">
              <Dots />
              <Zigzag />
              <nav className="ba-toc" aria-label="The six steps">
                <ol>
                  {STEPS.map((t, i) => (
                    <li key={t}>
                      <a href={`#step-${i + 1}`}>
                        <span className="ba-toc-n" aria-hidden="true">
                          {i + 1}
                        </span>
                        <span>{keepLast(t.replace(/\.$/, ''))}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>
        </header>

        <SheetProvider>
          <section className="wrap sec-tight" id="video" aria-label="Video from Stephanie">
            <div className="ba-video">
              <Slot
                what="Your video goes here"
                ask="Two minutes or less. Tell them about a time you were buried in applicants, what the mess looked like, and which of these six steps you’d do first."
              />
            </div>
          </section>

          <section className="wrap sec" id="step-1">
            <StepHead n={1} title={STEPS[0]} sub="Get the hiring manager on a call before you open another application. If you two want different people, reading faster won’t help." />
            <Slot what="Your words go here" ask="How do you get a hiring manager to tell you what good looks like? The question you always ask them would be perfect." />
            <GoodSheet />
          </section>

          <section className="wrap sec" id="step-2">
            <StepHead n={2} title={STEPS[1]} sub="An automatic no usually comes from a rule your own team set up, and some of those rules turn away people you’d hire." />
            <Slot what="Your words go here" ask="Tell them about a screening rule you’ve seen turn away someone good." />
            <RulesSheet />
            <p className="ba-more">
              {keepLast('88% of employers agreed that qualified candidates get screened out for not matching a job description exactly.')}{' '}
              <a className="tl" href="/how-ats-actually-works#hiring">
                See how the screening&nbsp;works
              </a>
            </p>
            <Sources items={[{ source: 'Harvard Business School and Accenture, 2021, reported by HR Dive', url: hidden.url }, { source: 'Greenhouse, What really happens after you apply, January 2025', url: MYTH.rules.url }]} />
          </section>

          <section className="wrap sec" id="step-3">
            <StepHead n={3} title={STEPS[2]} sub="Put them on the application, and email them to anyone who already applied and looks close. Stop at two, because long applications make people quit." />
            <Slot what="Your words go here" ask="Your two favorite application questions, and what a great answer sounds like." />
            <QuestionsSheet />
            <p className="ba-more">{keepLast('Some answers will come from AI. Look for details only someone who did the work would know, and ask about that same answer on the first call.')}</p>
            <Sources items={[{ source: 'CareerBuilder study, reported by SHRM: 60% of job seekers had quit an application because it was too long or complex', url: longApps.url }]} />
          </section>

          <section className="wrap sec" id="step-4">
            <StepHead n={4} title={STEPS[3]} sub="Your must haves from step 1 are already in here. Score everyone before anybody compares notes, then talk to the highest totals first." />
            <Slot what="Your words go here" ask="When 20 people look good on paper and you can only talk to 5, how do you choose?" />
            <ScoreSheet />
            {pick?.cost && (
              <div className="ba-tool no-print">
                <p>
                  <b>Too many for a spreadsheet?</b>{' '}
                  {keepLast(
                    `An applicant tracking system keeps every person in a stage so nobody gets lost. For a small team, ${pick.name} is our top pick at about $${pick.cost.total.toLocaleString('en-US')} a year for 3 users, checked ${formatDate(answer.checked)}.`,
                  )}
                </p>
                <a className="tl tl-strong" href="/what-should-i-use?side=hiring&problem=too-many-applicants#questions">
                  Find the one that fits your&nbsp;team
                </a>
              </div>
            )}
          </section>

          <section className="wrap sec" id="step-5">
            <StepHead n={5} title={STEPS[4]} sub="Do this before the first interview, and ask everyone on the shortlist. Nobody loses points for not having something ready." />
            <AskSheet />
          </section>

          <RepveraNote side="hiring" page="buried-in-applicants" line="You can ask your shortlist for their RepVera, too." />

          <section className="wrap sec" id="step-6">
            <StepHead n={6} title={STEPS[5]} sub="Of every 1,000 applications, 5 end in a hire. Everyone else should hear from you too, as soon as you know." />
            <Slot what="Your words go here" ask="How do you tell someone no in a way you’d want to hear it?" />
            <NoSheets />
            <p className="ba-more">{keepLast('Want to tell them why? Ask whoever handles legal at your company first, because the usual legal advice is to keep it general. If they’re fine with it, name one thing the job needs and don’t compare them to anyone else.')}</p>
            <p className="ba-more">{keepLast('Turn on the rejection email for people your rules turn away as well. In Workable, for example, they don’t know they were turned away.')}</p>
            <Sources
              items={[
                volume,
                { source: 'FindLaw, 5 legal tips for rejection letters, updated March 2019', url: 'https://www.findlaw.com/legalblogs/small-business/5-legal-tips-for-rejection-letters-emails/' },
                { source: 'Workable Help', url: SILENT.url },
              ]}
            />
          </section>

          <section className="wrap sec no-print" id="keep">
            <h2>
              <KeepLast text="Take the sheets with you." />
            </h2>
            <p className="lead">{keepLast('They print with whatever you’ve typed in them.')}</p>
            <KeepSheets />
          </section>
        </SheetProvider>
      </main>

      <NextStep side="hiring" line="Got your shortlist? Ask all of them the same questions." button="Build a scorecard" href="/interview-scorecard" />
      <SiteFooter />
    </>
  )
}
