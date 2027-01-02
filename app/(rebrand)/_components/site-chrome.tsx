import { Motion } from './motion'
import { WEIGHTS, framework } from '@/lib/evidence'
import { repveraLink } from '@/lib/repvera'
import { TrackedLink } from './picker-track'
import { TellUs, tellUsCss } from './tell-us'
import { SITE_LINE } from '@/lib/site-line'
import { FRONT_ROW } from '@/lib/front-row-options'

/**
 * Shared navigation and footer. The nav is a solid indigo bar (the brand
 * color, on every page) and runs by topic, not by audience: the homepage
 * doors ("I'm a job seeker", "I'm hiring") lead to the audience pages.
 * The footer is the dark backstage band; its ratings summary is one
 * sentence everywhere except How we review, which keeps the full block.
 */

export const chromeCss = `
  .site-nav{background:var(--indigo,#6C47FF);color:#fff;position:relative;z-index:30;}
  .site-nav nav{display:flex;align-items:center;gap:28px;min-height:66px;}
  .wordmark{font-weight:800;font-size:21px;letter-spacing:-0.01em;color:var(--ink,#1A1A22);white-space:nowrap;}
  .wordmark i{font-style:normal;color:var(--coral,#FF4F6A);}
  /* The horizontal logo: h.p tile and name on one line, and on two lines wherever the bar is tight (phones, and just above the menu button's width). */
  .site-nav .nav-logo{display:block;flex:none;border-radius:8px;}
  .site-nav .nav-logo img{display:block;height:34px;width:auto;}
  .site-nav .links{display:flex;gap:26px;align-items:center;margin-left:auto;}
  @media(max-width:1240px){.site-nav .links{gap:18px;}.site-nav .links a{font-size:14.5px;}}
  .site-nav .links a{font-size:15px;font-weight:700;color:#fff;padding:6px 0;border-bottom:2px solid transparent;white-space:nowrap;}
  .site-nav .links a:hover{color:#fff;border-bottom-color:rgba(255,255,255,0.5);}
  .site-nav .links a.on{color:#fff;border-bottom-color:#fff;}
  .site-nav :focus-visible{outline-color:#fff;}
  /* Free tools: the one menu item that looks like a button, on every page. */
  .site-nav .links a.nav-free{padding:9px 16px;border:2px solid var(--ink,#1A1A22);border-radius:999px;background:#fff;color:var(--ink,#1A1A22);box-shadow:3px 3px 0 var(--ink,#1A1A22);font-weight:900;transition:transform .12s ease,box-shadow .12s ease;}
  .site-nav .links a.nav-free:hover,.site-nav .links a.nav-free.on{color:var(--ink,#1A1A22);border-bottom-color:var(--ink,#1A1A22);transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink,#1A1A22);}
  .site-nav .nav-free-m{display:none;}
  .site-nav .nav-toggle{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;}
  .site-nav .nav-menu{display:none;}
  /* Older page templates set nav{height:62px}; the bar must grow to hold the wrapped links row. */
  .site-nav nav{height:auto;}
  /* The menu button takes over at 1080: seven links need about that much room (Dec 29, 2026, when Who to follow joined the bar). */
  @media(max-width:1080px){
    .site-nav nav{flex-wrap:wrap;gap:4px 0;padding:14px 0 4px;}
    /* Phones: a Menu button opens every link as a list, so nothing is cut off at the edge. */
    .site-nav nav{flex-wrap:wrap;gap:0;padding:12px 0;min-height:0;}
    .site-nav .nav-menu{display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:15px;color:var(--ink,#1A1A22);background:#fff;border:2px solid var(--ink,#1A1A22);border-radius:10px;box-shadow:3px 3px 0 var(--ink,#1A1A22);padding:9px 14px;cursor:pointer;}
    .site-nav .nav-menu i{display:block;width:16px;height:2px;background:currentColor;box-shadow:0 -5px 0 currentColor,0 5px 0 currentColor;margin:5px 0;}
    .site-nav .nav-toggle:focus-visible + .nav-menu{outline:3px solid #fff;outline-offset:3px;}
    .site-nav .links{display:none;margin-left:0;width:100%;flex-direction:column;align-items:stretch;gap:0;padding:10px 0 6px;}
    .site-nav .nav-toggle:checked ~ .links{display:flex;}
    .site-nav .links a{padding:13px 0;font-size:18px;border-bottom:1px solid rgba(255,255,255,0.22);}
    .site-nav .links a.on{border-bottom-color:rgba(255,255,255,0.22);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px;}
    /* Phones: Free tools sits in the bar itself, next to Menu, so it is never hidden. */
    .site-nav .links a.nav-free{display:none;}
    .site-nav .nav-free-m{display:inline-flex;align-items:center;margin-left:auto;padding:9px 14px;font-weight:900;font-size:15px;color:var(--ink,#1A1A22);background:var(--coral,#FF4F6A);border:2px solid var(--ink,#1A1A22);border-radius:999px;box-shadow:3px 3px 0 var(--ink,#1A1A22);white-space:nowrap;}
    .site-nav .nav-free-m + .nav-toggle + .nav-menu{margin-left:8px;}
    /* 375 wide (iPhone mini and SE) is the tightest fit at this size: keep a few pixels spare so Menu never drops a line. */
    @media(max-width:420px){.site-nav .nav-logo img{height:36px;}.site-nav .nav-free-m{padding:8px 10px;font-size:14px;}.site-nav .nav-menu{padding:8px 10px;font-size:14px;}}
    @media(max-width:374px){.site-nav .nav-logo img{height:33px;}.site-nav .nav-free-m{padding:7px 9px;font-size:13px;}.site-nav .nav-free-m + .nav-toggle + .nav-menu{margin-left:6px;}.site-nav .nav-menu{padding:7px 9px;font-size:13px;gap:6px;}}
    /* The smallest phones, under 360 wide (Dec 23, 2026): a little smaller again, so Menu stays on the same line as Free tools. */
    @media(max-width:359px){.site-nav .nav-logo img{height:31px;}.site-nav .nav-free-m{padding:7px 7px;font-size:12.5px;}.site-nav .nav-menu{padding:7px 7px;font-size:12.5px;gap:4px;}.site-nav .nav-menu i{width:14px;}}
  }

  /* Phones: data tables stack into one card per row, each value with its column name (labels set by motion.tsx). */
  @media(max-width:600px){
    table.tbl-stack,table.tbl-stack tbody,table.tbl-stack tr,table.tbl-stack td{display:block !important;width:auto !important;min-width:0 !important;max-width:none !important;}
    table.tbl-stack{border:0 !important;margin-top:20px !important;}
    table.tbl-stack thead,table.tbl-stack tr.tbl-head{display:none !important;}
    table.tbl-stack tr{position:relative;border:2px solid var(--ink,#1A1A22) !important;border-radius:14px !important;background:#fff !important;margin:0 0 14px !important;padding:8px 16px !important;box-shadow:3px 3px 0 var(--ink,#1A1A22);}
    table.tbl-stack td{display:flex !important;justify-content:flex-start;align-items:baseline;gap:16px;text-align:left !important;padding:9px 0 !important;border:0 !important;border-bottom:1px solid var(--rule,#E3DED2) !important;background:none !important;white-space:normal !important;}
    table.tbl-stack td:last-child{border-bottom:0 !important;}
    table.tbl-stack td[data-label]::before{content:attr(data-label);flex:0 0 36%;max-width:36%;text-align:left;font-weight:800;font-size:13.5px;line-height:1.35;color:var(--ink-2,#4A4A5A);}
    table.tbl-stack td[data-label=""]::before{display:none;}
    /* A cell with no column name reads as plain text: left aligned, its own line breaks kept. */
    table.tbl-stack td[data-label=""]{display:block !important;text-align:left !important;}
    table.tbl-stack td.tbl-title{justify-content:flex-start;text-align:left !important;font-size:18px !important;font-weight:900;padding-top:12px !important;}
    table.tbl-stack td.tbl-rank{position:absolute;top:10px;right:14px;border:0 !important;padding:0 !important;font-weight:900;color:var(--ink-3,#62627A);}
    table.tbl-stack td.tbl-span{justify-content:flex-start;text-align:left !important;}
    .tscroll:has(> table.tbl-stack),div:has(> table.tbl-stack){overflow:visible !important;border:0 !important;background:none !important;box-shadow:none !important;}
  }

  /* Scroll-in motion (motion.tsx). Only elements below the first screen are ever hidden, and only with scripts on. */
  .rv-hide{opacity:0;transform:translateY(22px);}
  .rv-show{opacity:1;transform:none;transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1);}
  @media (prefers-reduced-motion: reduce){.rv-hide{opacity:1;transform:none;}.rv-show{transition:none;}}
  .site-footer{margin-top:clamp(96px,12vw,150px);background:var(--indigo-ink,#211457);color:#CFC6F2;padding:56px 0 36px;font-size:15px;text-align:left;}
  .site-footer .wordmark{color:#fff;}
  .site-footer .wordmark i{color:#FF8DA0;}
  .site-footer .fgrid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:32px;}
  .site-footer .fabout{max-width:300px;margin-top:12px;line-height:1.6;}
  .site-footer .fh{font-weight:800;color:#fff;font-size:15px;margin-bottom:12px;text-transform:none;letter-spacing:0;}
  .site-footer .flinks a{display:block;padding:5px 0;color:#CFC6F2;}
  .site-footer .flinks a:hover{color:#fff;text-decoration:underline;text-underline-offset:3px;}
  .site-footer .fbase{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:44px;padding-top:18px;border-top:1px solid rgba(255,255,255,0.14);font-size:13.5px;color:#A99CDB;}
  .site-footer :focus-visible{outline-color:#fff;}
  .frate-one{padding:0 0 32px;margin-bottom:40px;border-bottom:1px solid rgba(255,255,255,0.14);line-height:1.6;}
  .frate-one a{color:#fff;font-weight:700;text-decoration:underline;text-underline-offset:3px;}
  .frate{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:40px;padding:0 0 40px;margin-bottom:40px;border-bottom:1px solid rgba(255,255,255,0.14);}
  .frate h2{font-size:22px;font-weight:900;color:#fff;letter-spacing:-0.01em;margin:0 0 10px;}
  .frate p{line-height:1.6;max-width:520px;}
  .frate-parts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:start;}
  .frate-part{padding:12px 14px;border-radius:10px;background:rgba(255,255,255,0.06);}
  .frate-part b{display:block;font-size:22px;font-weight:900;color:#fff;line-height:1.1;}
  .frate-part span{display:block;font-weight:800;color:#fff;font-size:14px;margin-top:2px;}
  .frate-part small{display:block;font-size:12.5px;color:#B9ABF5;line-height:1.4;margin-top:4px;}
  .frate-links{display:flex;flex-wrap:wrap;gap:6px 20px;margin-top:14px;font-size:14px;}
  .frate-links a{color:#fff;font-weight:700;text-decoration:underline;text-underline-offset:3px;}
  @media(max-width:900px){.frate{grid-template-columns:1fr;gap:20px;}.frate-parts{grid-template-columns:repeat(2,minmax(0,1fr));}}
  /* minmax(0,1fr): both link columns share the width evenly and never push past the edge of a small phone.
     The About column sits alone on its row here, so it takes the full width and the email address stays on one line. */
  @media(max-width:760px){.site-footer .fgrid{grid-template-columns:repeat(2,minmax(0,1fr));}.site-footer .fgrid > div:first-child,.site-footer .fgrid > div:last-child{grid-column:1 / -1;}.site-footer .flinks a{overflow-wrap:break-word;}}
`

