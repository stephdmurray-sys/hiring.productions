import Image from 'next/image'
import { repveraLink } from '@/lib/repvera'
import { REPVERA_EXAMPLE } from '@/lib/repvera-example'
import { keepLast } from '@/lib/site-line'
import { BUILT_BOTH_LABEL, BUILT_FOR_TEAMS, VOICEAROO_EVP, VOICEAROO_SAMPLE as S, VOICEAROO_TEAMS, voicearooLink } from '@/lib/voicearoo'
import { KeepLast } from './keep-last'
import { TrackedLink } from './picker-track'
import { StepHead } from './tool-hero'

/**
 * Where hiring teams see VoiceaRoo (Stephanie, Jan 1, 2027). Two spots, both outside any ranking and both with her
 * note that she built it: a before and after on the employer value proposition page, where a company has just worked out
 * why people like working there, and a short one beside RepVera on the hiring teams page. Words: lib/voicearoo.ts.
 */

/** The top of the made-up company's careers page, the same on both, so it reads as one page before and after. */
function CompanyBar() {
  return (
    <span className="vr-bar">
      <svg viewBox="4 5 24 23" width="24" height="23" aria-hidden="true">
        <circle cx="11" cy="12" r="7" fill="#C21D56" />
        <circle cx="21.5" cy="12.5" r="6" fill="#F08BB0" />
        <circle cx="16.5" cy="21.5" r="6" fill="#54204A" />
      </svg>
      <b>{S.company}</b>
      <span>Careers</span>
    </span>
  )
}

