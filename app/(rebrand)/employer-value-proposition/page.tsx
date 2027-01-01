import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { shortListCss } from '@/app/(rebrand)/_components/short-list'
import { ToolHero, StepHead, toolPageCss } from '@/app/(rebrand)/_components/tool-hero'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { TeamLineBuilder } from '@/app/(rebrand)/_components/team-line-builder'
import { teamLineCss } from '@/app/(rebrand)/_components/team-line-css'
import { valuePropCss } from '@/app/(rebrand)/_components/value-prop-css'
import { captureCss } from '@/app/(rebrand)/_components/widgets-css'
import { VoicearooPeek, voicearooPeekCss } from '@/app/(rebrand)/_components/voicearoo-spots'

/**
 * "What's our employer value proposition?" The hiring mirror of
 * /professional-value-proposition (Stephanie, Nov 15, 2026): why someone
 * would take this job, built from what the team already says about working
 * there, turned into one line for the job post, outreach and the interview.
 * Jan 1, 2027: rebuilt around what research asks employees (why they joined,
 * why they stay), with the questions ready to send. It used to start with
 * "Our team is known for…", which had no research behind it.
 */

const PATH = '/employer-value-proposition'
const TITLE = 'What’s our employer value proposition?'

export const metadata: Metadata = {
  title: 'What’s Our Employer Value Proposition? 3 Questions to Ask Your Team',
  description:
    'Ask your team why they joined, why they stay and what’s hard. Turn their answers into one honest line for your job post and your first message. Free.',
  alternates: { canonical: PATH },
}

/**
 * Research from this decade only (Stephanie, Jan 1, 2027: "too old... can't have that old research", and "2023 isn't bad"). Each one is
 * from 2023 or later, with who ran it and how many people. If a claim on this page has no recent source, drop the claim.
 */
const SOURCES = [
  {
    // Gartner, March 2024, more than 1,300 employees (press release, September 2024). iHire, October 2026, 302 employers.
    k: 'Asking your team.',
    text: 'Only 16% of employees know what makes up their company’s employee value proposition, in Gartner’s 2024 survey of more than 1,300. And only about 1 in 4 employers regularly ask their people why they stay, in iHire’s 2026 survey of 302.',
    links: [
      { label: 'Gartner', url: 'https://www.gartner.com/en/newsroom/press-releases/2024-17-09-gartner-hr-research-reveals-only-33-percent-of-employees-say-their-org-consistently-delivers' },
      { label: 'iHire', url: 'https://www.ihire.com/resourcecenter/employer/pages/talent-retention-report-2026' },
    ],
  },
  {
    // Employ, Job Seeker Nation 2026: 1,500+ US adults. 46% is of the people who left a new job within 90 days.
    k: 'The hardest part.',
    text: 'Of people who left a new job within 90 days, 46% said it didn’t match what they were promised. That’s from a 2026 survey of more than 1,500 US adults by Employ, which sells hiring software.',
    links: [{ label: 'Job Seeker Nation', url: 'https://www.jobvite.com/blog/job-seeker-nation-2026-why-hiring-has-a-trust-problem/' }],
  },
  // Step 3's sources. Its own two numbers are VOICEAROO_WHY in lib/voicearoo.ts. Connectr asked Nov 2024 to Jan 2025.
  {
    k: 'Hearing it from employees.',
    text: 'Connectr, which sells hiring software, asked 2,021 candidates what they trust most about an employer. Current employees came first, at 45%. In a 2026 experiment, 198 people in Greece trusted a company more when the same LinkedIn post came from an employee.',
    links: [
      { label: 'Connectr, 2025', url: 'https://cdn.prod.website-files.com/676566d9a1762ef0b8359c47/67c5c621c1282385cf9735ea_State%20of%20Candidate%20Experience%202025%20-%20Full%20Version%20-%20Public%20-%20Released.pdf' },
      { label: 'Platforms journal', url: 'https://www.mdpi.com/2813-4176/4/4/23' },
    ],
  },
  {
    // Baylor is Phenom's own customer story (July 2025), with no control group, and the site was relaunched too. Report it, never promise it.
    k: 'Your careers page.',
    text: '70% of job seekers always visit a company’s website before they apply, in job board iHire’s 2026 survey of 1,054. Baylor Scott & White Health redid its careers site and put employee stories on its job pages. It reported 16% more completed applications, in a 2025 story from Phenom, which sells it the software.',
    links: [
      { label: 'iHire', url: 'https://www.ihire.com/resourcecenter/employer/pages/the-state-of-online-recruiting-2026' },
      { label: 'Phenom', url: 'https://www.phenom.com/blog/employee-stories-healthcare-talent-strategy' },
    ],
  },
]

