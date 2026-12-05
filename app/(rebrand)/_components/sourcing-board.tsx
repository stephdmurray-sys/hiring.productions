import { Logo } from './logo'
import { PickMark } from './pick-face'
import { PICK_VERDICT } from '@/lib/picks'
import { formatDate } from '@/lib/evidence'
import { keepLast } from '@/lib/site-line'
import { moneyLine } from '@/lib/money'
import type { SourcingRow } from '@/lib/evidence/sourcing'

/**
 * Every rated sourcing tool, best first, under the "find people who aren't applying" answer
 * (Stephanie, Dec 5, 2026: "why don't we rate sourcing tools???"). Each row: the score, what it
 * does, what's free, what it costs, its G2 numbers with the date, and any catch, each with a source.
 */
export function SourcingBoard({ rows }: { rows: SourcingRow[] }) {
  return (
    <>
      <p className="kit-know-note">
        {keepLast('Scored the same way as every board here: what users rate it on G2, how widely it’s used, and whether the price is public. Nobody pays to be on it.')}{' '}
        <a className="tl" href="/how-we-review">
          How we score <span className="arr">&rarr;</span>
        </a>
      </p>
      <ol className="sbd">
        {rows.map((t, i) => {
          const pick = PICK_VERDICT[t.id]
          return (
            <li className="sbd-row" key={t.id}>
              <span className="sbd-rank">{i + 1}</span>
              <div className="sbd-body">
                <div className="sbd-head">
                  <Logo domain={t.domain} name={t.name} size={44} />
                  <div className="sbd-name">
                    <b>{t.name}</b>
                  </div>
                  <span className="sbd-score">
                    <b>{t.scores.overall.toFixed(2)}</b>
                    <span className="rec-bar" aria-hidden="true">
                      <i style={{ width: `${(t.scores.overall / 5) * 100}%` }} />
                    </span>
                  </span>
                </div>
                {pick && (
                  <span className="sbd-pick">
                    <span className="kit-label kit-label-hiring">Stephanie&rsquo;s pick</span>
                    <PickMark verdict={pick} />
                  </span>
                )}
                <p className="sbd-line">{keepLast(t.line)}</p>
                <div className="sbd-facts">
                  <p>
                    <b>Free: </b>
                    {keepLast(t.free ?? 'No free plan or trial listed.')}
                  </p>
                  {t.paid && (
                    <p>
                      <b>If you pay: </b>
                      {keepLast(t.paid)}
                    </p>
                  )}
                </div>
                <p className="sbd-g2">
                  <a href={t.g2.url} rel="nofollow noopener" target="_blank">
                    G2: {t.g2.rating.toFixed(1)} from {t.g2.reviews} reviews, {formatDate(t.g2.date)}
                  </a>
                  {t.reviewsCover && <> {t.reviewsCover}</>}
                </p>
                {t.watch && (
                  <p className="know-watch">
                    <b>Watch out: </b>
                    {keepLast(t.watch.text)}{' '}
                    {t.watch.srcs.map((s, k) => (
                      <a className="sbd-cite" key={s.url} href={s.url} rel="nofollow noopener" target="_blank">
                        {k === 0 ? (t.watch!.srcs.length > 1 ? 'Sources: ' : 'Source: ') : ', '}
                        {s.label}
                      </a>
                    ))}
                  </p>
                )}
                <div className="sbd-foot">
                  <span className="know-go">
                    <a href={`/go/${t.id}`} rel="nofollow noopener">
                      Go to {t.name} <span className="arr">&#8599;</span>
                    </a>
                    <span className="money">{moneyLine(t.id)}</span>
                  </span>
                  <a className="know-src" href={t.priceSrc.url} rel="nofollow noopener" target="_blank">
                    Prices: {t.priceSrc.label}, {formatDate(t.priceSrc.date)}
                  </a>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}

export const sourcingBoardCss = `
  .sbd{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:18px;counter-reset:none;}
  .sbd-row{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:start;padding:20px 22px;background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:5px 5px 0 var(--ink);}
  .sbd-row:first-child{border-color:var(--coral);box-shadow:6px 6px 0 var(--coral);}
  .sbd-rank{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--ink);color:#fff;font-size:18px;font-weight:900;font-variant-numeric:tabular-nums;}
  .sbd-row:first-child .sbd-rank{background:var(--coral);color:var(--ink);}
  .sbd-body{display:grid;gap:10px;min-width:0;}
  .sbd-head{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;}
  .sbd-name{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;min-width:0;}
  .sbd-name > b{font-size:21px;font-weight:900;color:var(--ink);}
  .sbd-pick{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}
  .sbd-pick .kit-label{white-space:nowrap;}
  .sbd-score{display:grid;justify-items:end;gap:6px;}
  .sbd-score b{font-size:24px;font-weight:900;font-variant-numeric:tabular-nums;color:var(--ink);line-height:1;}
  .sbd-score .rec-bar{width:96px;}
  .sbd-line{margin:0;font-size:16.5px;line-height:1.5;color:var(--ink);text-wrap:pretty;}
  .sbd-facts{display:grid;gap:4px;}
  .sbd-facts p{margin:0;font-size:15px;line-height:1.5;color:var(--ink-2);}
  .sbd-facts b{color:var(--ink);}
  .sbd-g2{margin:0;font-size:13.5px;line-height:1.45;color:var(--ink-3);}
  .sbd-g2 a{color:inherit;text-decoration:underline;text-underline-offset:2px;}
  .sbd-cite{color:inherit;text-decoration:underline;text-underline-offset:2px;font-size:12.5px;}
  .sbd-foot{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:8px 18px;}
  .sbd-foot .know-go{margin-top:0;padding-top:2px;}
  .sbd .know-go a{color:var(--coral-text);}
  @media(max-width:560px){
    .sbd-row{padding:18px 14px;gap:10px;}
    .sbd-rank{width:34px;height:34px;font-size:16px;}
    .sbd-head{grid-template-columns:auto minmax(0,1fr);}
    .sbd-score{grid-column:1 / -1;grid-template-columns:auto auto;justify-content:start;align-items:center;gap:10px;}
  }
`
