import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { EvidenceSignup } from '@/app/(rebrand)/_components/evidence-signup'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { keepLast } from '@/lib/site-line'
import { formatDate } from '@/lib/evidence'
import { Dots, Squiggle, Zigzag, retroCss } from '@/app/(rebrand)/_components/retro'
import { KnowList, knowCss } from '@/app/(rebrand)/_components/know-list'
import { moneyCss } from '@/lib/money'
import { JOB_CHECKS } from '@/lib/evidence/tools-to-know'
import { JOB_SIGNS, JOB_SIGNS_CHECKED } from '@/lib/evidence/job-signs'
import { JobCheck } from '@/app/(rebrand)/_components/job-check'
import { jobCheckCss } from '@/app/(rebrand)/_components/job-check-css'
import { people } from '@/lib/evidence/follow'
import { KeepLast } from '@/app/(rebrand)/_components/keep-last'

/**
 * "Is this job even real?": the job seeker side of hiring fraud. The signs are
 * Stephanie's, word for word (Nov 14, 2026). Since Dec 30, 2026 people tap the
 * signs they see and get an answer: looks fine so far, check before you reply,
 * or walk away. The signs, sources and answers are in lib/evidence/job-signs.ts.
 * The free official ways to check (BBB, LinkedIn, ICANN, state registries) came
 * Nov 16, 2026 from the value audit. RepVera stays off this page. "Follow Stacy" was
 * added Dec 30, 2026 at Stephanie's request; name, photo and link come from follow.json.
 */

const PATH = '/is-this-a-real-job'

const INTRO = 'Fake job postings and fake recruiters are everywhere right now. Tap the signs you see and get a straight answer before you send a resume or anything else.'
const LD_INTRO = 'Fake job postings and fake recruiters are everywhere right now. These are the signs to check before you send a resume or anything else.'

const REAL_CHECKS =
  'Some employers now verify your identity during hiring. A real check comes from the company or a named verification service, never costs you money, and never asks for bank details before an offer.'

const stacy = people.find((p) => p.id === 'stacy-zapar')
const stacyLinkedIn = stacy?.links.find((l) => l.label === 'LinkedIn')?.url

export const metadata: Metadata = {
  title: 'Is This Job Even Real? How to Spot a Fake Job Posting or a Fake Recruiter',
  description: INTRO,
  alternates: { canonical: PATH },
}

const css = `
  .job-hero{position:relative;overflow:hidden;background:var(--indigo);color:#fff;padding:clamp(40px,6vw,80px) 0 clamp(48px,6vw,84px);border-bottom:3px solid var(--ink);}
  .job-hero .wrap{position:relative;}
  .job-hero .crumbs,.job-hero .crumbs a,.job-hero .dek,.job-hero .dateline{color:inherit;}
  .job-hero .crumbs a{text-decoration-color:currentColor;}
  .job-hero h1,.job-hero .dek{position:relative;z-index:2;color:inherit;}
  .job-hero :focus-visible{outline-color:currentColor;}
  .job-hero .m-dots{top:-6px;right:5%;color:var(--lavender);}
  .job-hero .m-zig{bottom:-40px;right:24%;color:var(--coral);}
  .job-hero .m-squig{top:48%;right:8%;color:#fff;}
  @media(max-width:760px){.job-hero .m-squig{display:none;}.job-hero .m-zig{right:8%;}.job-hero .m-dots{top:-30px;right:-62px;}}
  .job-sticker{position:relative;z-index:2;display:inline-block;margin:6px 0 18px;padding:9px 14px 8px;font-weight:900;font-size:14px;line-height:1;letter-spacing:.08em;text-transform:uppercase;background:var(--coral);color:var(--ink);border:3px solid var(--ink);border-radius:10px;box-shadow:4px 4px 0 var(--ink);transform:rotate(-4deg);}
  .job-follow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:clamp(20px,3vw,32px);align-items:center;margin-top:clamp(40px,5vw,64px);padding:clamp(22px,2.8vw,32px);background:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:8px 8px 0 var(--ink);}
  .job-follow img{display:block;width:104px;height:104px;border-radius:50%;border:3px solid var(--ink);object-fit:cover;}
  .job-follow h2{margin:0;font-size:clamp(26px,2.8vw,34px);line-height:1.1;letter-spacing:-0.02em;}
  .job-follow p{margin:8px 0 0;font-size:18px;line-height:1.5;color:var(--ink);text-wrap:pretty;}
  .job-follow .btn{white-space:nowrap;}
  @media(max-width:900px){.job-follow{grid-template-columns:auto minmax(0,1fr);gap:18px;box-shadow:6px 6px 0 var(--ink);}.job-follow img{width:84px;height:84px;}.job-follow .btn{grid-column:1/-1;text-align:center;}}
  .job-real{max-width:820px;margin-top:36px;font-size:18px;line-height:1.55;font-weight:600;color:var(--ink-2);text-wrap:pretty;}
  .job-signup{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:end;padding:clamp(28px,4vw,44px);background:var(--indigo-tint);border:3px solid var(--ink);border-radius:20px;box-shadow:8px 8px 0 var(--ink);}
  .job-signup .m-dots{top:-34px;right:-26px;color:var(--lavender);}
  .job-signup > :not(.memphis){position:relative;z-index:2;}
  @media(max-width:760px){.job-signup{grid-template-columns:1fr;gap:20px;}.job-signup .m-dots{right:-10px;}}
`

