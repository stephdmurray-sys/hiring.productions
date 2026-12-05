import { Logo } from './logo'
import { WEIGHTS } from '@/lib/evidence'
import type { BoardRow } from './scoreboard'

/**
 * The homepage scoreboard: two boards side by side, job seekers on the left in indigo, hiring teams on
 * the right in coral, both always in view (Stephanie, Dec 5, 2026: the applicant tracking board sat
 * behind a small tab and hiring teams missed it). Each board is one white card: who it's for, what it
 * ranks and the date, then the number one tool on a solid block in the side's color, then the next
 * tools as rows, then one line of money or coverage and one link. The two cards share their row
 * heights (CSS subgrid), so every row lines up across the page whatever the names and tags are.
 * Hovering a card splits its bar into the public data the score is built from.
 */

/** Google only has a 40-48px icon for these, so they sit smaller in their tile to stay sharp. */
const SMALL_ICONS = new Set(['jobscan.co', 'bamboohr.com'])

/**
 * The line under the number one bar, always on two lines (Stephanie, Dec 5, 2026): "Growing teams ·
 * reviews up 38% in a year" splits at the dot, anything else at the space nearest its middle.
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
  return at < 0 ? [sub, ' '] : [sub.slice(0, at), sub.slice(at + 1)]
}

/** Hyphens in a tag never break a line ("up-and-coming" stays whole). */
const noBreak = (s: string) => s.replace(/-/g, '‑')

/** A row's second line: its tag, or when it has none, one plain fact so no row has a hole in it. */
function rowLine(t: BoardRow): { text: string; tag: boolean } {
  if (t.tag) return { text: noBreak(t.tag), tag: true }
  if (t.lists && t.lists.length > 0) return { text: `Named on ${t.lists.length} independent list${t.lists.length === 1 ? '' : 's'}`, tag: false }
  return { text: twoLines(t.sub)[1], tag: false }
}

