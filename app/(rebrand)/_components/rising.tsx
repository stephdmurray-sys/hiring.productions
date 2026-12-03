import Image from 'next/image'
import { moneyLine } from '@/lib/money'
import { Logo } from './logo'
import { PickFace } from './pick-face'
import { pickFaceCss } from './pick-face-css'
import { verdictFor } from '@/lib/picks'
import { formatCount, formatMonth, guide, hiringPick, latestCheck, resumeTools, rising, risingPick, type RisingTool } from '@/lib/evidence'

/**
 * Waiting in the wings: tools too new for a score.
 *
 * Built as an extension of the scoreboard, not as cards: same white board,
 * same ruled rows, with the score column replaced by who the tool is for.
 * Each row shows only evidence it has. Beside it, Stephanie's pick is set
 * like a columnist's note (byline, a sentence, a link), never as a
 * testimonial card.
 */

export const risingCss = pickFaceCss + `
  .note-pick > .pf{margin:26px 0 10px 18px;}
  .wings{display:grid;grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);gap:64px;align-items:start;margin-top:40px;}
  .wings.solo{grid-template-columns:minmax(0,1fr);max-width:960px;}
  .note-by{display:flex;align-items:center;gap:12px;font-size:15px;color:var(--ink-3);line-height:1.35;}
  .note-by img{width:48px;height:48px;border-radius:50%;object-fit:cover;}
  .note-by b{display:block;color:var(--ink);font-weight:800;}
  .note-h{display:flex;align-items:center;gap:14px;font-size:clamp(26px,2.8vw,34px);font-weight:900;letter-spacing:-0.02em;line-height:1.15;margin:28px 0 14px;}
  .note-h a:hover{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px;}
  .note p{font-size:19px;line-height:1.6;color:var(--ink-2);max-width:520px;}
  .note .note-facts{font-family:var(--mono);font-size:13px;color:var(--ink-3);margin-top:16px;}
  .note .tl{display:inline-block;margin-top:14px;}
  .note-pick + .note-pick{margin-top:36px;padding-top:4px;border-top:1px solid var(--rule);}
  .note-side{margin-top:24px;}
  .note-side + .note-h{margin-top:10px;}
  .note .note-status{font-size:15px;color:var(--ink-2);margin-top:12px;}
  .note-ev{list-style:none;margin-top:10px;display:grid;gap:4px;font-size:13.5px;color:var(--ink-3);}
  .note-ev a{color:var(--ink-2);text-decoration:underline;text-decoration-color:var(--rule-2);text-underline-offset:3px;}

  .wing-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:16px;align-items:start;padding:16px 22px;border-bottom:1px solid var(--rule-soft);}
  .wing-row:last-of-type{border-bottom:0;}
  .wing-name{font-size:17px;font-weight:800;line-height:1.3;}
  .wing-name span{font-weight:400;color:var(--ink-3);font-size:14.5px;}
  .wing-what{display:block;font-size:14.5px;color:var(--ink-2);margin-top:2px;}
  .wing-ev{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:13.5px;color:var(--ink-3);margin-top:6px;}
  .wing-e{display:inline-flex;align-items:center;gap:7px;}
  .wing-ev a{color:var(--ink-2);text-decoration:underline;text-decoration-color:var(--rule-2);text-underline-offset:3px;}
  .wing-ev a:hover{text-decoration-color:var(--ink);}
  .wing-ready{display:block;font-size:13.5px;color:var(--ink-3);margin-top:6px;}
  .wing-side{align-self:start;justify-self:start;margin-top:2px;}
  @media(max-width:960px){.wings{grid-template-columns:1fr;gap:48px;}}
  @media(max-width:640px){.wing-row{grid-template-columns:40px minmax(0,1fr);padding:14px 16px;}.wing-side{grid-column:2;padding-top:0;}}
`

function shortDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

/** Placements a person has confirmed on the live page. Ones read only from a search listing stay off the page until then (search snippets don't count). */
const shown = (t: RisingTool) => t.evidence.filter((e) => e.confirmed !== false)

function WingRow({ t }: { t: RisingTool }) {
  return (
    <div className="wing-row">
      <Logo domain={t.domain} name={t.name} size={44} />
      <div>
        <div className="wing-name">
          {t.name} <span>{t.category.toLowerCase()}</span>
        </div>
        <span className="wing-what">{t.what}</span>
        <span className="wing-ev">
          {shown(t).length > 0 ? (
            shown(t).map((e, i) => (
              <span key={e.url} className="wing-e">
                <Logo domain={e.domain} name={e.publication} size={18} round />
                <span>
                  <a href={e.url} rel="nofollow noopener" target="_blank">
                    {e.publication}
                  </a>
                  : {e.note.charAt(0).toLowerCase() + e.note.slice(1)} ({e.date.length > 4 ? formatMonth(e.date) : e.date})
                  {i < shown(t).length - 1 ? ';' : ''}
                </span>
              </span>
            ))
          ) : t.citableReviews === null ? (
            <>We check its reviews and best-of lists {t.evidence.length ? 'again' : 'for the first time'} in {formatMonth(guide.nextCheck)}.</>
          ) : null}
          {t.citableReviews !== null && t.citableReviews < rising.minReviews && (
            <span>
              {formatCount(t.citableReviews)} of {rising.minReviews} reviews
            </span>
          )}
        </span>
        {t.citableReviews !== null && t.citableReviews >= rising.minReviews && (
          <span className="wing-ready">
            {formatCount(t.citableReviews)} reviews, enough to rate. {t.missing ?? `Its score comes with the ${formatMonth(guide.nextCheck)} check.`}
          </span>
        )}
      </div>
      <span className={`wing-side pill pill-sm pill-${t.side}`}>
        {t.side === 'seekers' ? 'Job seekers' : 'Hiring teams'}
      </span>
    </div>
  )
}