/** The employer value proposition page: one company's careers page before VoiceaRoo and after it. */
export function VoicearooPeek({ page }: { page: string }) {
  const [first] = S.faces
  return (
    <div className="vr">
      <StepHead title={VOICEAROO_EVP.heading} />
      <div className="vr-two">
        <div className="vr-side">
          <h3 className="vr-when">{VOICEAROO_EVP.before}</h3>
          <div className="vr-win">
            <CompanyBar />
            <Image className="vr-stock" src={S.before.photo} alt="Five people in scrubs and white coats, arms crossed, smiling at the camera" width={1200} height={800} />
            <div className="vr-pitch">
              <b>{S.before.heading}</b>
              <p>{keepLast(S.before.body)}</p>
            </div>
          </div>
        </div>
        <div className="vr-side">
          <h3 className="vr-when vr-when-after">{VOICEAROO_EVP.after}</h3>
          <TrackedLink href={voicearooLink(page, '/sample-careers.html')} className="vr-win vr-win-after" event="voicearoo_click" side="hiring" page={`${page}-sample`} newTab>
            <CompanyBar />
            <span className="vr-q">{keepLast(S.question)}</span>
            <span className="vr-faces" aria-hidden="true">
              {S.faces.map((f, i) => (
                <span className={i ? 'vr-face' : 'vr-face vr-on'} key={f.name}>
                  <Image src={f.src} alt="" width={320} height={320} />
                  <span className="vr-tap" />
                </span>
              ))}
            </span>
            <span className="vr-said">
              <span>{keepLast(`“${S.said}”`)}</span>
              <b>{first.name}, {first.job}</b>
            </span>
            <span className="vr-hear">
              <span className="vr-play" aria-hidden="true" />
              <span>{keepLast(S.hear)}</span>
              <span className="arr" aria-hidden="true">&#8599;</span>
            </span>
          </TrackedLink>
        </div>
      </div>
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
  .vr p,.vr h3{margin:0;}
  .vr .sl-h{max-width:none;}
  .vr-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,3.4vw,48px);margin-top:36px;}
  .vr-side{display:flex;flex-direction:column;min-width:0;}
  .vr .vr-when{font-size:22px;line-height:1.2;font-weight:900;letter-spacing:-0.01em;color:var(--ink-3);}
  .vr .vr-when-after{color:var(--coral-text);}
  .vr-win{flex:1;display:flex;flex-direction:column;margin-top:14px;overflow:hidden;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:20px;text-decoration:none;}
  .vr-win-after{box-shadow:8px 8px 0 var(--coral);transition:transform .12s ease,box-shadow .12s ease;}
  .vr-win-after:hover{transform:translate(-2px,-2px);box-shadow:10px 10px 0 var(--coral);}
  .vr-win-after:active{transform:translate(2px,2px);box-shadow:4px 4px 0 var(--coral);}
  .vr-win-after:focus-visible{outline:3px solid var(--indigo);outline-offset:4px;}
  .vr-bar{display:flex;align-items:center;gap:9px;padding:13px 20px;border-bottom:1px solid var(--line,#E4E1DA);font-size:16px;line-height:1.3;}
  .vr-bar svg{flex:none;}
  .vr-bar b{font-weight:800;}
  .vr-bar > span{margin-left:auto;font-size:14px;font-weight:600;color:var(--ink-3);}
  .vr-stock{display:block;flex:1 1 auto;width:100%;height:0;min-height:300px;object-fit:cover;object-position:38% 10%;}
  .vr-pitch{padding:18px 20px 24px;}
  .vr-pitch > b{display:block;font-size:clamp(21px,2vw,25px);line-height:1.2;font-weight:800;letter-spacing:-0.01em;}
  .vr .vr-pitch p{margin-top:8px;font-size:16px;line-height:1.5;color:var(--ink-2);text-wrap:pretty;}
  .vr-q{display:block;padding:18px 20px;font-size:clamp(21px,2vw,25px);line-height:1.2;font-weight:900;letter-spacing:-0.01em;text-wrap:pretty;}
  .vr-faces{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;background:#fff;}
  .vr-face{position:relative;display:block;}
  .vr-face img{display:block;width:100%;height:auto;aspect-ratio:1.12;object-fit:cover;object-position:50% 25%;background:var(--coral-tint);}
  .vr-on::after{content:"";position:absolute;inset:0;border:5px solid var(--coral);}
  .vr-tap{position:absolute;z-index:1;right:10px;bottom:10px;width:32px;height:32px;border:2px solid var(--ink);border-radius:50%;background:#fff;}
  .vr-tap::after{content:"";position:absolute;left:10px;top:7px;border-left:11px solid var(--ink);border-block:7px solid transparent;}
  .vr-on .vr-tap{right:13px;bottom:13px;background:var(--coral);}
  .vr-said{display:block;padding:18px 20px 16px;font-size:19px;line-height:1.35;font-weight:700;}
  .vr-said > span{display:block;text-wrap:pretty;}
  .vr-said b{display:block;margin-top:5px;font-size:15px;font-weight:600;color:var(--ink-2);}
  .vr-hear{display:flex;align-items:center;gap:13px;margin-top:auto;padding:14px 20px;background:var(--coral-tint);font-size:17px;line-height:1.3;font-weight:800;}
  .vr-win:hover .vr-hear > span:nth-child(2){text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;}
  .vr-play{flex:none;position:relative;width:40px;height:40px;border:2px solid var(--ink);border-radius:50%;background:#fff;}
  .vr-play::after{content:"";position:absolute;left:14px;top:10px;border-left:13px solid var(--ink);border-block:8px solid transparent;}
  .vr-hear .arr{margin-left:auto;}
  .vr-go{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;margin-top:44px;}
  .vr .vr-btn{font-size:17px;padding:17px 24px;}
  .vr .vr-fine{flex:1 1 300px;font-size:15px;line-height:1.5;color:var(--ink-3);text-wrap:balance;}
  @media(max-width:960px){.vr-face img{aspect-ratio:1;}}
  @media(max-width:760px){
    .vr-face img{aspect-ratio:1.12;}
    .vr-two{grid-template-columns:minmax(0,1fr);gap:26px;margin-top:26px;}
    .vr .vr-when{font-size:20px;}
    .vr-win{margin-top:10px;border-radius:16px;}
    .vr-win-after{margin-right:6px;box-shadow:6px 6px 0 var(--coral);}
    .vr-side:first-child .vr-win{margin-right:6px;}
    .vr-bar{padding:10px 14px;font-size:15px;}
    .vr-stock{flex:none;height:auto;min-height:0;aspect-ratio:1.9;object-position:50% 0;}
    .vr-pitch{padding:14px 16px 16px;}
    .vr .vr-pitch p{margin-top:5px;font-size:15px;line-height:1.45;}
    .vr-q{padding:14px 16px;font-size:20px;}
    .vr-tap{width:24px;height:24px;right:5px;bottom:5px;}
    .vr-tap::after{left:7px;top:5px;border-left-width:8px;border-block-width:5px;}
    .vr-on .vr-tap{right:8px;bottom:8px;}
    .vr-said{padding:13px 16px 12px;font-size:17px;}
    .vr-hear{padding:11px 16px;font-size:16px;}
    .vr-go{margin-top:34px;}
  }
  @media (prefers-reduced-motion: reduce){.vr-win-after,.vr-win-after:hover,.vr-win-after:active{transition:none;transform:none;}}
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
