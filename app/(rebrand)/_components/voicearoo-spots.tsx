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
 * note that she built it: a full section on the employer value proposition page, where a company has just worked out
 * why people like working there, and a short one beside RepVera on the hiring teams page. Words: lib/voicearoo.ts.
 */

/** The employer value proposition page: what it is on the left, VoiceaRoo's sample careers page on the right. */
export function VoicearooPeek({ page }: { page: string }) {
  return (
    <div className="vr">
      <div className="vr-say">
        <StepHead title={VOICEAROO_EVP.heading} />
        <p className="vr-k">{VOICEAROO_EVP.label}</p>
        {VOICEAROO_EVP.lines.map((l) => (
          <p className="vr-body" key={l}>
            {keepLast(l)}
          </p>
        ))}
        <TrackedLink href={voicearooLink(page)} className="btn btn-coral vr-btn" event="voicearoo_click" side="hiring" page={page} newTab>
          {VOICEAROO_TEAMS.button} <span className="arr" aria-hidden="true">&#8599;</span>
        </TrackedLink>
        <p className="vr-fine">{keepLast(VOICEAROO_EVP.note)}</p>
      </div>
      <figure className="vr-fig">
        <TrackedLink href={voicearooLink(page, '/sample-careers.html')} className="vr-win" event="voicearoo_click" side="hiring" page={`${page}-sample`} newTab>
          <span className="vr-q">{keepLast(S.question)}</span>
          <span className="vr-faces" aria-hidden="true">
            {S.faces.map((f) => (
              <span className="vr-face" key={f.name}>
                <Image src={f.src} alt="" width={320} height={320} />
                <span className="vr-name">
                  <b>{f.name}</b> {f.job}
                </span>
              </span>
            ))}
          </span>
          <span className="vr-hear">
            <span className="vr-play" aria-hidden="true" />
            <span>{keepLast(S.link)}</span>
            <span className="arr" aria-hidden="true">&#8599;</span>
          </span>
        </TrackedLink>
        <figcaption>{keepLast(S.caption)}</figcaption>
      </figure>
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
  .vr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:36px clamp(36px,5vw,72px);align-items:center;}
  .vr p{margin:0;}
  .vr .vr-k{margin-top:24px;font-size:15px;line-height:1.4;font-weight:800;color:var(--coral-text);}
  .vr .vr-body{margin-top:16px;max-width:520px;font-size:18px;line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .vr .vr-k + .vr-body{margin-top:14px;font-size:20px;line-height:1.5;font-weight:600;color:var(--ink);}
  .vr .vr-btn{margin-top:28px;font-size:17px;padding:17px 24px;}
  .vr .vr-fine{margin-top:20px;max-width:460px;font-size:14.5px;line-height:1.5;color:var(--ink-3);text-wrap:pretty;}
  .vr-fig{margin:0;}
  .vr-win{display:block;overflow:hidden;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:20px;box-shadow:8px 8px 0 var(--ink);text-decoration:none;transition:transform .12s ease,box-shadow .12s ease;}
  .vr-win:hover{transform:translate(-2px,-2px);box-shadow:10px 10px 0 var(--ink);}
  .vr-win:active{transform:translate(2px,2px);box-shadow:4px 4px 0 var(--ink);}
  .vr-win:focus-visible{outline:3px solid var(--indigo);outline-offset:4px;}
  .vr-q{display:block;padding:20px 22px 18px;font-size:clamp(19px,1.7vw,22px);line-height:1.25;font-weight:900;letter-spacing:-0.01em;text-wrap:balance;}
  .vr-faces{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;background:var(--ink);border-block:3px solid var(--ink);}
  .vr-face{display:block;background:#fff;}
  .vr-face img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;background:var(--coral-tint);}
  .vr-name{display:block;padding:9px 12px 11px;font-size:14px;line-height:1.3;font-weight:600;color:var(--ink-2);}
  .vr-name b{display:block;font-weight:900;color:var(--ink);}
  .vr-hear{display:flex;align-items:center;gap:13px;padding:16px 22px;font-size:17px;line-height:1.3;font-weight:800;}
  .vr-win:hover .vr-hear > span:nth-child(2){text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;}
  .vr-play{flex:none;position:relative;width:40px;height:40px;border:2px solid var(--ink);border-radius:50%;background:#fff;}
  .vr-play::after{content:"";position:absolute;left:14px;top:10px;border-left:13px solid var(--ink);border-block:8px solid transparent;}
  .vr-hear .arr{margin-left:auto;}
  .vr-fig figcaption{margin-top:20px;font-size:14.5px;line-height:1.5;color:var(--ink-3);}
  @media(max-width:900px){.vr{grid-template-columns:minmax(0,1fr);}.vr-win{box-shadow:6px 6px 0 var(--ink);}.vr-fig{max-width:600px;padding-right:6px;}}
  @media(max-width:480px){.vr-q{padding:16px 16px 14px;}.vr-hear{padding:14px 16px;font-size:16px;}.vr-name{padding:8px 8px 10px;font-size:13px;}}
  @media (prefers-reduced-motion: reduce){.vr-win,.vr-win:hover,.vr-win:active{transition:none;transform:none;}}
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