interface Pick {
  /** The tool's id, for Stephanie's verdict face (lib/picks.ts). */
  id: string
  side: 'seekers' | 'hiring'
  name: string
  domain: string
  heading: string
  body: string
  facts: string
  status?: string
  evidence?: { source: string; note: string; url: string }[]
  href: string
  external: boolean
  linkText: string
  /** Set for outbound vendor links: shows what we earn from the click. */
  moneyId?: string
}

/** Stephanie's picks, one per side: editorial judgment, labeled as hers, set beside the evidence. */
function founderPicks(side?: 'seekers' | 'hiring'): Pick[] {
  const seeker = resumeTools().all.find((t) => t.id === risingPick.tool)
  const picks: Pick[] = []
  if (seeker) {
    picks.push({
      id: seeker.id,
      side: 'seekers',
      name: seeker.name,
      domain: seeker.domain,
      heading: risingPick.label,
      body: risingPick.line,
      facts: [
        seeker.rawUserScore !== null ? `Users rate it ${seeker.rawUserScore.toFixed(1)} from ${formatCount(seeker.citableReviews)} ratings` : '',
        seeker.overall !== null && seeker.overall !== undefined ? `our score ${seeker.overall.toFixed(2)}` : '',
        seeker.rank ? `#${seeker.rank} ${seeker.segment}` : '',
      ]
        .filter(Boolean)
        .join(' · '),
      href: `/reviews/${seeker.id}`,
      external: false,
      linkText: `Is ${seeker.name} worth it?`,
    })
  }
  picks.push({
    id: hiringPick.id,
    side: 'hiring',
    name: hiringPick.name,
    domain: hiringPick.domain,
    heading: `${hiringPick.label}`,
    body: hiringPick.line,
    facts: hiringPick.facts,
    status: hiringPick.scoreStatus,
    evidence: hiringPick.evidence,
    href: hiringPick.url,
    external: true,
    linkText: `Visit ${hiringPick.name}`,
    moneyId: hiringPick.id,
  })
  return picks.filter((p) => !side || p.side === side)
}

export function OnTheRise({
  side,
  showPicks = false,
  linkAll = true,
}: {
  side?: 'seekers' | 'hiring'
  showPicks?: boolean
  /** Link to the full On the rise page; off on that page itself. */
  linkAll?: boolean
}) {
  const tools = rising.tools.filter((t) => !side || t.side === side)
  const picks = showPicks ? founderPicks(side) : []
  return (
    <div className={`wings${picks.length ? '' : ' solo'}`}>
      {picks.length > 0 && (
        <div className="note">
          <div className="note-by">
            <Image src="/stephanie.jpg" alt="" width={48} height={48} />
            <span>
              <b>
                <a href="/about/stephanie">Stephanie Murray</a>
              </b>
              Talent Advisor, nearly 20 years experience
            </span>
          </div>
          {picks.map((p) => (
            <div className="note-pick" key={p.name}>
              <PickFace verdict={verdictFor(p.id)} size={112} />
              {!side && (
                <span className={`note-side pill pill-${p.side}`}>
                  {p.side === 'seekers' ? 'For job seekers' : 'For hiring teams'}
                </span>
              )}
              <h3 className="note-h">
                <Logo domain={p.domain} name={p.name} size={44} />
                <span>
                  {p.heading.replace(/ for (job seekers|hiring teams)$/, '')}:{' '}
                  {p.external ? p.name : <a href={p.href}>{p.name}</a>}
                </span>
              </h3>
              <p>{p.body}</p>
              {p.status && <p className="note-status">{p.status}</p>}
              {p.evidence && (
                <ul className="note-ev">
                  {p.evidence.filter((e) => (e as { confirmed?: boolean }).confirmed !== false).map((e) => (
                    <li key={e.url}>
                      <a href={e.url} rel="nofollow noopener" target="_blank">
                        {e.source}
                      </a>
                      : {e.note}
                    </li>
                  ))}
                </ul>
              )}
              {!p.status && <p className="note-facts">{p.facts}</p>}
              <a className="tl tl-strong" href={p.href} {...(p.external ? { rel: 'noopener', target: '_blank' } : {})}>
                {p.linkText} {p.external ? <span className="arr">&#8599;</span> : <span className="arr">&rarr;</span>}
              </a>
              {p.external && p.moneyId && <span className="money">{moneyLine(p.moneyId)}</span>}
            </div>
          ))}
        </div>
      )}
      <div className="board" aria-label={picks.length ? 'New tools to watch' : 'Not rated yet'}>
        <div className="board-head">
          <b>{picks.length ? 'New tools to watch' : 'Not rated yet'}</b>
          <span>checked {shortDate(latestCheck())}</span>
        </div>
        {tools.map((t) => (
          <WingRow t={t} key={t.id} />
        ))}
        <div className="board-foot">
          A tool gets a rating once it has {rising.minReviews} public reviews on sites like G2 or the Chrome Web Store.{' '}
          {linkAll ? (
            <a className="tl" href="/on-the-rise">
              Every tool we&rsquo;re watching
            </a>
          ) : (
            <a className="tl" href="/how-we-review#radar">
              How we find new tools
            </a>
          )}
          . Know one we missed?{' '}
          <a className="tl" href="mailto:hello@hiring.productions?subject=A%20tool%20you%20missed">
            Tell us
          </a>
          .
        </div>
      </div>
    </div>
  )
}