function Meter({ t }: { t: BoardRow }) {
  return (
    <span className="sb-meter">
      <span className="sb-score">
        <span className="sb-num" data-n={t.score.toFixed(2)}>
          {t.score.toFixed(2)}
        </span>
        <small>/5</small>
      </span>
      <span className="board-bar sb-bar" aria-hidden="true">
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

/** Who else names the number one tool, swapping to the parts of its score on hover. */
function Sub({ t }: { t: BoardRow }) {
  return (
    <span className="sb-sub">
      <span className="sub-main">
        {t.lists && t.lists.length > 0 ? (
          <>
            <span className="sb-l">
              <span className="lg-stack">
                {t.lists.map((l) => (
                  <Logo key={l.publication} domain={l.domain} name={l.publication} size={20} round />
                ))}
              </span>
              Named on
            </span>
            <span className="sb-l">
              {t.lists.length} independent list{t.lists.length === 1 ? '' : 's'}
            </span>
          </>
        ) : (
          twoLines(t.sub).map((l, k) => (
            <span key={k} className="sb-l">
              {l}
            </span>
          ))
        )}
      </span>
      {t.parts && (
        <span className="sub-parts" aria-hidden="true">
          <span>
            <i className="p-u" />
            Users <b>{t.parts.users.toFixed(2)}</b>
          </span>
          <span>
            <i className="p-m" />
            Popularity <b>{t.parts.market.toFixed(2)}</b>
          </span>
          {t.parts.critics !== undefined && (
            <span>
              <i className="p-c" />
              Lists <b>{t.parts.critics.toFixed(2)}</b>
            </span>
          )}
          <span>
            <i className="p-v" />
            Value <b>{t.parts.value.toFixed(2)}</b>
          </span>
        </span>
      )}
    </span>
  )
}

function LogoTile({ t, size }: { t: BoardRow; size: number }) {
  return (
    <span className={`sb-logo${SMALL_ICONS.has(t.domain) ? ' sb-small' : ''}`}>
      <Logo domain={t.domain} name={t.name} size={size} />
    </span>
  )
}

export function ScoreBoard({
  side,
  label,
  title,
  checked,
  rows,
  foot,
}: {
  side: 'seekers' | 'hiring'
  label: string
  title: string
  checked: string
  rows: BoardRow[]
  foot: React.ReactNode
}) {
  const [star, ...rest] = rows
  if (!star) return null
  const id = `sb-${side}`
  return (
    <section className={`sb sb-${side}`} aria-labelledby={id} style={{ gridRow: `span ${rows.length + 2}` }}>
      <header className="sb-head">
        <span className="sb-label">{label}</span>
        <h3 className="sb-title" id={id}>
          {title}
        </h3>
        <span className="sb-date">{checked}</span>
      </header>
      <ol className="sc-grid sb-list" aria-labelledby={id} style={{ gridRow: `span ${rows.length}` }}>
        <li>
          <a className={`sb-card sb-star${star.trap ? ' trap' : ''}`} href={star.href}>
            <span className="sb-star-top">
              <span className="sb-star-logo">
                <span className="sb-rank sb-rank-1" aria-label="Number 1">
                  1
                </span>
                <LogoTile t={star} size={96} />
              </span>
              <span className="sb-id">
                <b className="sb-name">{star.name}</b>
                <span className="sb-tag">{star.tag ? noBreak(star.tag) : ' '}</span>
              </span>
            </span>
            <Meter t={star} />
            <Sub t={star} />
          </a>
        </li>
        {rest.map((t, i) => {
          const line = rowLine(t)
          return (
            <li key={t.id}>
              <a className={`sb-card sb-row${t.trap ? ' trap' : ''}`} href={t.href}>
                <span className="sb-rank" aria-label={`Number ${i + 2}`}>
                  {i + 2}
                </span>
                <LogoTile t={t} size={56} />
                <b className="sb-name">{t.name}</b>
                <span className={line.tag ? 'sb-tag' : 'sb-fact'}>{line.text}</span>
                <Meter t={t} />
              </a>
            </li>
          )
        })}
      </ol>
      <div className="sb-foot">{foot}</div>
    </section>
  )
}

type TapeGroup = { side: 'seekers' | 'hiring'; label: string; items: { id: string; text: string; value?: string }[] }

/**
 * A strip of tape rolling across the page: a colored label chip for each side, then its items. Shown
 * twice in a row so the roll loops without a jump. Everything on a tape is on the page or a click away,
 * so tapes are hidden from screen readers. tilt "down" runs high on the left and low on the right.
 */
export function Tape({ groups, tilt = 'up' }: { groups: TapeGroup[]; tilt?: 'up' | 'down' }) {
  const set = (k: string) => (
    <span className="tk-set" key={k}>
      {groups.map((g) => (
        <span className={`tk-group tk-${g.side}`} key={g.side}>
          <b className="tk-label">{g.label}</b>
          {g.items.map((it) => (
            <span className="tk-item" key={it.id}>
              <i />
              {it.text}
              {it.value && (
                <>
                  {' '}
                  <b>{it.value}</b>
                </>
              )}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
  return (
    <div className={`tk${tilt === 'down' ? ' tk-down' : ''}`} aria-hidden="true">
      <div className="tk-track">
        {set('a')}
        {set('b')}
      </div>
    </div>
  )
}

/**
 * The tape across the top of the scoreboard stage: every scored tool and its score this month, rolling
 * past like a stock ticker (Stephanie, Dec 5, 2026: the top of the page needed movement and a break).
 */
export function ScoreTicker({ groups }: { groups: { side: 'seekers' | 'hiring'; label: string; rows: BoardRow[] }[] }) {
  return <Tape groups={groups.map((g) => ({ side: g.side, label: g.label, items: g.rows.map((r) => ({ id: r.id, text: r.name, value: r.score.toFixed(2) })) }))} />
}

/** Holds the two boards so their rows line up. */
export function ScoreBoards({ children }: { children: React.ReactNode }) {
  return <div className="sb-pair">{children}</div>
}

/** Needs boardCss on the page too: the bar, its fill animation and the scroll-in wait come from there. */
export const scoreCardsCss = `
  /* The stage: the scoreboard on the dark backstage color, between the color fields above and the
     lavender band below, with the score tape across its top edge. */
  .sb-stage{position:relative;overflow-x:clip;margin-top:clamp(96px,11vw,140px);padding:clamp(104px,12vw,160px) 0 clamp(96px,12vw,160px);background:var(--indigo-ink);color:#fff;scroll-margin-top:64px;}
  .sb-stage .sec-head h2{color:#fff;}
  .sb-stage .sec-head .lead{color:#D6CEFF;}
  .sb-stage :focus-visible{outline-color:#fff;}

  .tk{--side:var(--indigo);position:absolute;z-index:2;top:0;left:-3%;right:-3%;transform:translateY(-50%) rotate(-1.4deg);background:#fff;color:var(--ink);border-block:3px solid var(--ink);overflow:hidden;}
  .tk-track{display:flex;width:max-content;animation:tk-roll 90s linear infinite;}
  .tk:hover .tk-track{animation-play-state:paused;}
  .tk-set,.tk-group{display:flex;flex:none;align-items:stretch;}
  .tk-hiring{--side:var(--coral);}
  .tk-label{display:flex;align-items:center;padding:0 22px;background:var(--side);color:#fff;font-size:14px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;border-inline:3px solid var(--ink);}
  .tk-hiring .tk-label{color:var(--ink);}
  .tk-item{display:flex;align-items:center;gap:10px;padding:15px 24px;font-size:18px;font-weight:800;white-space:nowrap;}
  .tk-item i{width:11px;height:11px;border-radius:50%;background:var(--side);box-shadow:0 0 0 2px var(--ink);}
  .tk-item b{font-weight:900;font-variant-numeric:tabular-nums;}
  @keyframes tk-roll{to{transform:translateX(-50%);}}
  @media(max-width:640px){
    .sb-stage{margin-top:96px;padding:88px 0 80px;}
    .tk-item{padding:12px 18px;font-size:16px;}
    .tk-label{font-size:12.5px;padding:0 16px;}
  }
  /* The second tape (Stephanie, Dec 5, 2026) sits in the page flow above Where are you stuck?, tilted
     the other way: high on the left, low on the right. */
  .tk.tk-down{position:relative;top:auto;left:auto;right:auto;width:106%;margin-left:-3%;transform:rotate(1.4deg);}
  /* Its questions run longer than the scores, so it rolls for longer to keep the same speed. */
  .tk-down .tk-track{animation-duration:104s;}
  @media(prefers-reduced-motion:reduce){.tk-track{animation:none;}}

  /* Two cards side by side. Each card and its list are subgrids, so the header, the number one block,
     every row and the foot share one height across both cards. */
  .sb-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,3vw,44px);row-gap:0;margin-top:48px;}
  .sb{--side:var(--indigo);--side-text:var(--indigo-text);--tint:var(--indigo-tint);--on-side:#fff;
    display:grid;grid-template-rows:subgrid;container-type:inline-size;min-width:0;
    background:#fff;border:3px solid var(--ink);border-radius:26px;box-shadow:9px 9px 0 var(--side);overflow:hidden;}
  .sb-hiring{--side:var(--coral);--side-text:var(--coral-text);--tint:var(--coral-tint);--on-side:var(--ink);}
  .sb-list{display:grid;grid-template-rows:subgrid;list-style:none;margin:0;padding:0;}
  .sb-list > li{display:grid;min-width:0;}

  /* Who it's for, what it ranks, when it was checked */
  .sb-head{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:30px 32px 26px;}
  .sb-label{font-size:15px;font-weight:800;color:var(--side-text);}
  .sb-title{margin:0;font-size:clamp(17px,6.2cqi,34px);font-weight:900;letter-spacing:-0.02em;line-height:1.1;white-space:nowrap;}
  .sb-date{margin-top:4px;font-family:var(--mono);font-size:13px;color:var(--ink-3);white-space:nowrap;}

  .sb-card{position:relative;color:var(--ink);text-decoration:none;transition:background-color .15s ease;}
  .sb-card:focus-visible{outline:3px solid var(--ink);outline-offset:-6px;}
  .sb-name{font-weight:900;letter-spacing:-0.02em;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .sb-card:hover .sb-name,.sb-card:focus-visible .sb-name{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;}
  .sb-tag,.sb-fact{font-size:14px;font-weight:800;line-height:1.3;white-space:nowrap;}
  .sb-tag{color:var(--side-text);}
  .sb-fact{font-weight:600;color:var(--ink-3);}

  .sb-logo{display:block;flex:none;}
  .sb-logo .lg{border:3px solid var(--ink);box-shadow:3px 3px 0 var(--ink);transition:transform .2s cubic-bezier(.3,1.5,.6,1);}
  .sb-logo .lg img{inset:14%;width:72%;height:72%;}
  .sb-logo.sb-small .lg img{inset:26%;width:48%;height:48%;}
  .sb-card:hover .sb-logo .lg,.sb-card:focus-visible .sb-logo .lg{transform:rotate(-5deg) scale(1.06);}

  .sb-meter{display:flex;align-items:center;gap:14px;min-width:0;}
  .sb-score{flex:none;font-weight:900;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;}
  .sb-score small{margin-left:2px;font-size:14px;font-weight:800;letter-spacing:0;opacity:.7;}
  .sb .sb-bar{display:block;flex:1;min-width:40px;}

  /* Number one: a solid block in the side's color across the card */
  .sb-star{display:flex;flex-direction:column;justify-content:center;gap:18px;padding:28px 32px 26px;background:var(--side);color:var(--on-side);border-top:3px solid var(--ink);border-bottom:3px solid var(--ink);}
  .sb-star-top{display:flex;align-items:center;gap:22px;min-width:0;}
  .sb-star-logo{position:relative;flex:none;}
  .sb-star .sb-logo .lg{border-radius:24px;box-shadow:5px 5px 0 var(--ink);font-size:40px!important;animation:sb-pop .55s cubic-bezier(.3,1.6,.5,1) .15s backwards;}
  .sb-id{display:flex;flex-direction:column;gap:4px;min-width:0;}
  .sb-star .sb-name{font-size:clamp(24px,7cqi,34px);}
  .sb-star .sb-tag{color:var(--on-side);}
  .sb-star .sb-score{font-size:clamp(38px,9cqi,50px);}
  .sb-star .sb-score small{font-size:17px;}
  .sb-star .board-bar{height:12px;border-radius:6px;background:rgba(255,255,255,.28);}
  .sb-hiring .sb-star .board-bar{background:rgba(26,26,34,.16);}

  /* The rank: a round sticker. Number one sits on its logo's corner. */
  .sb-rank{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--side);color:var(--on-side);border:3px solid var(--ink);font-size:16px;font-weight:900;font-variant-numeric:tabular-nums;}
  .sb-rank-1{position:absolute;z-index:2;top:-14px;left:-14px;width:42px;height:42px;font-size:21px;background:#fff;color:var(--ink);transform:rotate(-8deg);box-shadow:2px 2px 0 var(--ink);}

  /* Rows: rank, logo, then name, tag and the score beside its bar */
  .sb-row{display:grid;grid-template-columns:34px 56px minmax(0,1fr);grid-template-areas:"rank logo name" "rank logo tag" "rank logo meter";column-gap:18px;row-gap:3px;align-content:center;align-items:center;padding:20px 32px;}
  .sb-list > li + li + li .sb-row{border-top:1px solid var(--rule);}
  .sb-row:hover,.sb-row:focus-visible{background:var(--tint);}
  .sb-row .sb-rank{grid-area:rank;}
  .sb-row .sb-logo{grid-area:logo;}
  .sb-row .sb-logo .lg{border-radius:15px;font-size:24px!important;}
  .sb-row .sb-name{grid-area:name;font-size:21px;}
  .sb-row .sb-tag,.sb-row .sb-fact{grid-area:tag;}
  .sb-row .sb-meter{grid-area:meter;margin-top:5px;}
  .sb-row .sb-score{font-size:24px;min-width:68px;}

  /* Bars: the side's color on white, white (or ink) on the number one block */
  .sb .bar-fill i{background:var(--side);}
  .sb-star .bar-fill i{background:var(--on-side);}
  .sb-card.trap .bar-fill i{background:var(--coral);}
  .sb-list > li:nth-child(2) .bar-fill{animation-delay:.1s}.sb-list > li:nth-child(3) .bar-fill{animation-delay:.2s}.sb-list > li:nth-child(n+4) .bar-fill{animation-delay:.3s}
  .sc-grid.rv-wait .bar-fill{animation:none;transform:scaleX(0);}
  @keyframes sb-pop{from{transform:scale(.5) rotate(-12deg);opacity:0;}}
  .sc-grid.rv-wait .sb-star .sb-logo .lg{animation:none;opacity:0;}

  /* Number one on hover: the bar splits into the parts of the score and the line under it names them */
  .sb-sub{display:grid;font-size:14px;line-height:1.4;}
  .sb-sub > span{grid-area:1 / 1;transition:opacity .2s ease,transform .2s ease;}
  .sb-sub .sub-main{display:flex;flex-direction:column;gap:1px;}
  .sb-l{display:flex;align-items:center;gap:7px;min-height:21px;white-space:nowrap;font-weight:600;}
  .sb-sub .sub-parts{display:grid;grid-template-columns:auto auto;justify-content:start;gap:1px 22px;opacity:0;transform:translateY(4px);font-weight:600;}
  .sb-sub .sub-parts > span{display:flex;align-items:center;gap:7px;white-space:nowrap;}
  .sb-sub .sub-parts i{width:11px;height:11px;border-radius:3px;box-shadow:0 0 0 1.5px var(--ink);}
  .sb-star:hover .sub-main,.sb-star:focus-visible .sub-main{opacity:0;transform:translateY(-4px);}
  .sb-star:hover .sub-parts,.sb-star:focus-visible .sub-parts{opacity:1;transform:none;}
  .sb-star:hover .bar-fill,.sb-star:focus-visible .bar-fill{gap:3px;}
  .sb-seekers .sb-star:not(.trap):is(:hover,:focus-visible) .bar-fill .p-m,.sb-seekers .sub-parts .p-m{background:#CFC3FF;}
  .sb-seekers .sb-star:not(.trap):is(:hover,:focus-visible) .bar-fill .p-c,.sb-seekers .sub-parts .p-c{background:var(--indigo-ink);}
  .sb-seekers .sb-star:not(.trap):is(:hover,:focus-visible) .bar-fill .p-v,.sb-seekers .sub-parts .p-v{background:#9F87FF;}
  .sb-seekers .sub-parts .p-u{background:#fff;}
  .sb-hiring .sub-parts .p-u{background:var(--ink);}
  .sb-hiring .sb-star:is(:hover,:focus-visible) .bar-fill .p-m,.sb-hiring .sub-parts .p-m{background:#fff;}
  .sb-hiring .sb-star:is(:hover,:focus-visible) .bar-fill .p-c,.sb-hiring .sub-parts .p-c{background:#8E1F33;}
  .sb-hiring .sb-star:is(:hover,:focus-visible) .bar-fill .p-v,.sb-hiring .sub-parts .p-v{background:#FFD0D8;}
  .sb-star .lg-stack .lg{transition:margin .25s ease;box-shadow:0 0 0 2px var(--on-side);}
  .sb-star:hover .lg-stack .lg{margin-right:3px;}

  /* One fact, one link, pinned to the bottom of the card */
  .sb-foot{display:flex;flex-direction:column;justify-content:flex-end;gap:6px;padding:22px 32px 28px;border-top:1px solid var(--rule);font-size:15px;line-height:1.45;color:var(--ink-2);}
  .sb-foot > span{white-space:nowrap;}
  .sb-foot b{color:var(--coral-text);}
  .sb-foot .tl{font-weight:800;}

  /* Tablets and phones: one board under the other */
  @media(max-width:1080px){
    .sb-pair{display:flex;flex-direction:column;gap:44px;}
    .sb,.sb-list{display:flex;flex-direction:column;}
    .sb-list > li{display:flex;flex-direction:column;}
    .sb-list > li > a{flex:1;}
  }
  @media(max-width:640px){
    .sb-pair{gap:36px;margin-top:36px;}
    .sb{border-radius:22px;box-shadow:6px 6px 0 var(--side);}
    .sb-head{padding:24px 20px 20px;}
    .sb-label{font-size:14px;}
    .sb-star{padding:24px 20px 22px;gap:16px;}
    .sb-star-top{gap:18px;}
    .sb-star .sb-logo .lg{width:76px!important;height:76px!important;border-radius:20px;font-size:32px!important;}
    .sb-rank-1{width:36px;height:36px;font-size:18px;top:-12px;left:-12px;}
    .sb-row{grid-template-columns:30px 48px minmax(0,1fr);column-gap:13px;padding:18px 20px;}
    .sb-rank{width:30px;height:30px;font-size:14px;border-width:2.5px;}
    .sb-row .sb-logo .lg{width:48px!important;height:48px!important;border-radius:13px;}
    .sb-row .sb-name{font-size:19px;}
    .sb-tag,.sb-fact{font-size:13px;}
    .sb-row .sb-score{font-size:21px;min-width:60px;}
    .sb-foot{padding:20px 20px 24px;font-size:14.5px;}
    .sb-foot > span{white-space:normal;}
  }
  /* The smallest phones: a little less room around each row so every tag stays on one line */
  @media(max-width:380px){
    .sb-head,.sb-star,.sb-foot{padding-left:16px;padding-right:16px;}
    .sb-row{grid-template-columns:28px 44px minmax(0,1fr);column-gap:10px;padding:16px;}
    .sb-rank{width:28px;height:28px;font-size:13px;}
    .sb-row .sb-logo .lg{width:44px!important;height:44px!important;border-radius:12px;}
    .sb-tag,.sb-fact{font-size:12.5px;}
  }
  /* 320px phones are too narrow for the longest tag on one line */
  @media(max-width:340px){.sb-tag,.sb-fact{white-space:normal;}}
  @media(prefers-reduced-motion:reduce){
    .sb-card,.sb-logo .lg,.sb-sub > span{transition:none;}
    .sb-star .sb-logo .lg{animation:none;}
    .sc-grid.rv-wait .bar-fill{transform:none;}
    .sc-grid.rv-wait .sb-star .sb-logo .lg{opacity:1;}
  }
`
