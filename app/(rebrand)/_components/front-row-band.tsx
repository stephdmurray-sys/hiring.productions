import { Theater, theaterCss } from '@/app/(rebrand)/front-row/theater'
import { FRONT_ROW } from '@/lib/front-row-options'

/**
 * The Front Row on the homepage: a movie theater, with the program on the screen (theater.tsx, shared with the
 * top of /front-row). The button goes to the top of /front-row, where people read how it works and where it
 * stands before they apply. No pay amount here (see lib/front-row-options.ts).
 */
export function FrontRowBand() {
  return (
    <section className="frb" id="front-row">
      <Theater>
        <h2>Talent leaders review new hiring tools&nbsp;first</h2>
        <p className="frb-dek">
          <b>{FRONT_ROW}</b> is brand new. You use a hiring tool for about an hour, say what you really think and get paid. The first members are being
          chosen now, before the first tool comes&nbsp;in.
        </p>
        <a className="btn btn-indigo frb-btn" href="/front-row">
          Apply as a talent&nbsp;leader
        </a>
      </Theater>
    </section>
  )
}

/**
 * The door for companies (Stephanie, Jan 1, 2027: a larger pill for companies, as a lead for her, then her own
 * question for them). Talent professionals trying a tool is The Front Row, so it opens that company form. Don't
 * add "free" here: sending a tool in is free and the review isn't.
 */
export function ToolBand() {
  return (
    <section className="tb" id="your-tool" aria-labelledby="tb-h">
      <div className="wrap">
        <div>
          <h2 id="tb-h">Do you have a hiring tool you want experienced talent acquisition professionals to&nbsp;review?</h2>
          <p>Tell us about it and we&rsquo;ll get back to you. Nobody can pay for a score or a&nbsp;ranking.</p>
        </div>
        <a className="tb-pill" href="/front-row/companies#submit">
          Submit your tool <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  )
}

export const frontRowBandCss = `${theaterCss}
  .frb{margin-top:clamp(96px,11vw,140px);scroll-margin-top:0;}
  .frb h2{max-width:760px;margin:0 auto;font-size:clamp(34px,4.5vw,56px);text-wrap:balance;}
  .frb-dek{max-width:600px;margin:20px auto 0;font-size:clamp(17px,1.5vw,19px);line-height:1.6;color:var(--ink-2);text-wrap:balance;}
  .frb-dek b{color:var(--ink);font-weight:800;}
  .frb .frb-btn{margin-top:28px;padding:18px 26px;font-size:17px;}
  .tb{background:var(--indigo);color:#fff;border-block:3px solid var(--ink);}
  .tb .wrap{display:flex;align-items:center;justify-content:space-between;gap:28px 56px;padding-top:clamp(40px,4.4vw,56px);padding-bottom:clamp(40px,4.4vw,56px);}
  .tb h2{margin:0;color:#fff;font-size:clamp(28px,2.65vw,34px);line-height:1.15;text-wrap:balance;}
  .tb p{margin-top:14px;font-size:18px;font-weight:600;line-height:1.5;text-wrap:balance;}
  .tb-pill{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:80px;padding:20px 44px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:999px;box-shadow:6px 6px 0 var(--ink);font-size:clamp(21px,2vw,25px);font-weight:900;letter-spacing:-0.01em;line-height:1.1;text-decoration:none;white-space:nowrap;transition:transform .12s ease,box-shadow .12s ease;}
  .tb-pill:hover{transform:translate(-2px,-2px);box-shadow:9px 9px 0 var(--ink);}
  .tb-pill:active{transform:translate(3px,3px);box-shadow:3px 3px 0 var(--ink);}
  .tb-pill:focus-visible{outline:3px solid #fff;outline-offset:5px;}
  @media(max-width:860px){.tb .wrap{flex-direction:column;align-items:stretch;}.tb-pill{min-height:72px;padding:18px 20px;}}
  @media(prefers-reduced-motion:reduce){.tb-pill,.tb-pill:hover,.tb-pill:active{transition:none;transform:none;}}
`
