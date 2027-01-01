import Image from 'next/image'
import { cardRows, inRow, leaderFaces, leaderRows, leaders, people, shortCount, type Person, type Vibe } from '@/lib/evidence/follow'
import { keepLast } from '@/lib/site-line'
import { FaceReel } from './face-reel'
import { KeepLast } from './keep-last'

/**
 * Who to follow. The recruiters and talent leaders come first, as rows on a ruled board grouped by what
 * they help with: face, name, one line on why, and their following (Dec 29, 2026; Stephanie wants the top
 * people in the field, with a big following). Shows, analysts and the job seeker list sit lower, as the
 * compact cast cards. Stephanie's editorial list: never scored, never paid for. Photos are each person's
 * own public profile picture, saved locally (see follow.json); without a confirmed photo there are initials
 * in the side's color.
 */

const VIBE: Record<Vibe, string> = { funny: 'Funny', helpful: 'Seriously helpful', both: 'Funny and useful' }

export const followCss = `
  .cast-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin-top:36px;}
  .cast-card{display:flex;flex-direction:column;gap:4px;background:var(--surface);border:1px solid var(--rule);border-radius:var(--r-lg);padding:16px 16px 14px;}
  .cast-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px;}
  .cast-face{position:relative;flex:0 0 auto;width:56px;height:56px;border-radius:50%;overflow:hidden;background:var(--indigo);box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--indigo);}
  .cast-row.hiring .cast-face{background:var(--coral);box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--coral);}
  .cast-face img{object-fit:cover;object-position:50% 25%;}
  .cast-initials{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;color:#fff;}
  .cast-row.hiring .cast-initials{color:var(--coral-deep);}
  .cast-vibe{font-size:12px;font-weight:800;line-height:1.3;text-align:right;color:var(--ink-2);}
  .cast-card h3{font-size:17px;font-weight:900;letter-spacing:-0.01em;line-height:1.2;}
  .cast-known{font-size:13px;font-weight:700;color:var(--ink-3);line-height:1.35;}
  .cast-why{font-size:14px;color:var(--ink-2);line-height:1.45;margin-top:4px;}
  .cast-note{font-size:12.5px;color:var(--ink-3);line-height:1.4;margin-top:4px;}
  .cast-links{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:auto;padding-top:10px;font-size:13px;}
  .cast-links a{font-weight:800;color:var(--ink);text-decoration:underline;text-decoration-color:var(--rule-2);text-underline-offset:3px;white-space:nowrap;}
  .cast-links a:hover{text-decoration-color:var(--ink);}
  .follow-note{font-size:14.5px;color:var(--ink-3);margin-top:28px;max-width:860px;}
  .follow-note a{color:var(--indigo-text);font-weight:700;text-decoration:underline;text-underline-offset:3px;}
  /* Even rows: seven or eight people sit four to a row on wide screens, so no row is left with two or three. */
  @media(min-width:1181px){.cast-grid:has(> :nth-child(7):last-child),.cast-grid:has(> :nth-child(8):last-child){grid-template-columns:repeat(4,minmax(0,1fr));}}
  @media(max-width:1180px){.cast-grid{grid-template-columns:repeat(4,minmax(0,1fr));}}
  @media(max-width:940px){.cast-grid{grid-template-columns:repeat(3,minmax(0,1fr));}}
  @media(max-width:700px){.cast-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}.cast-card{padding:14px 14px 10px;}.cast-links{gap:0 14px;font-size:14px;}.cast-links a{padding:7px 0;}}
  /* Two to a row: a last card on its own takes the full width, so there's no empty half beside it. */
  @media(max-width:700px){.cast-row:not(.follow-on) .cast-card:last-child:nth-child(odd){grid-column:1/-1;}}
  @media(max-width:440px){.cast-grid{grid-template-columns:1fr;}}
  .follow-on .cast-grid{grid-template-columns:repeat(2,minmax(0,300px));margin-top:14px;}
  @media(max-width:440px){.follow-on .cast-grid{grid-template-columns:1fr;}}
  .cast-tag{display:inline-block;margin:0 0 0 4px;padding:4px 9px;border-radius:6px;background:var(--rule);font-size:12.5px;font-weight:800;line-height:1.2;letter-spacing:0;color:var(--ink);vertical-align:middle;white-space:nowrap;}

  /* The page header: the hiring side's color, the way /for-hiring-teams opens. */
  .fw-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,0.9fr);gap:56px;align-items:center;}
  .ph .fw-grid h1{font-size:clamp(40px,5.4vw,68px);line-height:1.04;}
  .fw-faces{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px;padding:0;list-style:none;}
  .fw-faces a{position:relative;display:block;width:64px;height:64px;border-radius:50%;overflow:hidden;border:3px solid var(--ink);background:#fff;transition:border-color .12s ease;}
  .fw-faces a:hover{border-color:#fff;}
  .fw-faces img{object-fit:cover;}
  .fw-index{background:#fff;color:var(--ink);border-radius:14px;padding:26px 26px 12px;border:3px solid var(--ink);box-shadow:8px 8px 0 var(--ink);}
  .fw-index h2{font-size:clamp(24px,2.4vw,30px);font-weight:900;letter-spacing:-0.02em;line-height:1.15;margin:0 0 12px;color:var(--ink);}
  .fw-index a{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid var(--rule);font-weight:800;font-size:16.5px;line-height:1.3;color:var(--ink);}
  .fw-index a:hover{color:var(--coral-text);}
  .fw-index a .arr{color:var(--ink-3);}
  @media(max-width:960px){
    .fw-grid{display:flex;flex-direction:column;align-items:stretch;gap:0;}
    .fw-grid > div:first-child{display:contents;}
    .fw-grid h1{order:1;}.fw-grid .dek{order:2;}.fw-grid .fw-faces{order:3;margin-top:28px;}.fw-grid .fw-index{order:4;margin:32px 8px 0 0;}
  }
  @media(min-width:961px) and (max-width:1080px){.fw-faces li:nth-child(n+7){display:none;}}
  /* Phones: one full row of five, never a second row with two. */
  @media(max-width:360px){.ph .fw-grid h1{font-size:36px;}}
  @media(max-width:600px){.fw-faces{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;max-width:340px;}.fw-faces a{width:100%;height:auto;aspect-ratio:1;}.fw-faces li:nth-child(n+6){display:none;}}

  /* The talent leaders: one board per thing they help with. The title sits beside its people and stays put while they scroll. */
  .ld{display:grid;grid-template-columns:270px minmax(0,1fr);gap:28px 56px;margin-top:56px;padding-top:28px;border-top:3px solid var(--coral);scroll-margin-top:24px;}
  .ld + .ld{margin-top:72px;}
  .ld-head{align-self:start;position:sticky;top:28px;}
  .ld-head h3{font-size:clamp(26px,2.6vw,32px);font-weight:900;letter-spacing:-0.02em;line-height:1.12;}
  .ld-head p{margin-top:10px;font-size:16px;line-height:1.5;color:var(--ink-2);}
  .ld-list{margin:0;padding:0;list-style:none;}
  .ld-row{display:grid;grid-template-columns:88px minmax(0,1fr) 172px;gap:0 24px;align-items:start;padding:28px 0;border-bottom:1px solid var(--rule);scroll-margin-top:24px;}
  .ld-row:first-child{padding-top:4px;}
  .ld-row:last-child{border-bottom:0;padding-bottom:0;}
  .ld-face{position:relative;display:block;width:88px;height:88px;border-radius:50%;overflow:hidden;background:var(--coral);}
  .ld-face img{object-fit:cover;object-position:50% 25%;}
  .ld-face .cast-initials{font-size:30px;color:var(--coral-deep);}
  .ld-row h4{font-size:23px;font-weight:900;letter-spacing:-0.015em;line-height:1.2;}
  .ld-known{margin-top:3px;font-size:15px;font-weight:700;line-height:1.4;color:var(--ink-3);}
  .ld-why{margin-top:8px;font-size:17px;line-height:1.5;color:var(--ink-2);max-width:560px;}
  .ld-note{margin-top:6px;font-size:14px;line-height:1.45;color:var(--ink-3);max-width:560px;}
  .ld-more{display:flex;flex-wrap:wrap;gap:2px 16px;margin-top:8px;font-size:14.5px;}
  .ld-more a{padding:3px 0;font-weight:800;color:var(--ink);text-decoration:underline;text-decoration-color:var(--rule-2);text-underline-offset:3px;}
  .ld-more a:hover{text-decoration-color:var(--ink);}
  .ld-act{text-align:right;}
  .ld-n{display:block;font-size:30px;font-weight:900;letter-spacing:-0.02em;line-height:1.05;color:var(--ink);font-variant-numeric:tabular-nums;}
  .ld-on{display:block;margin-top:2px;font-size:14px;font-weight:700;color:var(--ink-3);}
  .ld-go{display:inline-block;margin-top:12px;padding:10px 16px;border:2px solid var(--ink);border-radius:8px;background:#fff;color:var(--ink);font-size:15px;font-weight:800;line-height:1.1;white-space:nowrap;}
  .ld-go:hover{background:var(--coral);color:var(--coral-deep);}
  @media(max-width:1020px){.ld{grid-template-columns:1fr;gap:20px;}.ld-head{position:static;}.ld-row:first-child{padding-top:12px;}}
  @media(max-width:680px){
    .ld + .ld{margin-top:56px;}
    .ld-row{grid-template-columns:64px minmax(0,1fr);gap:0 16px;padding:24px 0;}
    .ld-face{width:64px;height:64px;}
    .ld-face .cast-initials{font-size:23px;}
    .ld-row h4{font-size:21px;}
    .ld-why{font-size:16.5px;}
    .ld-act{grid-column:2;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;text-align:left;}
    .ld-n{font-size:25px;}
    .ld-go{margin-top:0;}
  }
`

