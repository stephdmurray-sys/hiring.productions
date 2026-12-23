import Image from 'next/image'
import { Logo } from './logo'
import { VERDICTS, verdictFor } from '@/lib/picks'
import { formatDate } from '@/lib/evidence'
import { keepLast } from '@/lib/site-line'
import { moneyLine } from '@/lib/money'
import type { SourcingRow } from '@/lib/evidence/sourcing'

/**
 * Every rated sourcing tool in one table, by score, with what one recruiter pays for a month or a
 * year (Stephanie, Dec 5, 2026: "what you'll pay for a month, or a year ... easy on the user's eyes
 * and they shouldn't have to scroll to figure things out"). Shown on the sourcing answer and on
 * /guides/sourcing-tool-prices.
 *
 * Her pick gets her face beside its name and nothing more: no highlighted row, no card above
 * (Stephanie: "just add my face down next to Juicebox by the table").
 *
 * Desktop shows both price columns. On a phone the row has room for one, so a For a month / For a
 * year switch picks which (radio buttons and CSS, no script). Tap a row for what it does, the free
 * option and prices in full, G2 numbers with the date, any catch, and sources.
 */
const money = (n: number) => `$${n.toLocaleString('en-US')}`

function Price({ v, per }: { v: number | string; per: 'm' | 'y' }) {
  const label = per === 'm' ? 'For a month: ' : 'For a year: '
  return (
    <span className={`sbd-p sbd-p${per}${typeof v === 'number' ? '' : ' sbd-p-word'}`}>
      <span className="sr">{label}</span>
      {typeof v === 'number' ? money(v) : v}
    </span>
  )
}