export default function Page() {
  const url = `${SITE}${PATH}`
  const ld = graph(
    {
      '@type': 'WebApplication',
      '@id': `${url}#tool`,
      name: TITLE,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      description: 'Three questions to send your team, and a builder that turns the answers into one line on why people join and why they stay.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'For hiring teams', item: `${SITE}/for-hiring-teams` },
        { '@type': 'ListItem', position: 3, name: TITLE, item: url },
      ],
    },
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + shortListCss + toolPageCss + valuePropCss + teamLineCss + captureCss + voicearooPeekCss + css }} />
      <JsonLd data={ld} />
      <SiteNav active="hiring" />
      <ToolHero
        side="hiring"
        crumbs={
          <>
            <a href="/">Home</a> / <a href="/for-hiring-teams">For hiring teams</a> / Employer value proposition
          </>
        }
        sticker="Free"
        title={TITLE}
        dek="It’s why people join your team and why they stay. Ask them 3 questions and you’ll have it in their words."
      />
      <p className="wrap vp-jump">
        Job seeker? <a className="tl" href="/professional-value-proposition">Build your professional value&nbsp;proposition</a>
      </p>

      <TeamLineBuilder />

      {/* Step 3 (Stephanie, Jan 1, 2027): VoiceaRoo is how the team says it on the careers page. It follows the free
          steps and carries her note that she built it (lib/voicearoo.ts). Keep its number one after the builder's last. */}
      <section className="wrap sec sl-sec sl-sec-hiring tl-sec" id="hear">
        <VoicearooPeek page="employer-value-proposition" n={3} />
      </section>

      <section className="wrap sec sl-sec sl-sec-hiring tl-sec" id="find">
        <details className="evp-src">
          <summary>The research behind this page</summary>
          <ul>
            {SOURCES.map((x) => (
              <li key={x.k}>
                <b>{x.k}</b> {x.text}{' '}
                {x.links.map((l, i) => (
                  <span key={l.url}>
                    {i > 0 && ', '}
                    <a href={l.url} rel="nofollow noopener" target="_blank">
                      {l.label}
                    </a>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </details>
      </section>

      <SiteFooter />
    </>
  )
}

const css = `
  /* "value proposition?" is one long line on a phone; this keeps it inside the page's edges. */
  @media(max-width:430px){.sl-hero h1{font-size:10.8vw;}}
  .vp-jump{margin-top:24px;font-size:16px;font-weight:700;color:var(--ink-2);}
  .evp-src{padding:24px 0;border-top:3px solid var(--ink);border-bottom:3px solid var(--ink);}
  .evp-src summary{display:flex;align-items:center;justify-content:space-between;gap:20px;list-style:none;cursor:pointer;font-size:clamp(20px,2vw,24px);line-height:1.25;font-weight:900;letter-spacing:-0.01em;color:var(--ink);}
  .evp-src summary::-webkit-details-marker{display:none;}
  .evp-src summary::after{content:'';flex:none;width:12px;height:12px;margin-right:6px;border-right:3px solid currentColor;border-bottom:3px solid currentColor;transform:translateY(-3px) rotate(45deg);transition:transform .2s ease;}
  .evp-src[open] summary::after{transform:translateY(3px) rotate(-135deg);}
  .evp-src summary:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;}
  .evp-src ul{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px clamp(28px,3.4vw,44px);margin:20px 0 0;padding:0;}
  .evp-src li b{display:block;}
  .evp-src li{font-size:16px;line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .evp-src b{color:var(--ink);}
  .evp-src a{font-weight:700;color:var(--coral-text);text-decoration:underline;text-underline-offset:3px;white-space:nowrap;}
  .evp-src a:hover{text-decoration-thickness:2px;}
  @media(prefers-reduced-motion:reduce){.evp-src summary::after{transition:none;}}
  @media(max-width:760px){.evp-src ul{grid-template-columns:minmax(0,1fr);}}
`