/** The faces band on the homepage and /for-hiring-teams: everyone at the top of /who-to-follow, rolling across
    the full width of the screen (face-reel.tsx), and one button. */
export const followBandCss = `
  .fb-reel{--fade:clamp(20px,6vw,90px);margin-top:36px;padding:6px 0 10px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 var(--fade),#000 calc(100% - var(--fade)),transparent);mask-image:linear-gradient(90deg,transparent,#000 var(--fade),#000 calc(100% - var(--fade)),transparent);}
  .fb-track{display:flex;width:max-content;animation:fb-roll 105s linear infinite;}
  .fb-reel:hover .fb-track,.fb-reel:focus-within .fb-track,.fb-reel.is-paused .fb-track{animation-play-state:paused;}
  .fb-reel:has(a:focus-visible){-webkit-mask-image:none;mask-image:none;}
  .fb-reel:has(a:focus-visible) .fb-track{animation:none;}
  @keyframes fb-roll{to{transform:translateX(-50%);}}
  .fb-list{display:flex;flex:none;margin:0;padding:0;list-style:none;}
  .fb-list li{flex:none;width:176px;}
  .fb-list a{display:block;margin:0 8px;padding:4px 0 6px;text-align:center;color:var(--ink);border-radius:14px;}
  .fb-face{position:relative;display:block;width:128px;aspect-ratio:1;margin:0 auto 12px;border-radius:50%;overflow:hidden;background:var(--coral);border:3px solid var(--ink);transition:transform .18s cubic-bezier(.3,1.5,.6,1);}
  .fb-face img{object-fit:cover;object-position:50% 25%;}
  .fb-list a:hover .fb-face,.fb-list a:focus-visible .fb-face{transform:rotate(-4deg) scale(1.05);}
  .fb-list b{display:block;font-size:16px;font-weight:900;line-height:1.2;letter-spacing:-0.01em;}
  .fb-list a:hover b{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;}
  .fb-list small{display:block;margin-top:4px;font-size:14px;font-weight:700;line-height:1.3;color:var(--ink-3);}
  .fb-pause{display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:0 4px;border:0;background:none;color:var(--ink-2);font:inherit;font-size:16px;font-weight:800;cursor:pointer;}
  .fb-pause:hover{color:var(--ink);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;}
  .fb-pause i{width:11px;height:13px;border-inline:4px solid currentColor;}
  .fb-pause i.is-play{width:0;height:0;border-inline:0;border-left:12px solid currentColor;border-block:7px solid transparent;}
  .fb-foot{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px;margin-top:30px;}
  @media(max-width:640px){
    .fb-reel{margin-top:28px;}
    .fb-track{animation-duration:88s;}
    .fb-list li{width:136px;}
    .fb-face{width:104px;}
    .fb-list b{font-size:15px;}
    .fb-list small{font-size:13px;}
  }
  /* Held still: one set, scrolled by hand. */
  @media(prefers-reduced-motion:reduce){
    .fb-reel{overflow-x:auto;}
    .fb-track{animation:none;}
    .fb-list + .fb-list,.fb-pause{display:none;}
    .fb-face,.fb-list a:hover .fb-face,.fb-list a:focus-visible .fb-face{transition:none;transform:none;}
  }
`

