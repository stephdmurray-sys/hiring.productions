import type { ReactNode } from 'react'
import { Dots, Squiggle, Zigzag, retroCss } from './retro'
import { headParts, keepLast, keepLastHead } from '@/lib/site-line'
import type { FreeTool } from '@/lib/evidence/kit'

/**
 * The colored hero for the free tool pages: the side's color, the 80s
 * shapes anchored to its edges, and a sticker. Its styles (heroCss) ship in
 * toolPageCss, so any page that renders it gets them; short lists share
 * them through shortListCss, so both read as one family. (Dec 3, 2026: the
 * LinkedIn Alumni guide loaded only toolPageCss while the styles lived in
 * short-list.tsx, and its shapes rendered page-wide.)
 */
export function ToolHero({ side, crumbs, sticker, title, dek, dateline }: { side: 'seekers' | 'hiring'; crumbs: ReactNode; sticker?: string; title: string; dek: string; dateline?: string }) {
  return (
    <header className={`sl-hero sl-hero-${side}`}>
      <div className="wrap sl-hero-in">
        <Dots className="slh-dots" />
        <Zigzag className="slh-zig" />
        <Squiggle className="slh-squig" />
        <p className="crumbs">{crumbs}</p>
        {sticker && <p className="sl-sticker">{sticker}</p>}
        <h1 className="display">{keepLastHead(title)}</h1>
        <p className="dek">{keepLast(dek)}</p>
        {dateline && <p className="dateline">{dateline}</p>}
      </div>
    </header>
  )
}

/**
 * A section heading's words with the last two held together, released only on phones too narrow for them
 * (headParts works out where). Above that width the heading never ends on one word; below it, it never runs off the screen.
 */
export function KeepLastHead({ text, besideBadge }: { text: string; besideBadge: boolean }) {
  const { head, pair, releaseBelow } = headParts(text, besideBadge)
  if (!pair) return <>{head}</>
  return (
    <>
      {head}
      <span className={releaseBelow ? `kl kl-${releaseBelow}` : 'kl'}>{pair}</span>
    </>
  )
}

/** A numbered section heading, the same as on the short lists. */
export function StepHead({ n, title, sub }: { n?: number; title: string; sub?: string }) {
  // Numbers only where the sections are steps a visitor takes in order.
  return (
    <div className={n ? 'sl-head' : 'sl-head sl-head-plain'}>
      {n ? (
        <span className="sl-num sl-num-big" aria-hidden="true">
          {n}
        </span>
      ) : null}
      <div>
        <h2 className="sl-h">
          <KeepLastHead text={title} besideBadge={!!n} />
        </h2>
        {sub && <p className="lead">{keepLast(sub)}</p>}
      </div>
    </div>
  )
}

/** The site's own free tools, as cards. */
export function FreeCards({ items }: { items: FreeTool[] }) {
  return (
    <div className="free-grid">
      {items.map((f) => (
        <a className="kit-free" href={f.href} key={f.href}>
          <span>
            <b>{keepLast(f.title)}</b>
            <span>{keepLast(f.detail)}</span>
          </span>
          <span className="arr" aria-hidden="true">
            &rarr;
          </span>
        </a>
      ))}
    </div>
  )
}

/** The hero's own styles: its colors, the shapes' placement and the sticker. */
export const heroCss = `
  .sl-hero{position:relative;overflow:hidden;padding:clamp(40px,6vw,80px) 0 clamp(48px,6vw,84px);border-bottom:3px solid var(--ink);}
  .sl-hero-seekers{background:var(--indigo);color:#fff;}
  .sl-hero-hiring{background:var(--coral);color:var(--coral-deep);}
  .sl-hero-in{position:relative;}
  .sl-hero .crumbs,.sl-hero .crumbs a,.sl-hero .dek,.sl-hero .dateline{color:inherit;}
  .sl-hero .crumbs a{text-decoration-color:currentColor;}
  .sl-hero h1{position:relative;z-index:2;color:inherit;max-width:900px;}
  .sl-hero .dek{position:relative;z-index:2;}
  .sl-hero :focus-visible{outline-color:currentColor;}
  .sl-sticker{position:relative;z-index:2;display:inline-block;margin:6px 0 18px;padding:9px 14px 8px;font-weight:900;font-size:14px;line-height:1;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;border:3px solid var(--ink);border-radius:10px;box-shadow:4px 4px 0 var(--ink);transform:rotate(-4deg);animation:sl-st-in .7s cubic-bezier(.2,1.7,.4,1) .15s both;}
  .sl-hero-seekers .sl-sticker{background:var(--coral);color:var(--ink);}
  .sl-hero-hiring .sl-sticker{background:#fff;color:var(--ink);}
  .slh-dots{top:-6px;right:4%;}
  .slh-zig{bottom:-40px;right:0;}
  .slh-squig{display:none;}
  .sl-hero-seekers .slh-dots{color:var(--lavender);}
  .sl-hero-seekers .slh-zig{color:var(--coral);}
  .sl-hero-seekers .slh-squig{color:#fff;}
  .sl-hero-hiring .slh-dots{color:var(--ink);opacity:.5;}
  .sl-hero-hiring .slh-zig{color:var(--indigo);}
  .sl-hero-hiring .slh-squig{color:#fff;}
  @media(max-width:760px){.slh-zig{right:0;}.slh-dots{top:-30px;right:-62px;}}
  @keyframes sl-st-in{from{opacity:0;transform:rotate(-12deg) scale(.6);}to{opacity:1;transform:rotate(-4deg) scale(1);}}
  @media (prefers-reduced-motion: reduce){.sl-sticker{animation:none;}}
`

