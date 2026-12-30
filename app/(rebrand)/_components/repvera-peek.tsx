import type { ReactNode } from 'react'
import Image from 'next/image'
import { REPVERA_EXAMPLE as R, repveraReceipts } from '@/lib/repvera-example'
import { REPVERA_SIDES, repveraLink } from '@/lib/repvera'
import { keepLast } from '@/lib/site-line'
import { TrackedLink } from './picker-track'

/**
 * A small piece of Stephanie's real RepVera profile with the button beside it
 * (Dec 30, 2026, "Fix the first five"). It replaced the full sample profile,
 * which ran several screens on four pages before anyone reached a button.
 * The whole profile is one tap away. Every word and count comes from her
 * profile (lib/repvera-example.ts). Styles: repveraPeekCss.
 */
export function RepveraPeek({
  side,
  page,
  campaign = page,
  line,
  body,
  free,
  cta,
}: {
  side: 'seekers' | 'hiring'
  /** Tags the link and the click count, so /admin shows which page sent someone over. */
  page: string
  /** The link's own tag, where RepVera already counts this page under an older name. */
  campaign?: string
  line?: string
  body?: string
  /** What the free plan gives you, where the page is about free tools. */
  free?: ReactNode
  /** A different button, e.g. the hiring answer's call with Stephanie. */
  cta?: { button: string; url: string; event: 'repvera_call_click' | 'repvera_profile_click'; under?: string }
}) {
  const s = REPVERA_SIDES[side]
  const total = repveraReceipts()
  return (
    <div className={`rp rp-${side}`}>
      <div className="rp-say">
        <h3 className="rp-line">{keepLast(line ?? s.line)}</h3>
        <p className="rp-body">{keepLast(body ?? s.body)}</p>
        {free && (
          <p className="rp-body">
            <b>Free: </b>
            {free}
          </p>
        )}
      </div>

      <figure className="rp-win">
        <div className="rp-head">
          <span className="rp-av">
            <Image src={R.photo} alt="" width={128} height={128} />
          </span>
          <div>
            <p className="rp-name">{R.name}</p>
            <p className="rp-role">{R.headline}</p>
          </div>
          <span className="rp-badge">{total} receipts</span>
        </div>
        <p className="rp-known">
          Known for <mark>{R.knownFor}</mark>.
        </p>
        <p className="rp-k">How people describe her</p>
        <ul className="rp-words">
          {R.words.slice(0, 5).map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <p className="rp-k">Who said it</p>
        <p className="rp-who">{R.who.slice(0, 4).map(([label, n]) => `${label} ${n}`).join(' · ')}, and more</p>
        <figcaption>{keepLast(`From Stephanie’s own RepVera profile, ${R.asOf}.`)}</figcaption>
      </figure>

      <div className="rp-act">
        <TrackedLink href={cta?.url ?? repveraLink(campaign, s.path)} className={`btn ${side === 'seekers' ? 'btn-indigo' : 'btn-coral'}`} event={cta?.event ?? 'repvera_profile_click'} side={side} page={page} newTab>
          {cta?.button ?? s.button} <span className="arr">&#8599;</span>
        </TrackedLink>
        <TrackedLink href={R.profileUrl} className="tl" event="repvera_profile_click" side={side} page={page} newTab>
          See the whole profile <span className="arr">&#8599;</span>
        </TrackedLink>
        {cta?.under && <p className="rp-fine">{keepLast(cta.under)}</p>}
        <p className="rp-fine">{keepLast('I built RepVera, so I don’t give it a score. Take a look and decide for yourself.')}</p>
      </div>
    </div>
  )
}

export const repveraPeekCss = `
  .rp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-areas:"say win" "act win";grid-template-rows:auto 1fr;gap:26px clamp(32px,5vw,72px);margin-top:32px;align-items:start;}
  .rp-say{grid-area:say;}
  .rp-act{grid-area:act;display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;}
  .rp .rp-line{margin:0;font-size:clamp(24px,2.6vw,32px);line-height:1.2;font-weight:900;letter-spacing:-0.015em;color:var(--ink);text-wrap:balance;}
  .rp .rp-body{margin:14px 0 0;font-size:18px;line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .rp-body b{color:var(--ink);}
  .rp-body a{color:inherit;text-decoration:underline;text-underline-offset:3px;}
  .rp-body a:hover{text-decoration-thickness:2px;}
  .rp-act .btn{font-size:17px;padding:17px 24px;}
  .rp-act .tl{font-size:16px;font-weight:700;}
  .rp .rp-fine{flex-basis:100%;margin:0;font-size:14.5px;line-height:1.5;color:var(--ink-3);text-wrap:pretty;}

  .rp-win{grid-area:win;margin:0;padding:clamp(20px,2.6vw,30px);background:#fff;border:3px solid var(--ink);border-radius:20px;box-shadow:8px 8px 0 var(--ink);}
  .rp-head{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center;}
  .rp-av{position:relative;width:64px;height:64px;border-radius:50%;border:3px solid var(--ink);overflow:hidden;background:var(--lavender);}
  .rp-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .rp-win p{margin:0;}
  .rp-win .rp-name{font-size:20px;line-height:1.2;font-weight:900;color:var(--ink);}
  .rp-win .rp-role{margin-top:2px;font-size:15px;font-weight:700;color:var(--ink-2);}
  .rp-badge{padding:7px 12px;border:2px solid var(--ink);border-radius:999px;background:var(--ok-bright);font-size:14px;line-height:1.2;font-weight:900;color:var(--ink);white-space:nowrap;}
  .rp-win .rp-known{margin-top:20px;font-size:clamp(21px,2vw,25px);line-height:1.3;font-weight:900;letter-spacing:-0.01em;color:var(--ink);text-wrap:balance;}
  .rp-known mark{background:linear-gradient(transparent 58%,var(--indigo-tint) 58%);color:inherit;padding:0;}
  .rp-hiring .rp-known mark{background:linear-gradient(transparent 58%,var(--coral-tint) 58%);}
  .rp-win .rp-k{margin-top:18px;font-size:14px;font-weight:900;color:var(--ink-2);}
  .rp-words{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 0;padding:0;list-style:none;}
  .rp-words li{padding:5px 11px;border:1.5px solid var(--rule-2);border-radius:999px;background:var(--paper);font-size:14.5px;font-weight:700;color:var(--ink);}
  .rp-win .rp-who{margin-top:6px;font-size:15.5px;line-height:1.5;font-weight:700;color:var(--ink);}
  .rp-win figcaption{margin-top:18px;padding-top:12px;border-top:1px solid var(--rule);font-size:13.5px;line-height:1.45;color:var(--ink-3);}
  @media(max-width:860px){
    .rp{grid-template-columns:minmax(0,1fr);grid-template-areas:"say" "win" "act";grid-template-rows:none;}
    .rp-win{box-shadow:6px 6px 0 var(--ink);}
  }
  @media(min-width:421px) and (max-width:560px){.rp-words li:nth-child(5){display:none;}}
  @media(max-width:420px){.rp-head{grid-template-columns:auto minmax(0,1fr);}.rp-badge{grid-column:1 / -1;justify-self:start;}}
`
