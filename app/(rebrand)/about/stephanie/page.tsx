import type { Metadata } from 'next'
import { PICKER_INTRO } from '@/lib/evidence/kit'
import { keepLast } from '@/lib/site-line'
import Image from 'next/image'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { framework } from '@/lib/evidence'
import { repveraLink } from '@/lib/repvera'
import { voicearooLink } from '@/lib/voicearoo'
import { FollowStephanie, followStephanieCss } from '@/app/(rebrand)/_components/follow-stephanie'
import { liveChannels } from '@/lib/follow-stephanie'

/**
 * /about/stephanie: the founder page, in the review site's design.
 *
 * Rewritten Dec 3, 2026 from the career details Stephanie supplied, to show
 * the breadth of her work (candidate education, employer branding,
 * recruitment marketing, talent communities, recruiting operations,
 * leadership, recruiter training) with Brightside as the main story.
 *
 * Where each fact comes from:
 * - Transform Awards Winner Spotlight (May 19, 2025, re-read Dec 3, 2026):
 *   the talent community, the 4-day cut in one quarter to a 15-day average
 *   time-to-hire, the 2025 award, and the quote. The article also says
 *   onboarding was "cut by over 50%"; Stephanie's records say 52 days to
 *   fewer than 30, so the page uses hers and never says "more than half".
 * - Stephanie's own work history (her message, Dec 3, 2026): everything
 *   else, labeled as such in the source line.
 *
 * Accuracy rules from Stephanie: Brightside grew from 19 to more than 200
 * employees, plus more than 1,500 clinicians; never call the clinicians
 * employees. The 15 days appears once.
 *
 * Third person, as before. Do not write in her voice here.
 */

const CANONICAL = `${SITE}/about/stephanie`
const TRANSFORM = {
  name: 'Transform Awards Winner Spotlight, May 19, 2025',
  url: 'https://www.transform.us/articles/brightside-health-transform-award-talent-strategy/',
}

/** The four views of a hire. Job seekers' side in indigo, the hiring side in coral. */
const SEATS: { who: string; side: 'seekers' | 'hiring'; text: string }[] = [
  {
    who: 'The candidate',
    side: 'seekers',
    text: 'She has hosted university webinars that show new graduates how to stand out, and she has led the messaging companies send to candidates.',
  },
  {
    who: 'The recruiter',
    side: 'hiring',
    text: 'She has done the job and trained others to do it. At Happier Living she hired more than 20 psychiatrists in under four months. At Genesis Healthcare her four-week training program helped bring recruiter turnover down from 33.3% to 19.3%.',
  },
  {
    who: 'The hiring manager',
    side: 'hiring',
    text: 'She has built and led recruiting teams of her own, including a seven-person team at Brightside. At Genesis Healthcare she developed four people on her team into managers.',
  },
  {
    who: 'The company',
    side: 'hiring',
    text: 'She has worked with company leaders on how their companies look to the people they want to hire. At Brightside she created the company’s first employer brand strategy for clinicians: persona-based messaging, social content and recruitment videos. She also advises healthcare and growth-stage companies on job description SEO, job boards and candidate experience.',
  },
]

const PROOF = [
  { big: '56%', small: 'more clinician hires in 2023' },
  { big: 'Under 30 days', small: 'to onboard a clinician, down from 52' },
  { big: '2025', small: 'Talent Strategy of the Year at the Transform Awards, after being a finalist in 2024' },
]

export const metadata: Metadata = {
  title: 'Stephanie Murray: Nearly 20 Years on Every Side of Hiring',
  description:
    'Stephanie Murray founded hiring.productions after nearly 20 years in hiring: teaching new graduates to stand out, building employer brands, leading recruiting teams and training recruiters. Her Brightside Health team won Talent Strategy of the Year at the 2025 Transform Awards.',
  alternates: { canonical: '/about/stephanie' },
  openGraph: {
    type: 'profile',
    title: 'Stephanie Murray: nearly 20 years on every side of hiring',
    description: 'The recruiter behind hiring.productions. Her team won Talent Strategy of the Year at the 2025 Transform Awards.',
    url: CANONICAL,
  },
}