function initials(name: string) {
  const parts = name.replace(/ and .*/, '').replace(/[^A-Za-z .']/g, '').split(/\s+/)
  return (parts[0][0] + (parts[parts.length - 1]?.[0] ?? '')).toUpperCase()
}

function Card({ p }: { p: Person }) {
  // A show with more than one host goes by the show's name, with the hosts under it.
  const show = / and /.test(p.name)
  return (
    <article className="cast-card">
      <div className="cast-top">
        <span className="cast-face">
          {p.photo ? (
            <Image src={p.photo} alt={p.name} fill sizes="56px" />
          ) : (
            <span className="cast-initials" aria-hidden="true">
              {initials(p.name)}
            </span>
          )}
        </span>
        <span className="cast-vibe">{p.followers ? keepLast(`${shortCount(p.followers.n)} on ${p.followers.on}`) : VIBE[p.vibe]}</span>
      </div>
      <h3>
        {show ? p.known : p.name}
        {p.proposed && <> <span className="cast-tag">Proposed</span></>}
      </h3>
      <span className="cast-known">{keepLast(show ? p.name : p.known)}</span>
      <p className="cast-why">{keepLast(p.why)}</p>
      {p.note && <p className="cast-note">{keepLast(p.note)}</p>}
      <span className="cast-links">
        {p.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener" aria-label={`${p.name} on ${l.label}`}>
            {l.label} &#8599;
          </a>
        ))}
      </span>
    </article>
  )
}