export default function Page() {
  const url = `${SITE}${PATH}`
  const ld = graph(
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      dateModified: JOB_SIGNS_CHECKED,
      publisher: { '@id': `${SITE}/#organization` },
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I know a job posting is real?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${LD_INTRO} ${JOB_SIGNS.map((x) => x.sign).join(' ')} When in doubt, find the job on the company’s own website and apply there. Report a fake posting to the job board it’s on, and to the Federal Trade Commission at reportfraud.ftc.gov.`,
            url,
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'For job seekers', item: `${SITE}/for-job-seekers` },
        { '@type': 'ListItem', position: 3, name: 'Is this job even real?', item: url },
      ],
    },
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + retroCss + moneyCss + knowCss + jobCheckCss + css }} />
      <JsonLd data={ld} />
      <SiteNav active="seekers" />

      <header className="job-hero">
        <div className="wrap">
          <Dots />
          <Zigzag />
          <Squiggle />
          <p className="crumbs">
            <a href="/">Home</a> / <a href="/for-job-seekers">For job seekers</a> / Is this job even real?
          </p>
          <p className="job-sticker">{JOB_SIGNS.length} signs to check</p>
          <h1 className="display">Is this job even real?</h1>
          <p className="dek">{keepLast(INTRO)}</p>
          <p className="dateline">Last checked {formatDate(JOB_SIGNS_CHECKED)}</p>
        </div>
      </header>

      <section className="wrap sec-tight" id="signs" aria-labelledby="signs-h">
        <h2 id="signs-h">
          <KeepLast text="What do you see?" />
        </h2>
        <JobCheck />
        {stacy?.photo && stacyLinkedIn && (
          <aside className="job-follow" aria-labelledby="follow-h">
            <img src={stacy.photo} alt={stacy.name} width={104} height={104} loading="lazy" />
            <div>
              <h2 id="follow-h">
                Follow {keepLast(stacy.name)}
              </h2>
              <p>{keepLast('She runs the Fraud Squad and is tackling fraud in hiring.')}</p>
            </div>
            <a className="btn btn-indigo" href={stacyLinkedIn} rel="noopener" target="_blank">
              Follow Stacy on LinkedIn <span className="arr">&#8599;</span>
            </a>
          </aside>
        )}
      </section>

      <section className="wrap sec" id="check">
        <h2>
          <KeepLast text="Free ways to check it yourself" />
        </h2>
        <p className="lead">{keepLast('Look up the phone number, the email domain and the company before you send anything.')}</p>
        <KnowList tools={JOB_CHECKS} side="seekers" />
        <p className="job-real">{keepLast(REAL_CHECKS)}</p>
      </section>

      <section className="wrap sec" id="signup" style={{ paddingBottom: 'clamp(96px,11vw,150px)' }}>
        <div className="job-signup">
          <Dots />
          <h2>
            <KeepLast text="Get an email when this page changes." inset={98} />
          </h2>
          <EvidenceSignup source="real_job" page />
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