/** The numbered step heading's own styles. Indigo by default; a hiring section (sl-sec-hiring) turns the number coral. */
export const stepCss = `
  .sl-num{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;border:3px solid var(--ink);font-weight:900;font-size:17px;line-height:1;font-variant-numeric:tabular-nums;}
  .sl-num-big{width:64px;height:64px;font-size:28px;box-shadow:4px 4px 0 var(--ink);transform:rotate(-6deg);flex-shrink:0;}
  .sl-head{display:flex;align-items:flex-start;gap:22px;}
  /* The heading column may shrink beside the badge on a small phone, so the heading wraps there. */
  .sl-head > div{min-width:0;}
  /* KeepLastHead: the last two words stay on one line, except below the width where they no longer fit. */
  .kl{white-space:nowrap;}
  ${Array.from({ length: 24 }, (_, i) => 330 + i * 10).map((w) => `@media(max-width:${w - 1}px){.kl-${w}{white-space:normal;}}`).join('\n  ')}
  .sl-h{font-size:clamp(40px,5.4vw,60px);line-height:1.1;letter-spacing:-0.02em;max-width:900px;margin:4px 0 0;}
  .sl-head .lead{margin-top:12px;}
  .sl-num-big{background:var(--indigo);color:#fff;}
  @media(max-width:560px){.sl-head{gap:14px;}.sl-num-big{width:48px;height:48px;font-size:22px;}}
`

export const toolPageCss = retroCss + heroCss + stepCss + `
  .free-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:22px;margin-top:32px;}
  @media(min-width:760px){.free-grid:has(> :nth-child(4):last-child){grid-template-columns:repeat(2,minmax(0,1fr));}}
  .free-grid .kit-free{height:100%;}
  .tp-cta{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px;margin-top:28px;}
  .tp-fine{margin-top:44px;font-size:14px;font-weight:700;color:var(--ink-2);}
  .tp-signup{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:end;padding:clamp(28px,4vw,44px);border:3px solid var(--ink);border-radius:20px;box-shadow:8px 8px 0 var(--ink);}
  .tp-signup-seekers{background:var(--indigo-tint);}
  .tp-signup-hiring{background:var(--coral-tint);}
  .tp-signup .m-dots{top:-74px;right:-40px;color:var(--lavender);}
  .tp-signup > :not(.memphis){position:relative;z-index:2;}
  .tp-signup h2{margin:0;}
  @media(max-width:760px){.tp-signup{grid-template-columns:1fr;gap:20px;}.tp-signup .m-dots{right:-10px;top:-80px;}}
`

/** The $0 job search's score line and free text. */
export const freeSearchCss = `
  .fj-score{display:flex;align-items:center;gap:10px;font-family:var(--mono);font-size:14px;color:var(--ink-2);margin:0;}
  .fj-score .rec-bar{display:inline-block;width:110px;height:8px;border-radius:4px;background:var(--rule-soft);overflow:hidden;}
  .fj-score .rec-bar i{display:block;height:100%;border-radius:4px;background:var(--indigo);}
  .fj-free b{color:var(--ink);}
  .fj-up{font-size:14.5px;line-height:1.5;color:var(--ink-3);margin:0;}
  .fj-review{display:inline-block;margin-top:14px;font-size:15px;font-weight:800;}
`