const css = `
  .ab-hero{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(28px,4vw,56px);align-items:center;}
  .ab-photo{width:clamp(140px,18vw,220px);aspect-ratio:1;border-radius:50%;overflow:hidden;position:relative;border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);background:var(--coral);}
  .ab-photo img{object-fit:cover;}
  .ab-hero h1 span{display:block;color:#FFB3C0;}
  .ab-disc{font-size:17px;line-height:1.55;margin-top:16px;max-width:760px;}

  .ab-seats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px clamp(32px,5vw,72px);margin-top:48px;}
  .ab-seat{border-top:3px solid currentColor;padding-top:18px;}
  .ab-seat.seekers{color:var(--indigo-text);}
  .ab-seat.hiring{color:var(--coral-text);}
  .ab-seat h3{font-size:clamp(22px,2.2vw,26px);font-weight:900;letter-spacing:-0.01em;color:inherit;}
  .ab-seat p{margin-top:10px;font-size:18px;line-height:1.6;color:var(--ink-2);}

  .ab-result{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(32px,5vw,72px);align-items:end;margin-top:40px;}
  .ab-big{font-weight:900;font-size:clamp(76px,9.5vw,136px);line-height:.9;letter-spacing:-0.045em;color:var(--ink);white-space:nowrap;}
  .ab-big small{display:block;white-space:normal;font-size:clamp(17px,1.6vw,19px);font-weight:700;letter-spacing:0;line-height:1.45;color:var(--ink-2);margin-top:18px;max-width:340px;}
  .ab-story p{font-size:clamp(18px,1.7vw,20px);line-height:1.6;color:var(--ink-2);}
  .ab-story p + p{margin-top:18px;}
  .ab-proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(24px,4vw,56px);margin-top:clamp(48px,6vw,72px);}
  .ab-proof div{border-top:2px solid var(--ink);padding-top:16px;}
  .ab-proof b{display:block;font-weight:900;font-size:clamp(30px,3.2vw,40px);line-height:1.05;letter-spacing:-0.02em;color:var(--ink);}
  .ab-proof span{display:block;margin-top:8px;font-size:16px;line-height:1.5;color:var(--ink-2);}
  .ab-src{margin-top:28px;font-size:14px;line-height:1.6;color:var(--ink-3);max-width:860px;}
  .ab-src a{text-decoration:underline;text-underline-offset:3px;}

  .ab-quote{max-width:980px;}
  .ab-quote p{font-weight:900;font-size:clamp(32px,4.4vw,52px);line-height:1.12;letter-spacing:-0.025em;color:var(--ink);}
  .ab-quote .ab-cite{margin-top:20px;font-size:15px;font-weight:400;letter-spacing:0;line-height:1.5;color:var(--ink-3);}
  .ab-quote .ab-cite a{text-decoration:underline;text-underline-offset:3px;}

  /* "hiring.productions" is one word, 333px wide at 40px. Under 370 wide it would be cut off, so the heading scales to fit. */
  @media(max-width:369px){.ab-why h2{font-size:10.5vw;}}
  .ab-why p{font-size:clamp(18px,1.7vw,20px);line-height:1.6;color:var(--ink-2);max-width:760px;}
  .ab-why p + p{margin-top:18px;}

  .ab-rules{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,4vw,56px);margin-top:36px;}
  .ab-rules h3{font-size:22px;font-weight:800;padding-bottom:10px;border-bottom:2px solid var(--ink);}
  .ab-rules li{padding:14px 0;border-bottom:1px solid var(--rule);font-size:18px;line-height:1.5;color:var(--ink-2);list-style:none;}
  /* Follow Stephanie: the title on the left, her phones on the right, so the row has no dead space. */
  .ab-follow .fs{display:grid;grid-template-columns:max-content minmax(0,1fr);align-items:center;gap:clamp(32px,5vw,80px);}
  .ab-follow .fs-k{white-space:nowrap;}
  /* Under 360 wide the one-line heading scales with the screen, so it fits a 320px phone. */
  @media(max-width:359px){.ab-follow .fs-k2{font-size:11vw;}}
  .ab-follow .fs-phones{margin-top:0;justify-content:end;}
  @media(max-width:900px){.ab-follow .fs{grid-template-columns:1fr;gap:0;}.ab-follow .fs-phones{margin-top:28px;}}
  .ab-close{text-align:left;padding-bottom:clamp(64px,7vw,96px);}
  .ab-close .btn{margin-top:28px;}
  @media(max-width:760px){
    .ab-hero{grid-template-columns:1fr;}
    .ab-seats,.ab-result,.ab-proof,.ab-rules{grid-template-columns:1fr;}
    .ab-seats{gap:36px;}
    .ab-quote p{font-size:26px;}
  }
`

