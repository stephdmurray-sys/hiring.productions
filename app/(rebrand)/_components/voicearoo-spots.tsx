import type { CSSProperties } from 'react'
import Image from 'next/image'
import { repveraLink } from '@/lib/repvera'
import { REPVERA_EXAMPLE } from '@/lib/repvera-example'
import { keepLast } from '@/lib/site-line'
import { BUILT_BOTH_LABEL, BUILT_FOR_TEAMS, VOICEAROO_EVP, VOICEAROO_SAMPLE as S, VOICEAROO_TEAMS, voicearooLink } from '@/lib/voicearoo'
import { KeepLast } from './keep-last'
import { TrackedLink } from './picker-track'
import { StepHead } from './tool-hero'
import { BeforeAfterPages } from './voicearoo-pages'

/**
 * Where hiring teams see VoiceaRoo (Stephanie, Jan 1, 2027). Two spots, both outside any ranking and both with her
 * note that she built it: a before and after on the employer value proposition page, where a company has just worked out
 * why people join and stay, and a short one beside RepVera on the hiring teams page. Words: lib/voicearoo.ts.
 */

/** The top of the made-up company's careers page, the same before and after, so it reads as one page. */
function PageTop() {
  return (
    <>
      <div className="vr-bar" aria-hidden="true">
        <svg viewBox="4 5 24 23" width="24" height="23">
          <circle cx="11" cy="12" r="7" fill="#C21D56" />
          <circle cx="21.5" cy="12.5" r="6" fill="#F08BB0" />
          <circle cx="16.5" cy="21.5" r="6" fill="#54204A" />
        </svg>
        <b>{S.company}</b>
        <span className="vr-nav">
          {S.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
      </div>
      <p className="vr-title">Careers</p>
    </>
  )
}

/** Its jobs: the same list before and after. `show` is how many fit before the "see all" row (all of them if it's left out). */
function Jobs({ show }: { show?: number }) {
  return (
    <div className="vr-jobs">
      <div className="vr-filters" aria-hidden="true">
        <b>{S.jobs.length} open jobs</b>
        <span>All departments</span>
        <span>All locations</span>
      </div>
      <ul>
        {S.jobs.slice(0, show).map((j) => (
          <li key={j.title}>
            <span>
              <b>{j.title}</b>
              <small>
                {j.team}, {j.place}
              </small>
            </span>
            <span className="vr-view" aria-hidden="true">View job</span>
          </li>
        ))}
      </ul>
      <p className="vr-all">See all {S.jobs.length} open&nbsp;jobs</p>
    </div>
  )
}

/** The employer value proposition page's last step: one company's careers page before VoiceaRoo and after it. */
export function VoicearooPeek({ page, n }: { page: string; n?: number }) {
  const [first] = S.faces
  return (
    <div className="vr">
      <StepHead n={n} title={VOICEAROO_EVP.heading} sub={VOICEAROO_EVP.sub} />
      <BeforeAfterPages
        before={{
          label: VOICEAROO_EVP.before,
          page: (
            <div className="vr-win">
              <PageTop />
              <Jobs />
            </div>
          ),
        }}
        after={{
          label: VOICEAROO_EVP.after,
          page: (
            <div className="vr-win vr-win-after">
              <PageTop />
              <p className="vr-line">{keepLast(S.line)}</p>
              <div className="vr-voices">
                <p className="vr-q">{keepLast(S.question)}</p>
                <div className="vr-faces" aria-hidden="true">
                  {S.faces.map((f, i) => (
                    <span className={i ? 'vr-face' : 'vr-face vr-on'} key={f.name} style={{ '--at': f.at } as CSSProperties}>
                      <Image src={f.src} alt="" width={320} height={320} />
                      <span className="vr-tap" />
                    </span>
                  ))}
                </div>
                <p className="vr-said">
                  <span>{keepLast(`“${S.said}”`)}</span>
                  <b>{first.name}, {first.job}</b>
                </p>
                <TrackedLink href={voicearooLink(page, '/sample-careers.html')} className="vr-hear" event="voicearoo_click" side="hiring" page={`${page}-sample`} newTab>
                  <span>{keepLast(S.hear)}</span>
                  <span className="arr" aria-hidden="true">&#8599;</span>
                </TrackedLink>
              </div>
              <Jobs show={4} />
            </div>
          ),
        }}
      />
      <div className="vr-go">
        <TrackedLink href={voicearooLink(page)} className="btn btn-coral vr-btn" event="voicearoo_click" side="hiring" page={page} newTab>
          {VOICEAROO_TEAMS.button} <span className="arr" aria-hidden="true">&#8599;</span>
        </TrackedLink>
        <p className="vr-fine">{keepLast(VOICEAROO_EVP.note)}</p>
      </div>
    </div>
  )
}

/** The hiring teams page: RepVera and VoiceaRoo as one note, each with its own line and button. */
export function BuiltForTeams({ page }: { page: string }) {
  const { repvera, voicearoo } = BUILT_FOR_TEAMS
  return (
    <section className="wrap sec bft" id="repvera" aria-label={BUILT_BOTH_LABEL}>
      <p className="bft-k">{BUILT_BOTH_LABEL}</p>
      <div className="bft-two">
        <div className="bft-one">
          <h2 className="bft-h"><KeepLast text={repvera.line} size={26} /></h2>
          <p className="bft-p">{keepLast(repvera.body)}</p>
          <TrackedLink href={repveraLink(page, repvera.path)} className="btn btn-coral bft-btn" event="repvera_profile_click" side="hiring" page={page} newTab>
            {repvera.button} <span className="arr" aria-hidden="true">&#8599;</span>
          </TrackedLink>
          <TrackedLink href={REPVERA_EXAMPLE.profileUrl} className="bft-more" event="repvera_profile_click" side="hiring" page={page} newTab>
            <span>
              <span className="bft-t">See a real RepVera&nbsp;profile</span>&nbsp;<span className="arr" aria-hidden="true">&#8599;</span>
            </span>
          </TrackedLink>
        </div>
        <div className="bft-one" id="voicearoo">
          <h2 className="bft-h"><KeepLast text={voicearoo.line} size={26} /></h2>
          <p className="bft-p">{keepLast(voicearoo.body)}</p>
          <TrackedLink href={voicearooLink(page)} className="btn btn-coral bft-btn" event="voicearoo_click" side="hiring" page={page} newTab>
            {voicearoo.button} <span className="arr" aria-hidden="true">&#8599;</span>
          </TrackedLink>
          {/* Several people, never one (her rule). The link says it's a sample, since the people are made up. */}
          <TrackedLink href={voicearooLink(page, '/sample-careers.html')} className="bft-more" event="voicearoo_click" side="hiring" page={`${page}-sample`} newTab>
            <span className="bft-faces" aria-hidden="true">
              {S.faces.slice(0, 4).map((f) => (
                <Image src={f.src} alt="" width={96} height={96} key={f.name} />
              ))}
            </span>
            <span>
              <span className="bft-t">{keepLast(S.link)}</span>&nbsp;<span className="arr" aria-hidden="true">&#8599;</span>
            </span>
          </TrackedLink>
          <p className="bft-fine">{keepLast(S.caption)}</p>
        </div>
      </div>
    </section>
  )
}

export const voicearooPeekCss = `
  .vr p,.vr h3,.vr ul{margin:0;}
  .vr-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,3.4vw,48px);margin-top:48px;}
  .vr-side{min-width:0;cursor:zoom-in;}
  /* The page in hand grows from its outer edge and the other shrinks toward its own, so they never overlap. */
  .vr-grow{display:flex;flex-direction:column;height:100%;transform-origin:0 42%;transition:transform .28s cubic-bezier(.2,.7,.2,1);}
  .vr-side-after .vr-grow{transform-origin:100% 42%;}
  .vr-two[data-big="before"] .vr-side-before .vr-grow,.vr-two[data-big="after"] .vr-side-after .vr-grow{transform:scale(1.1);}
  .vr-two[data-big="before"] .vr-side-after .vr-grow,.vr-two[data-big="after"] .vr-side-before .vr-grow{transform:scale(.9);}
  .vr-top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:36px;}
  .vr .vr-when{font-size:22px;line-height:1.2;font-weight:900;letter-spacing:-0.01em;color:var(--ink-3);}
  .vr .vr-side-after .vr-when{color:var(--coral-text);}
  .vr-zoom{flex:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:10px;background:none;color:var(--ink-3);cursor:inherit;}
  .vr-zoom:focus-visible{outline:3px solid var(--indigo);outline-offset:2px;}
  .vr-win{flex:1;display:flex;flex-direction:column;margin-top:10px;overflow:hidden;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:20px;}
  .vr-win-after{box-shadow:8px 8px 0 var(--coral);}
  .vr-bar{display:flex;align-items:center;gap:9px;padding:13px 20px;border-bottom:1px solid #E4E1DA;font-size:16px;line-height:1.3;}
  .vr-bar svg{flex:none;}
  .vr-bar b{font-weight:800;}
  .vr-nav{display:flex;gap:16px;margin-left:auto;font-size:13.5px;font-weight:600;color:var(--ink-3);}
  .vr-nav > :last-child{color:var(--ink);border-bottom:2px solid #54204A;}
  .vr .vr-title{padding:13px 20px 0;font-size:25px;line-height:1.2;font-weight:800;letter-spacing:-0.01em;}
  .vr .vr-line{padding:6px 20px 2px;font-size:18px;line-height:1.4;font-weight:600;color:var(--ink);text-wrap:pretty;}
  .vr-jobs{flex:1;display:flex;flex-direction:column;padding:10px 20px 12px;}
  .vr-filters{display:flex;align-items:center;gap:8px;padding-bottom:10px;font-size:13.5px;line-height:1.3;color:var(--ink-2);}
  .vr-filters b{margin-right:auto;font-size:15px;font-weight:700;color:var(--ink);}
  .vr-filters span{position:relative;padding:6px 26px 6px 10px;border:1px solid #C9C5BC;border-radius:6px;white-space:nowrap;}
  .vr-filters span::after{content:"";position:absolute;right:11px;top:10px;width:6px;height:6px;border:solid var(--ink-3);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);}
  .vr .vr-jobs ul{flex:1;display:flex;flex-direction:column;padding:0;list-style:none;}
  .vr-jobs li{flex:1;display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0;padding:6px 0;border-top:1px solid #E4E1DA;font-size:16px;line-height:1.3;}
  .vr-jobs li b{display:block;font-weight:700;}
  .vr-jobs li small{display:block;font-size:14px;color:var(--ink-3);}
  .vr-view{flex:none;font-size:14px;font-weight:700;color:#54204A;text-decoration:underline;text-underline-offset:3px;}
  .vr .vr-all{padding-top:9px;border-top:1px solid #E4E1DA;font-size:14px;line-height:1.35;font-weight:700;color:#54204A;}
  .vr-side-before .vr-all,.vr-side-after li:nth-child(n+4){display:none;}
  .vr-voices{margin-top:10px;border-block:1px solid #E4E1DA;}
  .vr .vr-q{padding:10px 20px;font-size:20px;line-height:1.25;font-weight:900;letter-spacing:-0.01em;text-wrap:pretty;}
  .vr-faces{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;background:#fff;}
  .vr-face{position:relative;display:block;}
  .vr-face img{display:block;width:100%;height:auto;aspect-ratio:1.28;object-fit:cover;object-position:50% var(--at,45%);background:var(--coral-tint);}
  .vr-on::after{content:"";position:absolute;inset:0;border:5px solid var(--coral);}
  .vr-tap{position:absolute;z-index:1;right:10px;bottom:10px;width:32px;height:32px;border:2px solid var(--ink);border-radius:50%;background:#fff;}
  .vr-tap::after{content:"";position:absolute;left:10px;top:7px;border-left:11px solid var(--ink);border-block:7px solid transparent;}
  .vr-on .vr-tap{right:13px;bottom:13px;background:var(--coral);}
  .vr .vr-said{padding:10px 20px 9px;font-size:18px;line-height:1.35;font-weight:700;}
  .vr-said > span{display:block;text-wrap:pretty;}
  .vr-said b{display:block;margin-top:2px;font-size:15px;font-weight:600;color:var(--ink-2);}
  .vr-hear{display:flex;align-items:center;gap:10px;min-height:48px;padding:10px 20px;background:var(--coral-tint);color:var(--ink);font-size:17px;line-height:1.3;font-weight:800;text-decoration:none;cursor:pointer;}
  .vr-hear:hover > span:first-child{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;}
  .vr-hear:focus-visible{outline:3px solid var(--indigo);outline-offset:-3px;}
  .vr-go{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;margin-top:80px;}
  .vr .vr-btn{font-size:17px;padding:17px 24px;}
  .vr .vr-fine{flex:1 1 300px;font-size:15px;line-height:1.5;color:var(--ink-3);text-wrap:balance;}
  @media(max-width:1000px){
    .vr-face img{aspect-ratio:1.12;}
    .vr-tap{width:24px;height:24px;right:5px;bottom:5px;}
    .vr-tap::after{left:7px;top:5px;border-left-width:8px;border-block-width:5px;}
    .vr-on .vr-tap{right:7px;bottom:7px;}
    .vr-nav > :not(:last-child){display:none;}.vr-filters span:last-child{display:none;}
  }
  @media(max-width:760px){
    .vr-two{grid-template-columns:minmax(0,1fr);gap:30px;margin-top:26px;}
    .vr .vr-when{font-size:20px;}
    .vr-zoom{width:44px;height:44px;margin-right:-8px;}
    .vr-win{margin-top:4px;border-radius:16px;}
    .vr-win-after{box-shadow:6px 6px 0 var(--coral);}
    /* Stacked, each page sits a little small, in line with the heading, and a tap brings it out to the edges of the screen. */
    .vr-grow,.vr-side-after .vr-grow{width:97%;height:auto;transform-origin:29% 50%;}
    .vr-two[data-big="before"] .vr-side-before .vr-grow,.vr-two[data-big="after"] .vr-side-after .vr-grow{transform:scale(1.08);position:relative;z-index:2;}
    .vr-two[data-big="before"] .vr-side-after .vr-grow,.vr-two[data-big="after"] .vr-side-before .vr-grow{transform:none;}
    .vr-side{transition:margin .28s cubic-bezier(.2,.7,.2,1);}
    .vr-two[data-big="before"] .vr-side-before,.vr-two[data-big="after"] .vr-side-after{margin-block:var(--room,40px);}
    .vr-bar{padding:10px 14px;font-size:15px;}
    .vr .vr-title{padding:14px 16px 0;font-size:22px;}
    .vr .vr-line{padding:5px 16px 2px;font-size:16px;}
    .vr-jobs{padding:10px 16px 14px;}
    .vr-jobs li{padding:8px 0;font-size:15px;}
    .vr-jobs li small{font-size:13.5px;}
    .vr-side-before li:nth-child(n+5){display:none;}
    .vr-side-before .vr-all{display:block;}
    .vr .vr-q{padding:12px 16px;font-size:18px;}
    .vr .vr-said{padding:12px 16px 11px;font-size:16px;}
    .vr-hear{padding:10px 16px;font-size:16px;}
    .vr-side-after li:nth-child(n+4){display:flex;}
    .vr-go{margin-top:44px;}
  }
  @media(max-width:359px){.vr .sl-h{font-size:34px;}}
  @media (prefers-reduced-motion: reduce){.vr-grow,.vr-side{transition:none;}}
`

export const builtForTeamsCss = `
  .bft-k{margin:0;font-size:15px;line-height:1.4;font-weight:800;color:var(--coral-text);}
  .bft-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:20px;}
  .bft-one{display:grid;grid-template-rows:subgrid;grid-row:span 5;align-content:start;justify-items:start;padding-left:28px;border-left:4px solid var(--coral);scroll-margin-top:80px;}
  .bft-one:first-child{padding-right:clamp(32px,4vw,56px);}
  .bft h2.bft-h{margin:0;font-size:clamp(26px,2.7vw,34px);line-height:1.15;letter-spacing:-0.02em;text-wrap:balance;}
  .bft .bft-p{margin:14px 0 0;max-width:520px;font-size:18px;line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .bft .bft-btn{margin-top:24px;font-size:16px;padding:15px 22px;}
  .bft-more{display:flex;align-items:center;gap:10px;min-height:44px;margin-top:20px;font-size:16px;line-height:1.3;font-weight:800;color:var(--ink);}
  .bft .bft-fine{margin:10px 0 0;font-size:14.5px;line-height:1.5;color:var(--ink-3);text-wrap:pretty;}
  .bft-t{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;text-decoration-color:var(--coral);}
  .bft-more:hover .bft-t{text-decoration-color:currentColor;}
  .bft-more:focus-visible{outline:3px solid var(--indigo);outline-offset:4px;border-radius:6px;}
  .bft-faces{flex:none;display:flex;}
  .bft-faces img{display:block;width:44px;height:44px;border:2px solid var(--ink);border-radius:50%;object-fit:cover;}
  .bft-faces img + img{margin-left:-12px;}
  @media(max-width:860px){.bft-two{grid-template-columns:minmax(0,1fr);gap:48px;}.bft-one{display:block;padding-left:20px;}.bft-one:first-child{padding-right:0;}}
  @media(max-width:420px){.bft-faces img:nth-child(4){display:none;}}
  @media(max-width:359px){.bft .bft-btn{padding-inline:14px;}}
`
