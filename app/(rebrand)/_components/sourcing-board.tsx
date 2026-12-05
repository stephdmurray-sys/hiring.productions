import { Logo } from './logo'
import { formatDate } from '@/lib/evidence'
import { keepLast } from '@/lib/site-line'
import { moneyLine } from '@/lib/money'
import type { SourcingRow } from '@/lib/evidence/sourcing'

/**
 * Every rated sourcing tool, by score, under the "find people who aren't applying" answer
 * (Stephanie, Dec 5, 2026: "why don't we rate sourcing tools???"). One light card with a row per
 * tool: rank, name, one line on price, score. Tap a row for what it does, what's free, what it
 * costs, its G2 numbers with the date, and any catch, each with a source.
 *
 * Her pick leads the answer above this list in its own card, so here it only gets a small text tag
 * (Stephanie, Dec 5, 2026: "look how ugly you designed it with an overly heavy Pin at the top then
 * again below!"). No row is highlighted, no faces: the list is the data.
 */
export function SourcingBoard({ rows, pickId }: { rows: SourcingRow[]; pickId?: string }) {
  return (
    <>
      <p className="kit-know-note">
        {keepLast('Scores come from public data only: what users rate each tool on G2, how widely it’s used, and whether the price is public. Stephanie’s pick doesn’t change them.')}{' '}
        <a className="tl" href="/how-we-review">
          How we score <span className="arr">&rarr;</span>
        </a>
      </p>
      <ol className="sbd">
        {rows.map((t, i) => (
          <li key={t.id}>
            <details className="sbd-row">
              <summary>
                <span className="sbd-rank">{i + 1}</span>
                <Logo domain={t.domain} name={t.name} size={32} className="sbd-logo" />
                <span className="sbd-name">
                  <b>{t.name}</b>
                  {t.id === pickId && <span className="sbd-tag">Stephanie&rsquo;s pick</span>}
                  {t.watch && <span className="sbd-tag sbd-tag-watch">Watch out</span>}
                </span>
                <span className="sbd-short">{t.short && keepLast(t.short)}</span>
                <span className="sbd-score">
                  <b>{t.scores.overall.toFixed(2)}</b>
                  <span className="rec-bar" aria-hidden="true">
                    <i style={{ width: `${(t.scores.overall / 5) * 100}%` }} />
                  </span>
                </span>
                <span className="sbd-chev" aria-hidden="true" />
              </summary>
              <div className="sbd-more">
                <p className="sbd-line">{keepLast(t.line)}</p>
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
                {t.watch && (
                  <p>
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
                <p className="sbd-src">
                  <a href={t.g2.url} rel="nofollow noopener" target="_blank">
                    G2: {t.g2.rating.toFixed(1)} from {t.g2.reviews} reviews, {formatDate(t.g2.date)}
                  </a>
                  {t.reviewsCover && <> {t.reviewsCover}</>}
                  {' · '}
                  <a href={t.priceSrc.url} rel="nofollow noopener" target="_blank">
                    Prices: {t.priceSrc.label}, {formatDate(t.priceSrc.date)}
                  </a>
                </p>
                <span className="know-go">
                  <a href={`/go/${t.id}`} rel="nofollow noopener">
                    Go to {t.name} <span className="arr">&#8599;</span>
                  </a>
                  <span className="money">{moneyLine(t.id)}</span>
                </span>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </>
  )
}

export const sourcingBoardCss = `
  .sbd{list-style:none;margin:24px 0 0;padding:0;background:#fff;border:1px solid rgba(20,16,40,.18);border-radius:16px;overflow:hidden;}
  .sbd > li + li{border-top:1px solid rgba(20,16,40,.12);}
  .sbd-row > summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:24px 32px minmax(0,1fr) auto 14px;grid-template-areas:"rank logo name score chev" "rank logo short score chev";align-items:center;column-gap:14px;row-gap:2px;min-height:76px;padding:12px 20px;}
  .sbd-row > summary::-webkit-details-marker{display:none;}
  .sbd-row > summary:hover{background:rgba(108,71,255,.04);}
  .sbd-row > summary:focus-visible{outline:3px solid var(--indigo);outline-offset:-3px;}
  .sbd-rank{grid-area:rank;font-size:15px;font-weight:800;color:var(--ink-3);font-variant-numeric:tabular-nums;text-align:right;}
  .sbd-logo{grid-area:logo;}
  .sbd-name{grid-area:name;align-self:end;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;min-width:0;}
  .sbd-name > b{font-size:18px;font-weight:900;color:var(--ink);}
  .sbd-tag{font-size:12.5px;font-weight:800;color:var(--coral-text);white-space:nowrap;}
  .sbd-tag-watch{color:var(--ink-3);font-weight:700;}
  .sbd-short{grid-area:short;align-self:start;font-size:14.5px;line-height:1.4;color:var(--ink-2);}
  .sbd-score{grid-area:score;display:grid;justify-items:end;gap:5px;}
  .sbd-score b{font-size:19px;font-weight:900;font-variant-numeric:tabular-nums;color:var(--ink);line-height:1;}
  .sbd-score .rec-bar{width:64px;}
  .rec-ans .sbd .rec-bar i{background:var(--ink-3);}
  .sbd-chev{grid-area:chev;width:9px;height:9px;border-right:2px solid var(--ink-3);border-bottom:2px solid var(--ink-3);transform:rotate(45deg);margin-top:-5px;transition:transform .2s;}
  .sbd-row[open] .sbd-chev{transform:rotate(-135deg);margin-top:4px;}
  .sbd-more{display:grid;gap:8px;padding:0 20px 22px 104px;}
  .sbd-more p{margin:0;font-size:15px;line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .sbd-more b{color:var(--ink);}
  .sbd-more .sbd-line{font-size:16px;color:var(--ink);}
  .sbd-cite,.sbd-src a{color:inherit;text-decoration:underline;text-underline-offset:2px;}
  .sbd-more .sbd-src{font-size:13px;color:var(--ink-3);}
  .sbd-more .know-go{margin-top:4px;padding-top:0;}
  .sbd .know-go a{color:var(--coral-text);}
  @media(prefers-reduced-motion:reduce){.sbd-chev{transition:none;}}
  @media(max-width:560px){
    /* The price line runs under the score too, so it gets the full width and the rows stay even. */
    .sbd-row > summary{grid-template-columns:16px 32px minmax(0,1fr) auto;grid-template-areas:"rank logo name score" "rank logo short short";column-gap:8px;padding:14px 14px;min-height:80px;}
    /* The open arrow shares the score cell, so the price line keeps the full width. */
    .sbd-chev{grid-area:score;justify-self:end;width:8px;height:8px;}
    .sbd-score{padding-right:15px;}
    .sbd-name{align-self:center;}
    .sbd-name > b{font-size:17px;}
    .sbd-short{font-size:14px;}
    .sbd-score{grid-template-columns:auto;}
    .sbd-score b{font-size:17px;}
    .sbd-score .rec-bar{width:38px;}
    .sbd-more{padding:0 14px 20px;}
  }
`
