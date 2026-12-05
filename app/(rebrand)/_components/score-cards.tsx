import { Logo } from './logo'
import { WEIGHTS } from '@/lib/evidence'
import type { BoardRow } from './scoreboard'

/**
 * The homepage scoreboard as a podium (Stephanie, Dec 5, 2026: "the page swallows" the logos; then
 * she wanted it to feel like an award-winning site). The number one tool stands alone on a dark
 * stage under a spotlight that switches on as the board scrolls in. Every other tool lines up beside
 * it as a row: rank sticker, logo, name, tag, score and a bar that fills. Three rows deep on both
 * tabs (one column of resume tools, two of applicant tracking systems), so switching tabs never
 * changes the board's height. Hovering a card splits its bar into the public data the score is built
 * from. Takes the same rows as the table scoreboard, which the longer lists on other pages still use.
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
  return at < 0 ? [sub, ' '] : [sub.slice(0, at), sub.slice(at + 1)]
}

/** Hyphens in a tag never break a line ("up-and-coming" stays whole). */
const tagText = (tag?: string) => (tag ? tag.replace(/-/g, '‑') : ' ')

function Meter({ t }: { t: BoardRow }) {
  return (
    <span className="sc-meter">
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
    </span>
  )
}

function Sub({ t }: { t: BoardRow }) {
  return (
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
  )
}

function LogoTile({ t }: { t: BoardRow }) {
  return (
    <span className={`sc-logo${SMALL_ICONS.has(t.domain) ? ' sc-small' : ''}`}>
      <Logo domain={t.domain} name={t.name} size={112} />
    </span>
  )
}