type NavKey = 'hiring' | 'seekers' | 'resume' | 'ats' | 'guides' | 'review' | 'vendors' | 'consulting' | 'recommend' | 'tools' | 'follow' | null

export function Wordmark() {
  return (
    <span className="wordmark">
      hiring<i>.</i>productions
    </span>
  )
}

export function SiteNav({ active = null, side: sideProp }: { active?: NavKey; side?: 'seekers' | 'hiring' }) {
  // Audience pages (active 'seekers' or 'hiring') take that side's color but underline no topic:
  // a fraud guide isn't the applicant tracking page (Dec 3, 2026 audit).
  const on = active === 'seekers' || active === 'hiring' ? null : active
  // The page header below takes this side's color (site-css .ph).
  const side =
    sideProp ?? (active === 'seekers' || on === 'resume' ? 'seekers' : active === 'hiring' || on === 'ats' ? 'hiring' : undefined)
  const link = (key: NavKey, href: string, label: string) => (
    <a href={href} className={on === key ? 'on' : undefined} aria-current={on === key ? 'page' : undefined}>
      {label}
    </a>
  )
  return (
    <div className="site-nav" data-side={side}>
      <div className="wrap">
        <nav aria-label="Main">
          <a href="/" className="nav-logo" aria-label="hiring.productions home">
            <picture>
              <source media="(max-width:560px), (min-width:1081px) and (max-width:1200px)" srcSet="/brand/logo-two-line-indigo.svg" />
              <img src="/brand/logo-indigo.svg" alt="" />
            </picture>
          </a>
          <a href="/tools" className="nav-free-m">
            Free tools
          </a>
          <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-label="Menu" />
          <label htmlFor="nav-toggle" className="nav-menu" aria-hidden="true">
            <i /> Menu
          </label>
          <span className="links">
            {link('recommend', '/what-should-i-use', 'What should I use?')}
            {link('resume', '/guides/best-resume-tools', 'Resume tools')}
            {link('ats', '/guides/best-ats-for-small-teams', 'Applicant tracking')}
            {link('guides', '/guides', 'Guides')}
            {link('follow', '/who-to-follow', 'Who to follow')}
            {link('review', '/how-we-review', 'How we review')}
            <a href="/tools" className={`nav-free${on === 'tools' ? ' on' : ''}`} aria-current={on === 'tools' ? 'page' : undefined}>
              Free tools
            </a>
          </span>
        </nav>
      </div>
    </div>
  )
}

