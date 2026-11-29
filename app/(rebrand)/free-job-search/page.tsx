import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { shortListCss } from '@/app/(rebrand)/_components/short-list'
import { ToolHero, StepHead, FreeCards, toolPageCss, freeSearchCss } from '@/app/(rebrand)/_components/tool-hero'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { Logo } from '@/app/(rebrand)/_components/logo'
import { Dots } from '@/app/(rebrand)/_components/retro'
import { keepLast } from '@/lib/site-line'
import { moneyLine } from '@/lib/money'
import { formatDate, latestCheck, resumeTools, risingPick } from '@/lib/evidence'
import { recFramework } from '@/lib/evidence/recommend'
import { FREE_TOOLS } from '@/lib/evidence/kit'
import { PROOF, REPVERA_ANSWER } from '@/lib/evidence/guided'
import { REPVERA_EXAMPLE, REPVERA_FREE } from '@/lib/repvera-example'
import { RepveraFill } from '@/app/(rebrand)/_components/repvera-fill'
import { repveraFillCss } from '@/app/(rebrand)/_components/repvera-fill-css'
import { TrackedLink } from '@/app/(rebrand)/_components/picker-track'

/**
 * The $0 job search (Stephanie approved, Nov 15, 2026): every resume tool we
 * rate that has a real free version (not a trial), what free gets you, and the
 * free tools on this site. Everything comes from the same data as the
 * rankings (resume-guide.json), so it changes when the monthly check does.
 */

const RV = REPVERA_ANSWER.seekers
const RV_START = 'https://www.repvera.com/?utm_source=hiring.productions&utm_medium=referral&utm_campaign=free_job_search'

export const metadata: Metadata = {
  title: 'The $0 Job Search: Resume Tools With a Real Free Version, and What Free Gets You',
  description:
    'The resume builders, checkers and job trackers we rate that have a free version you can keep using, what each free plan includes, and the free tools on hiring.productions.',
  alternates: { canonical: '/free-job-search' },
}

