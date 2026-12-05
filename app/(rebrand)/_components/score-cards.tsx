import { Logo } from './logo'
import { WEIGHTS } from '@/lib/evidence'
import type { BoardRow } from './scoreboard'

/**
 * The homepage scoreboard as cards (Stephanie, Dec 5, 2026: "the page swallows" the logos, and the
 * tools are what the site is about). Each tool gets a card with its logo as the star: a big tile,
 * a rank sticker in the side's color, the name, the editor's tag, a big score and a bar that fills
 * as it scrolls in. Hovering a card splits the bar into the public data the score is built from, and
 * the line under it says so. Four across, so four and eight tools both sit in even rows. Takes the
 * same rows as the table scoreboard, which the longer lists on other pages still use.
 */

/** Google only has a 40-48px icon for these, so they sit smaller in their tile to stay sharp. */
const SMALL_ICONS = new Set(['jobscan.co', 'bamboohr.com'])

/**
 * The line under each bar, always on two lines (Stephanie, Dec 5, 2026): "Growing teams · reviews up
 * 38% in a year" splits at the dot, anything else at the space nearest its middle.
 */
function twoLines(sub: string): [string, string] {
  const dot = sub.indexOf(' · ')
  if (dot > 0) {
    const rest = sub.slice(dot + 3)
    return [sub.slice(0, dot), rest.charAt(0).toUpperCase() + rest.slice(1)]
  }
  const mid = sub.length / 2
  let at = -1
  for (let i = 0; i < sub.length; i++) if (sub[i] === ' ' && (at < 0 || Math.abs(i - mid) < Math.abs(at - mid))) at = i
  return at < 0 ? [sub, '\u00a0'] : [sub.slice(0, at), sub.slice(at + 1)]
}

export function ScoreCards({ title, checked, rows, side, foot }: { title: string; checked: string; rows: BoardRow[]; side: 'seekers' | 'hiring'; foot?: React.ReactNode }) {
  return (
    <div className={`sc sc-${side}`}>
      <p className="sc-head">
        <b>{title}</b>
        <span>{checked}</span>
      </p>
      <ol className="sc-grid" aria-label={title}>
        {rows.map((t, i) => (
          <li key={t.id}>
            <a className={`sc-card${t.trap ? ' trap' : ''}`} href={t.href}>
              <span className="sc-rank" aria-hidden="true">
                {i + 1}
              </span>
              <span className={`sc-logo${SMALL_ICONS.has(t.domain) ? ' sc-small' : ''}`}>
                <Logo domain={t.domain} name={t.name} size={112} />
              </span>
              <b className="sc-name">{t.name}</b>
              <span className="sc-tag">{t.tag ?? ' '}</span>
              <span className="sc-score">
                {t.score.toFixed(2)}
                <small>/5</small>
              </span>
              <span className="board-bar sc-bar" aria-hidden="true">
                <span className="bar-fill" style={{ width: `${(t.score / 5) * 100}%` }}>
                  {t.parts ? (
                    <>
                      <i className="p-u" style={{ flexGrow: WEIGHTS.user * t.parts.users }} />
                      <i className="p-m" style={{ flexGrow: WEIGHTS.market * t.parts.market }} />
                      {t.parts.critics !== undefined && <i className="p-c" style={{ flexGrow: WEIGHTS.critics * t.parts.critics }} />}
                      <i className="p-v" style={{ flexGrow: WEIGHTS.value * t.parts.value }} />
                    </>
                  ) : (
                    <i style={{ flexGrow: 1 }} />
                  )}
                </span>
              </span>
              <span className="sc-sub">
                <span className="sub-main">
                  {t.lists && t.lists.length > 0 ? (
                    <>
                      <span className="sc-l1">
                        <span className="lg-stack">
                          {t.lists.map((l) => (
                            <Logo key={l.publication} domain={l.domain} name={l.publication} size={20} round />
                          ))}
                        </span>
                        Named on
                      </span>
                      <span className="sc-l2">
                        {t.lists.length} independent list{t.lists.length === 1 ? '' : 's'}
                      </span>
                    </>
                  ) : (
                    twoLines(t.sub).map((l, k) => (
                      <span key={k} className={k ? 'sc-l2' : 'sc-l1'}>
                        {l}
                      </span>
                    ))
                  )}
                </span>
                {t.parts && (
                  <span className="sub-parts" aria-hidden="true">
                    <span>
                      <i className="k-u" />
                      Users <b>{t.parts.users.toFixed(2)}</b>
                    </span>
                    <span>
                      <i className="k-m" />
                      Popularity <b>{t.parts.market.toFixed(2)}</b>
                    </span>
                    {t.parts.critics !== undefined && (
                      <span>
                        <i className="k-c" />
                        Lists <b>{t.parts.critics.toFixed(2)}</b>
                      </span>
                    )}
                    <span>
                      <i className="k-v" />
                      Value <b>{t.parts.value.toFixed(2)}</b>
                    </span>
                  </span>
                )}
              </span>
            </a>
          </li>
        ))}
      </ol>
      {foot && <p className="sc-foot">{foot}</p>}
    </div>
  )
}