export default function AboutStephaniePage() {
  const ld = graph({
    '@type': 'ProfilePage',
    '@id': `${CANONICAL}#page`,
    url: CANONICAL,
    name: 'Stephanie Murray',
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Stephanie Murray',
      url: CANONICAL,
      image: `${SITE}/images/stephanie-murray.jpg`,
      jobTitle: 'Founder, hiring.productions',
      worksFor: { '@id': `${SITE}/#organization` },
      founder: { '@id': `${SITE}/#organization` },
      description:
        'Founder of hiring.productions, nearly 20 years in hiring. At Brightside Health she built the clinical recruiting function as the company grew to more than 1,500 clinicians in all 50 states, and her team won Talent Strategy of the Year at the 2025 Transform Awards.',
      award: '2025 Transform Awards, Team Magnet: Talent Strategy of the Year (with her team)',
      sameAs: liveChannels().map((c) => c.url!),
    },
  })

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + css + followStephanieCss }} />
      <JsonLd data={ld} />
      <SiteNav />

      <header className="ph">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / About Stephanie
          </p>
          <div className="ab-hero">
            <div className="ab-photo">
              <Image src="/images/stephanie-murray.jpg" alt="Stephanie Murray" fill sizes="220px" priority />
            </div>
            <div>
              <h1 className="display">
                Stephanie Murray.{' '}
                <span>Nearly 20 years on every side of&nbsp;hiring.</span>
              </h1>
              <p className="dek">
                {keepLast(
                  'She has taught new graduates how to stand out, helped company leaders make their companies worth applying to, built and led recruiting teams, and trained recruiters. She founded hiring.productions to show both sides of the table what she’s seen from every seat.',
                )}
              </p>
              <p className="ab-disc">{keepLast('She also built RepVera and VoiceaRoo. She doesn’t score or rank either one here.')}</p>
              <p className="dateline">
                {liveChannels().map((c, i) => (
                  <span key={c.id}>
                    {i > 0 && ' · '}
                    <a href={c.url!} rel="me noopener" target="_blank">
                      {c.name}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="wrap sec" id="every-side">
        <h2>Four views of the same&nbsp;hire</h2>
        <p className="lead">
          {keepLast('A hire looks different to the candidate, the recruiter, the hiring manager and the company. Her work has covered all four.')}
        </p>
        <div className="ab-seats">
          {SEATS.map((s) => (
            <div key={s.who} className={`ab-seat ${s.side}`}>
              <h3>{s.who}</h3>
              <p>{keepLast(s.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec" id="brightside">
        <h2>Her team hired before the job&nbsp;opened.</h2>
        <div className="ab-result">
          <p className="ab-big">
            400+
            <small>{keepLast('Pre-vetted clinicians on Brightside’s talent bench, ready before roles opened.')}</small>
          </p>
          <div className="ab-story">
            <p>
              {keepLast(
                'She joined Brightside Health as employee 19 and Senior Director of Talent Acquisition. She built the clinical recruiting function behind its expansion into all 50 states, as the company grew to more than 200 employees and more than 1,500 clinicians.',
              )}
            </p>
            <p>
              {keepLast(
                'Demand for clinicians was high, and hiring and credentialing took too long. So her team stopped waiting for openings. They built the Clinical Talent Collective, with meet-and-greets and useful content, and ran university webinars to reach future graduates. In one quarter, that bench and pipeline cut average clinician time-to-hire by four days, to 15.',
              )}
            </p>
          </div>
        </div>
        <div className="ab-proof">
          {PROOF.map((p) => (
            <div key={p.big}>
              <b>{p.big}</b>
              <span>{keepLast(p.small)}</span>
            </div>
          ))}
        </div>
        <p className="ab-src">
          Sources:{' '}
          <a href={TRANSFORM.url} rel="nofollow noopener" target="_blank">
            {TRANSFORM.name}
          </a>
          , for the talent community, the time-to-hire and the award. Stephanie&rsquo;s work history for the other&nbsp;figures.
        </p>
      </section>

      <section className="wrap sec" id="advice">
        <blockquote className="ab-quote">
          <p>&ldquo;Don&rsquo;t wait until you have a job opening to start building&nbsp;relationships.&rdquo;</p>
          <p className="ab-cite">
            Stephanie, in her interview with{' '}
            <a href={TRANSFORM.url} rel="nofollow noopener" target="_blank">
              Transform
            </a>
            , May 2025
          </p>
        </blockquote>
      </section>

      <section className="wrap sec ab-why" id="why">
        <h2>Why she built hiring.productions</h2>
        <p>
          {keepLast(
            'Most of her career has been on the hiring side, picking and using tools like the ones on this site. At Kitsap Mental Health Services she put a new applicant tracking system in place within 60 days, and time-to-fill dropped from 65 days to 50 in one quarter.',
          )}
        </p>
        <p>
          {keepLast(
            'So the guidance here comes from doing the work: what a recruiter notices when a resume lands, what makes a company worth applying to, and which tools earn their price on either side of the table.',
          )}
        </p>
      </section>

      <section className="wrap sec" id="judgment">
        <h2>Her judgment, kept apart from the scores</h2>
        <p className="lead">{keepLast('Her opinion is always labeled as hers, and it never changes a score.')}</p>
        <div className="ab-rules">
          <div>
            <h3>What she does</h3>
            <ul>
              {framework.judgment.does.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>What she never does</h3>
            <ul>
              {framework.judgment.never.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footnote">
          Stephanie also built{' '}
          <a href={repveraLink('about')} rel="noopener">
            RepVera
          </a>
          , a record of what someone is like to work with, in the words of people who have worked with them. It&rsquo;s listed on this site
          in its own category, verified professional reputation, and she doesn&rsquo;t score or rank&nbsp;it. She built{' '}
          <a href={voicearooLink('about')} rel="noopener">
            VoiceaRoo
          </a>{' '}
          too, which lets a company put its own team&rsquo;s voices on its careers page, and it gets no score or rank&nbsp;either.{' '}
          <a href="/how-we-review#judgment">How the line is drawn</a>
        </p>
      </section>

      <section className="wrap sec ab-follow" id="follow">
        <FollowStephanie heading="h2" />
      </section>

      <section className="wrap sec ab-close" id="start">
        <h2>Start with the question you already have.</h2>
        <p className="lead">{keepLast(PICKER_INTRO)}</p>
        <a className="btn btn-indigo" href="/what-should-i-use">
          What should I use?
        </a>
      </section>

      <SiteFooter />
    </>
  )
}