const caps = recFramework.seekers.capabilities as unknown as Record<string, string[]>
const KIND: [string, string][] = [
  ['checker', 'checker'],
  ['builder', 'builder'],
  ['tracker', 'job tracker'],
]
function kindOf(id: string): string {
  const k = KIND.filter(([c]) => caps[c]?.includes(id)).map(([, w]) => w)
  const s = k.length < 3 ? k.join(' and ') : `${k.slice(0, -1).join(', ')} and ${k[k.length - 1]}`
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** "Yes. The free plan gives you X. Pro is $60 a year." becomes free: "The free plan gives you X." and upgrade: "Pro is $60 a year." */
function split(answer: string): { free: string; upgrade: string } {
  const sentences = answer.replace(/^Yes[.,]\s*(with\s+)?/i, '').split(/(?<=\.)\s+/)
  const free = sentences.filter((x) => !x.includes('$')).join(' ')
  const upgrade = sentences.filter((x) => x.includes('$')).join(' ')
  return { free: free.charAt(0).toUpperCase() + free.slice(1), upgrade }
}

export default function Page() {
  const free = resumeTools()
    .all.filter((t) => t.freeLevel === 'full' && t.overall !== null)
    .sort((a, b) => (b.overall ?? 0) - (a.overall ?? 0))
  const checked = latestCheck()
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + shortListCss + toolPageCss + freeSearchCss + repveraFillCss + fjRvCss }} />
      <SiteNav active="seekers" />
      <ToolHero
        side="seekers"
        crumbs={
          <>
            <a href="/">Home</a> / <a href="/for-job-seekers">For job seekers</a> / The $0 job search
          </>
        }
        sticker="No trial clock"
        title="The $0 job search"
        dek={`${free.length} of the resume tools we rate have a free version you can keep using. Here’s what each one gives you for free, plus the free tools on this site.`}
        dateline={`Free plans checked ${formatDate(checked)}`}
      />

      <section className="wrap sec sl-sec sl-sec-seekers" id="free-tools">
        <StepHead title="Resume tools with a real free version" sub="Ranked by score, the same scores as our rankings." />
        <div className={`sl-tools sl-tools-n${free.length}`}>
          {free.map((t) => {
            const { free: f, upgrade } = split(t.freeAnswer)
            const pick = risingPick.tool === t.id
            return (
              <div className="sl-tool sl-tool-seekers" key={t.id}>
                <div className="sl-top">
                  <Logo domain={t.domain} name={t.name} size={52} />
                  <div>
                    <span className="sl-kind">{kindOf(t.id)}</span>
                    <h3 className="sl-name">{t.name}</h3>
                  </div>
                </div>
                <p className="fj-score">
                  <span className="rec-bar" aria-hidden="true">
                    <i style={{ width: `${((t.overall ?? 0) / 5) * 100}%` }} />
                  </span>
                  {(t.overall ?? 0).toFixed(2)} out of 5
                </p>
                {pick && <span className="sl-label sl-label-seekers">{risingPick.label}</span>}
                <p className="sl-line fj-free">
                  <b>Free: </b>
                  {keepLast(f)}
                </p>
                {upgrade && <p className="fj-up">If you upgrade later: {upgrade}</p>}
                <div className="sl-act">
                  <span className="kit-go">
                    <a className="sl-go" href={`/go/${t.id}`} rel="nofollow noopener">
                      Go to {t.name} <span className="arr">&#8599;</span>
                    </a>
                    <span className="money">{moneyLine(t.id)}</span>
                  </span>
                  <a className="tl fj-review" href={`/reviews/${t.id}`}>
                    Is {t.name} worth it? <span className="arr">&rarr;</span>
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Stephanie, Nov 29, 2026: offer RepVera under the free resume tools, as a way to bring trust onto your resume. */}
      <section className="wrap sec sl-sec sl-sec-seekers" id="receipts">
        <StepHead title="Bring receipts with your resume" sub={RV.lines[0]} />
        <div className="sl-tools fj-rv">
          <div className="sl-tool sl-tool-seekers fj-rv-card">
            <div className="fj-rv-l">
              <div className="sl-top">
                <Logo domain="repvera.com" name="RepVera" size={52} />
                <div>
                  <span className="sl-kind">Proof for any job</span>
                  <h3 className="sl-name">RepVera</h3>
                </div>
              </div>
              <span className="sl-label-row">
                <span className="sl-label sl-label-seekers">{RV.label}</span>
              </span>
              <p className="sl-line">{keepLast(RV.lines[1])}</p>
              <p className="sl-line fj-free">
                <b>Free: </b>
                {keepLast(REPVERA_FREE.line)}
              </p>
            </div>
            <div className="fj-rv-r">
              <p className="sl-line fj-free">
                <b>Where it goes: </b>
                {keepLast(PROOF.where.text)}
              </p>
              <p className="sl-note">{RV.note}</p>
              <div className="sl-act fj-rv-act">
                <TrackedLink href={RV_START} className="btn btn-indigo" event="repvera_profile_click" side="seekers" newTab>
                  Start your free RepVera <span className="arr">&#8599;</span>
                </TrackedLink>
                <TrackedLink href={RV.second.url} className="tl" event="repvera_profile_click" side="seekers" newTab>
                  {RV.second.text} <span className="arr">&#8599;</span>
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
        <h3 className="fj-rv-k">{PROOF.profileK}</h3>
        <RepveraFill side="seekers" />
        <p className="fj-rv-src">
          {keepLast(`Stephanie’s own RepVera profile, as of ${REPVERA_EXAMPLE.asOf}.`)}{' '}
          <a href={REPVERA_EXAMPLE.profileUrl} rel="noopener" target="_blank">
            See the whole profile
          </a>
          . Free plan: <a href={REPVERA_FREE.src.url} rel="noopener" target="_blank">{REPVERA_FREE.src.label}</a>, {REPVERA_FREE.src.date.replace('read ', '')}.
        </p>
      </section>

      <section className="wrap sec sl-sec sl-sec-seekers" id="free-here">
        <StepHead title="Free on this site" sub="No account, no trial, and nothing you type is kept unless you ask us to email it." />
        <FreeCards items={[FREE_TOOLS.screening, FREE_TOOLS.interviewPractice, FREE_TOOLS.proofKit, FREE_TOOLS.portfolio, FREE_TOOLS.realJob, FREE_TOOLS.listCheck]} />
      </section>

      <section className="wrap sec" id="signup" style={{ paddingBottom: 'clamp(96px,11vw,150px)' }}>
        <div className="tp-signup tp-signup-seekers">
          <Dots />
          <h2>Get an email if a free plan&nbsp;changes.</h2>
          <EvidenceSignup source="free_plans" page />
        </div>
        <p className="tp-fine">Nobody pays to be featured.</p>
      </section>

      <SiteFooter />
    </>
  )
}

const fjRvCss = `
  /* A full-width rectangle (Stephanie, Nov 29, 2026: no dead space): what it is on the left, what's free and the button on the right. */
  .fj-rv{grid-template-columns:minmax(0,1fr);}
  .fj-rv-card{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,0.85fr);column-gap:clamp(28px,4vw,56px);align-items:stretch;}
  .fj-rv-r .fj-rv-act{margin-top:auto;}
  .fj-rv-l,.fj-rv-r{display:flex;flex-direction:column;gap:14px;min-width:0;}
  .fj-rv-r{padding-left:clamp(28px,4vw,56px);border-left:2px dashed var(--rule-2);}
  .fj-rv-r .sl-line{margin:0;}
  @media(max-width:760px){.fj-rv-card{grid-template-columns:minmax(0,1fr);row-gap:18px;}.fj-rv-r{padding-left:0;border-left:0;padding-top:18px;border-top:2px dashed var(--rule-2);}}
  .fj-rv-act{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;}
  .fj-rv-k{margin:56px 0 0;font-size:clamp(22px,2.4vw,26px);font-weight:900;letter-spacing:-0.01em;line-height:1.2;color:var(--ink);}
  .fj-rv-src{margin:22px 0 0;font-size:13.5px;line-height:1.5;color:var(--ink-3);}
  .fj-rv-src a{color:inherit;text-decoration:underline;text-underline-offset:3px;}
`