/** Needs boardCss on the page too: the bar, its fill animation and the hover split come from there. */
export const scoreCardsCss = `
  .sc-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px 16px;margin-bottom:28px;}
  .sc-head b{font-size:clamp(22px,2.2vw,26px);font-weight:900;letter-spacing:-0.015em;}
  .sc-head span{font-family:var(--mono);font-size:13px;color:var(--ink-3);}
  .sc-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(18px,2.2vw,28px);}
  .sc-grid > li{display:flex;}

  .sc-card{--side:var(--indigo);--tint:var(--indigo-tint);position:relative;flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;padding:40px 22px 24px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:24px;box-shadow:7px 7px 0 var(--side);text-decoration:none;transition:transform .16s ease,box-shadow .16s ease;}
  .sc-hiring .sc-card{--side:var(--coral);--tint:var(--coral-tint);}
  .sc-card:hover,.sc-card:focus-visible{transform:translate(-4px,-4px);box-shadow:11px 11px 0 var(--ink);}
  .sc-card:focus-visible{outline:3px solid var(--ink);outline-offset:6px;}

  /* The rank: a sticker in the side's color, half off the card's corner */
  .sc-rank{position:absolute;top:-18px;left:-14px;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--side);color:#fff;border:3px solid var(--ink);font-size:24px;font-weight:900;font-variant-numeric:tabular-nums;transform:rotate(-8deg);box-shadow:3px 3px 0 var(--ink);}
  .sc-hiring .sc-rank{color:var(--ink);}

  /* The logo is the star: a big tile on a tinted plate, tipping a little on hover */
  .sc-logo{display:grid;place-items:center;width:100%;padding:18px 0;border-radius:18px;background:var(--tint);transition:transform .2s cubic-bezier(.3,1.5,.6,1);}
  .sc-logo .lg{width:clamp(88px,8vw,112px)!important;height:clamp(88px,8vw,112px)!important;border:3px solid var(--ink);border-radius:24px;box-shadow:4px 4px 0 var(--ink);font-size:44px!important;}
  .sc-logo .lg img{inset:14%;width:72%;height:72%;}
  .sc-logo.sc-small .lg img{inset:26%;width:48%;height:48%;}
  .sc-card:hover .sc-logo .lg,.sc-card:focus-visible .sc-logo .lg{transform:rotate(-4deg) scale(1.05);}
  .sc-logo .lg{transition:transform .2s cubic-bezier(.3,1.5,.6,1);}

  .sc-name{margin-top:20px;font-size:clamp(22px,2vw,26px);font-weight:900;letter-spacing:-0.02em;line-height:1.1;}
  .sc-card:hover .sc-name{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;}
  .sc-tag{margin-top:6px;min-height:1.3em;font-size:14px;font-weight:800;line-height:1.3;color:var(--indigo-text);}
  .sc-hiring .sc-tag{color:var(--coral-text);}
  .sc-score{margin-top:auto;padding-top:18px;font-size:clamp(40px,3.6vw,48px);font-weight:900;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;}
  .sc-score small{margin-left:3px;font-size:17px;font-weight:800;letter-spacing:0;color:var(--ink-3);}
  .sc-bar{width:100%;margin-top:14px;}

  /* The line under the bar: who else names it, swapping to the score's parts on hover */
  .sc-sub{display:grid;width:100%;margin-top:12px;}
  .sc-sub > span{grid-area:1 / 1;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13.5px;line-height:1.35;color:var(--ink-3);transition:opacity .2s ease,transform .2s ease;}
  .sc-sub .sub-main{flex-direction:column;gap:2px;}
  .sc-l1,.sc-l2{display:flex;align-items:center;justify-content:center;gap:7px;min-height:22px;white-space:nowrap;}
  .sc-sub .sub-parts{display:grid;grid-template-columns:auto auto;justify-content:center;gap:2px 14px;opacity:0;transform:translateY(4px);text-align:left;}
  .sc-card:hover .sub-main,.sc-card:focus-visible .sub-main{opacity:0;transform:translateY(-4px);}
  .sc-card:hover .sub-parts,.sc-card:focus-visible .sub-parts{opacity:1;transform:none;}
  .sc-card:hover .bar-fill,.sc-card:focus-visible .bar-fill{gap:3px;}
  .sc-seekers .sc-card:not(.trap):hover .bar-fill i.p-m{background:var(--lavender);}
  .sc-seekers .sc-card:not(.trap):hover .bar-fill i.p-c{background:var(--indigo-ink);}
  .sc-seekers .sc-card:not(.trap):hover .bar-fill i.p-v{background:#CFC3FF;}
  .sc-hiring .sc-card:hover .bar-fill i.p-m{background:#FFB3C0;}
  .sc-hiring .sc-card:hover .bar-fill i.p-v{background:#FFD9E0;}
  .sc-seekers .bar-fill i{background:var(--indigo);}
  .sc-hiring .bar-fill i,.sc-card.trap .bar-fill i{background:var(--coral);}
  .sc-seekers .sub-parts .k-u{background:var(--indigo);}.sc-seekers .sub-parts .k-m{background:var(--lavender);}.sc-seekers .sub-parts .k-c{background:var(--indigo-ink);}.sc-seekers .sub-parts .k-v{background:#CFC3FF;}
  .sc-hiring .sub-parts .k-u{background:var(--coral);}.sc-hiring .sub-parts .k-m{background:#FFB3C0;}.sc-hiring .sub-parts .k-v{background:#FFD9E0;}
  .sc-card .lg-stack .lg{transition:margin .25s ease;}
  .sc-card:hover .lg-stack .lg{margin-right:3px;}
  .sc-grid li:nth-child(2) .bar-fill{animation-delay:.08s}.sc-grid li:nth-child(3) .bar-fill{animation-delay:.16s}.sc-grid li:nth-child(4) .bar-fill{animation-delay:.24s}.sc-grid li:nth-child(n+5) .bar-fill{animation-delay:.32s}
  .sc-grid.rv-wait .bar-fill{animation:none;transform:scaleX(0);}

  .sc-foot{margin-top:32px;font-size:16px;color:var(--ink-2);}
  .sc-foot b{color:var(--coral-text);}

  @media(max-width:1240px) and (min-width:1001px){.sc-card{padding-left:14px;padding-right:14px;}.sc-sub > span{font-size:12.5px;}}
  @media(max-width:1000px){.sc-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
  @media(max-width:640px){
    .sc-grid{gap:16px 14px;}
    .sc-card{padding:30px 12px 16px;border-radius:20px;box-shadow:5px 5px 0 var(--side);}
    .sc-rank{width:40px;height:40px;font-size:19px;top:-14px;left:-10px;}
    .sc-logo{padding:12px 0;border-radius:14px;}
    .sc-logo .lg{width:72px!important;height:72px!important;border-radius:18px;}
    .sc-name{margin-top:14px;font-size:18px;}
    .sc-tag{font-size:12.5px;}
    .sc-score{padding-top:12px;font-size:32px;}
    .sc-score small{font-size:14px;}
    .sc .sc-bar{display:block;margin-top:10px;height:8px;}
    /* Too narrow for two whole lines: the card keeps its logo, name, tag, score and bar. */
    .sc-sub{display:none;}
  }
  @media(prefers-reduced-motion:reduce){.sc-card,.sc-logo,.sc-logo .lg,.sc-sub > span{transition:none;}.sc-grid.rv-wait .bar-fill{transform:none;}}
`