export function SiteFooter({ ratings = 'short' }: { ratings?: 'short' | 'full' }) {
  return (
    <footer className="site-footer">
      <Motion />
      <style dangerouslySetInnerHTML={{ __html: tellUsCss }} />
      <div className="wrap">
        <TellUs />
        {ratings === 'short' ? (
          <p className="frate-one">
            Scores come from public data and are checked every month. <a href="/how-we-review">See how ratings work.</a>
          </p>
        ) : (
        <section className="frate" aria-labelledby="frate-h">
          <div>
            <h2 id="frate-h">How ratings work</h2>
            <p>{framework.summary}</p>
            <p className="frate-links">
              <a href="/how-we-review#scores">How each score is built</a>
              <a href="/how-we-review#research">The research behind it</a>
              <a href="/how-we-review#judgment">Where Stephanie comes in</a>
              <a href="/how-we-review#recommend">How we pick a tool for you</a>
            </p>
          </div>
          <div className="frate-parts">
            {[
              { k: 'Users', w: WEIGHTS.user, d: 'What people who use it rate it, on public review sites' },
              { k: 'Popularity', w: WEIGHTS.market, d: 'How many people use it, and how fast that’s growing' },
              { k: 'Best-of lists', w: WEIGHTS.critics, d: 'Independent best-of lists that name it' },
              { k: 'Value', w: WEIGHTS.value, d: 'What a year costs, and the free version' },
            ].map((p) => (
              <div className="frate-part" key={p.k}>
                <b>{Math.round(p.w * 100)}%</b>
                <span>{p.k}</span>
                <small>{p.d}</small>
              </div>
            ))}
          </div>
        </section>
        )}
        <div className="fgrid">
          <div>
            <Wordmark />
            <p className="fabout">{SITE_LINE} Every score carries the date we checked it.</p>
            <p className="fabout">
              Companies can pay Stephanie to have {FRONT_ROW} try their tools in private. A company that pays can&rsquo;t be scored, ranked or
              recommended here during the work or for 12 months&nbsp;after.
            </p>
          </div>
          <div className="flinks">
            <p className="fh">Job seekers</p>
            <a href="/guides/best-resume-tools">Resume builders</a>
            <a href="/guides/best-resume-tools#rankings">ATS resume checkers</a>
            <a href="/guides/best-resume-tools#cost">What your search will cost</a>
            <a href="/interview-practice">Interview practice</a>
            <a href="/free-job-search">The $0 job search</a>
            <a href="/how-ats-actually-works">What screening software does</a>
            <a href="/is-this-a-real-job">Is this job even real?</a>
            <a href="/reviews">Every resume tool review</a>
            <a href="/tools#for-job-seekers">Every free tool</a>
            <a href="/for-job-seekers">Everything for job seekers</a>
          </div>
          <div className="flinks">
            <p className="fh">Hiring teams</p>
            <a href="/front-row">{FRONT_ROW}</a>
            <a href="/front-row/companies">Submit a tool to {FRONT_ROW}</a>
            <a href="/guides/best-ats-for-small-teams">Applicant tracking systems</a>
            <a href="/applicant-tracking-system-cost">What an ATS costs</a>
            <a href="/guides/best-recruiter-training">Recruiter training</a>
            <a href="/interview-scorecard">Interview scorecard builder</a>
            <a href="/hiring-costs">What a hire costs</a>
            <a href="/is-this-a-real-candidate">Spotting fake candidates</a>
            <a href="/guides/hiring-fraud-tools">Fraud tools to know</a>
            <a href="/build-your-stack/hiring">What your hiring tools cost</a>
            <a href="/tools#for-hiring-teams">Every free tool</a>
            <a href="/for-hiring-teams">Everything for hiring teams</a>
          </div>
          <div className="flinks">
            <p className="fh">About</p>
            <a href="/about/stephanie">About Stephanie</a>
            <a href="/how-we-review">How we review</a>
            <a href="/on-the-rise">On the rise</a>
            <a href="/compare">Compare two tools</a>
            <a href="/who-to-follow">Who to follow</a>
            <a href="/advertiser-disclosure">Advertiser disclosure</a>
            <a href="/for-vendors">For vendors</a>
            <a href="mailto:hello@hiring.productions">hello@hiring.productions</a>
          </div>
        </div>
        <div className="fbase">
          <span>
            &copy; {new Date().getFullYear()} hiring.productions &middot; <a href="/privacy">Privacy</a> &middot; <a href="/terms">Terms</a>
          </span>
          <span>
            Nobody pays to be featured, ranked or scored. Made by <a href="/about/stephanie">Stephanie Murray</a>, who also built{' '}
            <TrackedLink href={repveraLink('footer')} event="repvera_profile_click" page="footer">RepVera</TrackedLink> and <a href="https://voicearoo.com" rel="noopener">VoiceaRoo</a>. RepVera is listed here without&nbsp;a&nbsp;score.
          </span>
        </div>
      </div>
    </footer>
  )
}