/** "Who to follow on this": up to two people, by id, for an answer or a short list. */
export function FollowOn({ ids }: { ids: string[] }) {
  const list = ids.map((id) => people.find((p) => p.id === id)).filter((p): p is Person => !!p).slice(0, 2)
  if (!list.length) return null
  return (
    <div className={`cast-row ${list[0].side} follow-on`}>
      <div className="cast-grid">
        {list.map((p) => (
          <Card p={p} key={p.id} />
        ))}
      </div>
    </div>
  )
}

function Face({ p, size, className }: { p: Person; size: number; className: string }) {
  return (
    <span className={className}>
      {p.photo ? (
        <Image src={p.photo} alt="" fill sizes={`${size}px`} />
      ) : (
        <span className="cast-initials" aria-hidden="true">
          {initials(p.name)}
        </span>
      )}
    </span>
  )
}

function Leader({ p }: { p: Person }) {
  const [first, ...more] = p.links
  return (
    <li className="ld-row" id={`p-${p.id}`}>
      <Face p={p} size={88} className="ld-face" />
      <div>
        <h4>
          {p.name}
          {p.proposed && <> <span className="cast-tag">Proposed</span></>}
        </h4>
        <p className="ld-known">{keepLast(p.known)}</p>
        <p className="ld-why">{keepLast(p.why)}</p>
        {p.note && <p className="ld-note">{keepLast(p.note)}</p>}
        {more.length > 0 && (
          <p className="ld-more">
            {more.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener" aria-label={`${p.name}: ${l.label}`}>
                {l.label}&nbsp;&#8599;
              </a>
            ))}
          </p>
        )}
      </div>
      <div className="ld-act">
        {p.followers && (
          <span>
            <span className="ld-n">{shortCount(p.followers.n)}</span>
            <span className="ld-on">on {p.followers.on}</span>
          </span>
        )}
        <a className="ld-go" href={first.url} target="_blank" rel="noopener" aria-label={`Follow ${p.name} on ${first.label}`}>
          Follow &#8599;
        </a>
      </div>
    </li>
  )
}