export function SourcingBoard({ rows, pickId, scoreHref = '/how-we-review' }: { rows: SourcingRow[]; pickId?: string; scoreHref?: string }) {
  const face = pickId ? VERDICTS[verdictFor(pickId)].face : null
  return (
    <div className="sbd-wrap">
      <div className="sbd-per" role="radiogroup" aria-label="Show prices">
        <input type="radio" name="sbd-per" id="sbd-per-m" defaultChecked />
        <label htmlFor="sbd-per-m">For a month</label>
        <input type="radio" name="sbd-per" id="sbd-per-y" />
        <label htmlFor="sbd-per-y">For a year</label>
      </div>
      <div className="sbd">
        <div className="sbd-head" aria-hidden="true">
          <span className="sbd-h-tool">Tool</span>
          <span className="sbd-h-free">Free to try</span>
          <span className="sbd-h-m">For a month</span>
          <span className="sbd-h-y">For a year</span>
          <span className="sbd-h-score">Score</span>
        </div>
        <ol>
          {rows.map((t, i) => (
            <li key={t.id}>
              <details className="sbd-row">
                <summary>
                  <span className="sbd-rank">{i + 1}</span>
                  <Logo domain={t.domain} name={t.name} size={28} className="sbd-logo" />
                  <span className="sbd-name">
                    <b>{t.name}</b>
                    {t.id === pickId && face && (
                      <span className="sbd-face" role="img" aria-label="Stephanie’s pick" title="Stephanie’s pick">
                        <Image src={face} alt="" width={56} height={56} sizes="28px" />
                      </span>
                    )}
                    {t.watch && <span className="sbd-tag">Watch out</span>}
                  </span>
                  <span className="sbd-free">
                    <span className="sr">Free to try: </span>
                    {t.tryFree}
                  </span>
                  <Price v={t.month} per="m" />
                  <Price v={t.year} per="y" />
                  <span className="sbd-score">
                    <span className="sr">Score: </span>
                    <b>{t.scores.overall.toFixed(2)}</b>
                    <span className="sbd-of">/5</span>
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
                  <span className="sbd-go">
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
      </div>
      <ul className="sbd-key">
        {face && (
          <li>
            <span className="sbd-face sbd-face-key" aria-hidden="true">
              <Image src={face} alt="" width={40} height={40} sizes="20px" />
            </span>
            Stephanie&rsquo;s pick
          </li>
        )}
        <li>Prices are for one recruiter.</li>
        <li>Watch out: tap the row for the catch.</li>
      </ul>
      <p className="sbd-foot">
        <a className="tl" href={scoreHref}>
          How we score <span className="arr">&rarr;</span>
        </a>
      </p>
    </div>
  )
}

export const sourcingBoardCss = `
  .sbd-wrap .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
  .sbd{margin:20px 0 0;background:#fff;border:1px solid rgba(20,16,40,.18);border-radius:16px;overflow:hidden;}
  .sbd ol{list-style:none;margin:0;padding:0;}
  .sbd ol > li{border-top:1px solid rgba(20,16,40,.1);}
  /* rank | logo | name | free to try | month | year | score | arrow */
  .sbd-head,.sbd-row > summary{display:grid;grid-template-columns:18px 28px minmax(0,1fr) 196px 84px 84px 64px 10px;align-items:center;column-gap:12px;padding:0 18px;}
  .sbd-head{min-height:40px;font-size:12.5px;font-weight:700;color:var(--ink-3);background:rgba(20,16,40,.025);}
  .sbd-h-tool{grid-column:1 / 4;padding-left:58px;}
  .sbd-h-free{grid-column:4;}
  .sbd-h-m{grid-column:5;text-align:right;}
  .sbd-h-y{grid-column:6;text-align:right;}
  .sbd-h-score{grid-column:7;text-align:right;}
  .sbd-row > summary{list-style:none;cursor:pointer;min-height:50px;}
  .sbd-row > summary::-webkit-details-marker{display:none;}
  @media(hover:hover){.sbd-row > summary:hover{background:rgba(108,71,255,.04);}}
  .sbd-row > summary:focus-visible{outline:3px solid var(--indigo);outline-offset:-3px;}
  .sbd-rank{font-size:14px;font-weight:800;color:var(--ink-3);font-variant-numeric:tabular-nums;text-align:right;}
  .sbd-name{display:flex;align-items:center;gap:8px;min-width:0;min-height:28px;}
  .sbd-name > b{font-size:16.5px;font-weight:900;color:var(--ink);white-space:nowrap;}
  .sbd-face{flex:none;width:28px;height:28px;border-radius:50%;overflow:hidden;background:var(--coral);border:2px solid var(--ink);}
  .sbd-face img{display:block;width:100%;height:100%;object-fit:cover;}
  .sbd-tag{font-size:12px;font-weight:700;color:var(--ink-3);white-space:nowrap;}
  .sbd-free{font-size:14px;line-height:1.35;color:var(--ink-2);}
  .sbd-p{font-size:16px;font-weight:800;color:var(--ink);text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;}
  .sbd-p-word{font-size:13.5px;font-weight:600;color:var(--ink-3);}
  .sbd-score{text-align:right;white-space:nowrap;}
  .sbd-score b{font-size:16px;font-weight:900;font-variant-numeric:tabular-nums;color:var(--ink);}
  .sbd-of{display:none;}
  .sbd-chev{width:8px;height:8px;border-right:2px solid var(--ink-3);border-bottom:2px solid var(--ink-3);transform:rotate(45deg);margin-top:-4px;transition:transform .2s;}
  .sbd-row[open] .sbd-chev{transform:rotate(-135deg);margin-top:4px;}
  .sbd-more{display:grid;gap:8px;padding:2px 18px 22px 76px;}
  .sbd-more p{margin:0;font-size:15px;line-height:1.55;color:var(--ink-2);max-width:620px;text-wrap:pretty;}
  .sbd-more b{color:var(--ink);}
  .sbd-more .sbd-line{font-size:16px;color:var(--ink);}
  .sbd-cite,.sbd-src a{color:inherit;text-decoration:underline;text-underline-offset:2px;}
  .sbd-more .sbd-src{font-size:13px;color:var(--ink-3);}
  .sbd-go{display:grid;gap:4px;justify-items:start;margin-top:4px;}
  .sbd-go a{font-weight:800;color:var(--coral-text);text-decoration:underline;text-underline-offset:3px;}
  .sbd-key{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px 22px;margin:14px 0 0;padding:0;font-size:13.5px;line-height:1.5;color:var(--ink-3);}
  .sbd-key li{display:inline-flex;align-items:center;gap:6px;}
  .sbd-face.sbd-face-key{width:20px;height:20px;border-width:1.5px;}
  .sbd-foot{display:flex;flex-wrap:wrap;gap:8px 24px;margin:12px 0 0;font-size:15px;}
  .sbd-per{display:none;}
  @media(prefers-reduced-motion:reduce){.sbd-chev{transition:none;}}
  @media(max-width:720px){
    /* Two lines a row: name and score, then the free option and one price. */
    .sbd-head{display:none;}
    .sbd-per{display:inline-flex;margin-top:18px;border:2px solid var(--ink);border-radius:999px;padding:3px;gap:2px;}
    .sbd-per input{position:absolute;opacity:0;pointer-events:none;}
    .sbd-per label{padding:7px 16px;border-radius:999px;font-size:14.5px;font-weight:800;color:var(--ink-2);cursor:pointer;}
    .sbd-per input:checked + label{background:var(--ink);color:#fff;}
    .sbd-per input:focus-visible + label{outline:3px solid var(--indigo);outline-offset:2px;}
    .sbd{margin-top:12px;}
    .sbd-row > summary{grid-template-columns:16px 28px minmax(0,1fr) auto;grid-template-areas:"rank logo name score" "rank logo free price";column-gap:10px;row-gap:2px;padding:10px 14px;min-height:70px;}
    .sbd-name > b{font-size:15.5px;}
    .sbd-p,.sbd-free{line-height:20px;}
    .sbd-rank{grid-area:rank;}
    .sbd-logo{grid-area:logo;}
    .sbd-name{grid-area:name;}
    .sbd-free{grid-area:free;font-size:13.5px;}
    .sbd-p{grid-area:price;padding-right:16px;}
    /* Score reads as a score, lighter than the price under it. */
    .sbd-score{grid-area:score;padding-right:16px;}
    .sbd-score b{font-size:14.5px;font-weight:800;color:var(--ink-2);}
    .sbd-of{display:inline;font-size:12.5px;font-weight:700;color:var(--ink-3);}
    .sbd-key{gap:4px 16px;}
    .sbd-chev{grid-area:score;justify-self:end;align-self:center;}
    .sbd-wrap:has(#sbd-per-m:checked) .sbd-py{display:none;}
    .sbd-wrap:has(#sbd-per-y:checked) .sbd-pm{display:none;}
    .sbd-more{padding:2px 14px 20px;}
    /* A long name shortens with an ellipsis before it can ever run into the score. */
    .sbd-name > b{min-width:0;overflow:hidden;text-overflow:ellipsis;}
  }
  /* Small phones, 360 to 374 wide (Dec 23, 2026): tighter spacing keeps every row on two lines. */
  @media(max-width:374px){
    .sbd-row > summary{grid-template-columns:12px 28px minmax(0,1fr) auto;column-gap:8px;padding:10px 12px;}
    .sbd-free{font-size:13px;}
  }
  /* The smallest phones, under 360 wide: three lines a row (name, free option, then price and score), so nothing collides or wraps. */
  @media(max-width:359px){
    .sbd-row > summary{grid-template-areas:"rank logo name name" "rank logo free free" "rank logo price score";}
    .sbd-name{padding-right:20px;}
    .sbd-chev{grid-area:name;}
    /* Rank and logo sit beside the tool name, the line they belong to. */
    .sbd-rank,.sbd-logo{align-self:start;}
    .sbd-rank{line-height:28px;}
    .sbd-p{text-align:left;padding-right:0;}
    .sbd-score{padding-right:0;}
  }
`