export function ScoreCards({ title, checked, rows, side, foot }: { title: string; checked: string; rows: BoardRow[]; side: 'seekers' | 'hiring'; foot?: React.ReactNode }) {
  const [star, ...rest] = rows
  if (!star) return null
  // Three rows deep beside the star: one column for up to three tools, two for up to six.
  const cols = Math.max(1, Math.ceil(rest.length / 3))
  return (
    <div className={`sc sc-${side}`}>
      <p className="sc-head">
        <b>{title}</b>
        <span>{checked}</span>
      </p>
      <ol className="sc-grid" aria-label={title} data-cols={cols}>
        <li className="sc-li-star">
          <a className={`sc-card sc-star${star.trap ? ' trap' : ''}`} href={star.href}>
            <span className="sc-rank" aria-hidden="true">
              1
            </span>
            <span className="sc-stage" aria-hidden="true">
              <span className="sc-beam" />
              <span className="sc-pool" />
              <LogoTile t={star} />
            </span>
            <span className="sc-info">
              <b className="sc-name">{star.name}</b>
              <span className="sc-tag">{tagText(star.tag)}</span>
              <Meter t={star} />
              <Sub t={star} />
            </span>
          </a>
        </li>
        {rest.map((t, i) => (
          <li key={t.id} className="sc-li-row">
            <a className={`sc-card sc-row${t.trap ? ' trap' : ''}`} href={t.href}>
              <span className="sc-rank" aria-hidden="true">
                {i + 2}
              </span>
              <LogoTile t={t} />
              <b className="sc-name">{t.name}</b>
              <span className="sc-tag">{tagText(t.tag)}</span>
              <Sub t={t} />
              <Meter t={t} />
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
  .sc-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px 16px;margin-bottom:36px;}
  .sc-head b{font-size:clamp(22px,2.2vw,26px);font-weight:900;letter-spacing:-0.015em;}
  .sc-head span{font-family:var(--mono);font-size:13px;color:var(--ink-3);}

  /* The podium: the star on the left, three rows deep, every other tool lined up beside it. */
  .sc-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);grid-auto-rows:1fr;gap:22px clamp(28px,3vw,40px);}
  .sc-grid[data-cols="2"]{grid-template-columns:minmax(0,.9fr) repeat(2,minmax(0,.55fr));column-gap:clamp(24px,2.4vw,32px);}
  .sc-grid > li{display:flex;min-width:0;container-type:inline-size;}
  .sc-li-star{grid-row:span 3;}

  .sc-card{--side:var(--indigo);--tint:var(--indigo-tint);--stage:var(--indigo-ink);position:relative;flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:24px;box-shadow:7px 7px 0 var(--side);text-decoration:none;transition:transform .16s ease,box-shadow .16s ease;}
  .sc-hiring .sc-card{--side:var(--coral);--tint:var(--coral-tint);--stage:var(--coral-deep);}
  .sc-card:hover,.sc-card:focus-visible{transform:translate(-4px,-4px);box-shadow:11px 11px 0 var(--ink);}
  .sc-card:focus-visible{outline:3px solid var(--ink);outline-offset:6px;}

  /* The rank: a sticker in the side's color, half off the card's corner */
  .sc-rank{position:absolute;z-index:3;top:-16px;left:-14px;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--side);color:#fff;border:3px solid var(--ink);font-size:20px;font-weight:900;font-variant-numeric:tabular-nums;transform:rotate(-8deg);box-shadow:3px 3px 0 var(--ink);}
  .sc-hiring .sc-rank{color:var(--ink);}
  .sc-star .sc-rank{top:-22px;left:-18px;width:64px;height:64px;font-size:30px;}

  .sc-logo .lg{border:3px solid var(--ink);box-shadow:4px 4px 0 var(--ink);transition:transform .2s cubic-bezier(.3,1.5,.6,1);}
  .sc-logo .lg img{inset:14%;width:72%;height:72%;}
  .sc-logo.sc-small .lg img{inset:26%;width:48%;height:48%;}
  .sc-card:hover .sc-logo .lg,.sc-card:focus-visible .sc-logo .lg{transform:rotate(-4deg) scale(1.05);}

  .sc-name{font-weight:900;letter-spacing:-0.02em;line-height:1.1;}
  .sc-card:hover .sc-name{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;}
  .sc-tag{font-size:14px;font-weight:800;line-height:1.3;color:var(--indigo-text);}
  .sc-hiring .sc-tag{color:var(--coral-text);}
  .sc-score{font-weight:900;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;}
  .sc-score small{margin-left:3px;font-size:17px;font-weight:800;letter-spacing:0;color:var(--ink-3);}
  .sc-bar{width:100%;}

  /* The star: a dark stage with a spotlight on the logo, then the name, score and bar. */
  .sc-star{padding:0;}
  .sc-stage{position:relative;display:grid;place-items:center;width:100%;min-height:clamp(210px,19vw,250px);flex:1 0 auto;background:var(--stage);border-radius:21px 21px 0 0;border-bottom:3px solid var(--ink);overflow:hidden;isolation:isolate;}
  .sc-beam{position:absolute;z-index:-1;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.62) 0%,rgba(238,234,255,.34) 45%,rgba(167,139,250,.14) 100%);clip-path:polygon(43% 0,57% 0,88% 100%,12% 100%);animation:sc-lights 1s linear .15s both;}
  .sc-hiring .sc-beam{background:linear-gradient(180deg,rgba(255,255,255,.62) 0%,rgba(255,232,236,.34) 45%,rgba(255,79,106,.18) 100%);}
  .sc-pool{position:absolute;z-index:-1;left:14%;right:14%;bottom:7%;height:26%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.5),rgba(255,255,255,0));animation:sc-lights 1s linear .15s both;}
  .sc-star .sc-logo{position:relative;transition:filter .35s ease .25s;}
  .sc-star .sc-logo .lg{width:clamp(112px,10vw,144px)!important;height:clamp(112px,10vw,144px)!important;border-radius:30px;box-shadow:6px 6px 0 var(--side);font-size:56px!important;}
  .sc-info{display:flex;flex-direction:column;align-items:center;width:100%;padding:22px 26px 24px;}
  .sc-star .sc-name{font-size:clamp(28px,2.6vw,34px);}
  .sc-star .sc-tag{margin-top:6px;min-height:1.3em;}
  .sc-star .sc-meter{display:contents;}
  .sc-star .sc-score{margin-top:16px;font-size:clamp(52px,4.6vw,64px);}
  .sc-star .sc-score small{font-size:20px;}
  .sc-star .sc-bar{height:12px;margin-top:16px;}
  .sc-star .sc-sub{margin-top:14px;}
  /* Lights off until the board scrolls in, then a flicker and on. */
  @keyframes sc-lights{0%{opacity:0}10%{opacity:.85}15%{opacity:.1}24%{opacity:1}30%{opacity:.35}40%,100%{opacity:1}}
  .sc-grid.rv-wait .sc-beam,.sc-grid.rv-wait .sc-pool{animation:none;opacity:0;}
  .sc-grid.rv-wait .sc-star .sc-logo{filter:brightness(.35);transition:none;}
  /* A star card as wide as a tablet lays out sideways: stage on the left, the rest on the right. */
  @container (min-width:600px){
    .sc-star{flex-direction:row;align-items:stretch;}
    .sc-star .sc-stage{width:46%;flex:none;border-radius:21px 0 0 21px;border-bottom:0;border-right:3px solid var(--ink);}
    .sc-star .sc-info{justify-content:center;padding:28px;}
  }

  /* A row: logo on the left, name and tag, score, then the bar across the bottom. */
  .sc-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"logo name score" "logo tag score" "bar bar bar";column-gap:18px;row-gap:3px;align-items:center;align-content:center;padding:20px 22px 18px 30px;text-align:left;}
  .sc-row .sc-logo{grid-area:logo;}
  .sc-row .sc-logo .lg{width:64px!important;height:64px!important;border-radius:16px;box-shadow:3px 3px 0 var(--ink);font-size:26px!important;}
  .sc-row .sc-name{grid-area:name;align-self:end;font-size:22px;white-space:nowrap;}
  .sc-row .sc-tag{grid-area:tag;align-self:start;white-space:nowrap;}
  .sc-row .sc-meter{display:contents;}
  .sc-row .sc-score{grid-area:score;font-size:38px;}
  .sc-row .sc-score small{font-size:15px;}
  .sc-row .sc-bar{grid-area:bar;margin-top:14px;}
  .sc-row .sc-sub{grid-area:sub;display:none;}
  /* Wide rows (tablets) have room for the two-line line beside the score with every tag on one line. */
  @container (min-width:680px){
    .sc-row{grid-template-columns:auto minmax(0,1fr) auto auto;grid-template-areas:"logo name sub score" "logo tag sub score" "bar bar bar bar";column-gap:22px;}
    .sc-row .sc-sub{display:grid;margin:0;justify-items:end;}
    .sc-row .sc-sub > span{justify-content:flex-end;}
    .sc-row .sc-l1,.sc-row .sc-l2{justify-content:flex-end;}
    .sc-row .sub-parts{justify-content:end;}
  }
  /* Narrow rows: the score moves down beside its bar. */
  @container (max-width:380px){
    .sc-row{grid-template-columns:auto minmax(0,1fr);grid-template-areas:"logo name" "logo tag" "meter meter";column-gap:16px;padding:20px 18px 16px 26px;}
    .sc-row .sc-meter{grid-area:meter;display:flex;align-items:center;gap:14px;margin-top:12px;}
    .sc-row .sc-score{font-size:30px;}
    .sc-row .sc-score small{font-size:14px;}
    .sc-row .sc-bar{margin:0;flex:1;}
  }

  /* The line under the bar: who else names it, swapping to the score's parts on hover */
  .sc-sub{display:grid;width:100%;}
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

  .sc-foot{margin-top:36px;font-size:16px;color:var(--ink-2);}
  .sc-foot b{color:var(--coral-text);}

  @media(max-width:1000px){
    .sc-grid,.sc-grid[data-cols="2"]{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto;}
    .sc-grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr));}
    .sc-li-star{grid-row:auto;grid-column:1 / -1;}
  }
  @media(max-width:640px){
    .sc-grid,.sc-grid[data-cols="2"]{grid-template-columns:minmax(0,1fr);gap:18px;}
    .sc-card{border-radius:20px;box-shadow:5px 5px 0 var(--side);}
    .sc-stage{min-height:190px;border-radius:17px 17px 0 0;}
    .sc-star .sc-rank{width:54px;height:54px;font-size:25px;top:-18px;left:-12px;}
    .sc-row .sc-rank{width:36px;height:36px;font-size:17px;top:-12px;left:-10px;}
    .sc-row .sc-logo .lg{width:56px!important;height:56px!important;border-radius:14px;}
    .sc-row .sc-name{font-size:20px;}
    .sc-tag{font-size:13px;}
    .sc .sc-bar{display:block;height:10px;}
  }
  @media(prefers-reduced-motion:reduce){
    .sc-card,.sc-logo .lg,.sc-sub > span,.sc-star .sc-logo{transition:none;}
    .sc-beam,.sc-pool{animation:none;}
    .sc-grid.rv-wait .bar-fill{transform:none;}
    .sc-grid.rv-wait .sc-beam,.sc-grid.rv-wait .sc-pool{opacity:1;}
    .sc-grid.rv-wait .sc-star .sc-logo{filter:none;}
  }
`