/** The page header: who is here, and a way straight to the people who help with one thing. */
export function FollowHeader() {
  return (
    <header className="ph">
      <div className="wrap">
        <p className="crumbs">
          <a href="/">Home</a> / Who to follow
        </p>
        <div className="fw-grid">
          <div>
            <h1 className="display">
              <KeepLast text="Recruiters and talent leaders worth following" size={40} ls={-0.03} />
            </h1>
            <p className="dek">{keepLast('People with big followings who post things you can use at work, sorted by what they help with.')}</p>
            <ul className="fw-faces">
              {leaderFaces(7).map((p) => (
                <li key={p.id}>
                  <a href={`#p-${p.id}`} aria-label={p.name}>
                    <Image src={p.photo!} alt="" fill sizes="64px" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className="fw-index" aria-labelledby="fw-index-h">
            <h2 id="fw-index-h">What do you need help&nbsp;with?</h2>
            {leaderRows.map((r) => (
              <a key={r.group} href={`#follow-${r.group}`}>
                {r.title} <span className="arr" aria-hidden="true">&darr;</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export function WhoToFollow() {
  return (
    <>
      <section className="wrap sec-tight" id="leaders">
        <h2>
          <KeepLast text={`${leaders.length} people to learn from`} />
        </h2>
        <p className="lead">
          Everyone here works in recruiting or HR and has at least 20,000 followers on one&nbsp;platform.
        </p>
        {leaderRows.map((r) => (
          <div className="ld" key={r.group} id={`follow-${r.group}`}>
            <div className="ld-head">
              <h3>{keepLast(r.title)}</h3>
              {r.lead && <p>{keepLast(r.lead)}</p>}
            </div>
            <ul className="ld-list">
              {inRow(r).map((p) => (
                <Leader p={p} key={p.id} />
              ))}
            </ul>
          </div>
        ))}
        <p className="follow-note">
          Stephanie picks everyone on this page, and nobody paid to be here. Follower counts are the ones LinkedIn, TikTok and YouTube showed
          in late December&nbsp;2026. Being listed doesn&rsquo;t mean they endorse this site, and following someone doesn&rsquo;t change any tool&rsquo;s score.
          Know someone who belongs here? <a href="mailto:hello@hiring.productions?subject=Who%20to%20follow">Tell&nbsp;us</a>.
        </p>
      </section>
      {cardRows.map((r) => (
        <section className={`wrap sec cast-row ${r.side}`} key={r.group ?? r.side} id={`follow-${r.group ?? r.side}`}>
          <h2>
            <KeepLast text={r.title} />
          </h2>
          {r.lead && <p className="lead">{keepLast(r.lead)}</p>}
          <div className="cast-grid">
            {inRow(r).map((p) => (
              <Card p={p} key={p.id} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

/** One set of faces for the reel. The copy that fills the loop is hidden from screen readers and the keyboard. */
function FaceSet({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="fb-list" aria-hidden={copy || undefined}>
      {leaderFaces(leaders.length).map((p) => (
        <li key={p.id}>
          <a href={`/who-to-follow#p-${p.id}`} tabIndex={copy ? -1 : undefined}>
            <span className="fb-face">
              <Image src={p.photo!} alt="" fill sizes="128px" />
            </span>
            <b>{p.name}</b>
            {p.followers && (
              <small>
                {shortCount(p.followers.n)} on {p.followers.on}
              </small>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** On the homepage and /for-hiring-teams. Needs followBandCss on the page. */
export function FollowBand() {
  return (
    <section className="sec" id="who-to-follow">
      <div className="wrap">
        <h2>
          <KeepLast text="Who to follow in recruiting" />
        </h2>
        <p className="lead">{keepLast('Recruiters and talent leaders with big followings who post things you can use at work.')}</p>
      </div>
      <FaceReel
        again={<FaceSet copy />}
        end={
          <a className="btn btn-coral" href="/who-to-follow">
            See all {leaders.length} people
          </a>
        }
      >
        <FaceSet />
      </FaceReel>
    </section>
  )
}
