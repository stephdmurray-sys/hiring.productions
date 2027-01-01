import { Pass } from '@/app/(rebrand)/front-row/pass'
import { passCss } from '@/app/(rebrand)/front-row/front-row-css'
import { FRONT_ROW, FRONT_ROW_PAY } from '@/lib/front-row-options'

/**
 * The Front Row on the homepage: one dark section that looks like its own page, so the click feels
 * like walking further in. Stephanie's pass leads, with an empty one beside it. The button goes to
 * the top of /front-row, where people read how it works and where it stands before they apply.
 */
export function FrontRowBand() {
  return (
    <section className="frb" id="front-row">
      <div className="wrap">
        <div>
          <h2>Talent leaders get paid to try new hiring&nbsp;tools</h2>
          <p className="frb-dek">
            <b>{FRONT_ROW}</b> is brand new. You use a hiring tool for about an hour, say what you really think and get {FRONT_ROW_PAY}. Stephanie is
            choosing the first members now, before a company brings the first&nbsp;tool.
          </p>
          <a className="btn frb-btn" href="/front-row">
            Apply as a talent&nbsp;leader
          </a>
          <p className="frb-door">
            Do you have a hiring tool? <a href="/front-row/companies">Submit it on the company&nbsp;page</a>
          </p>
        </div>
        <div className="frb-row" aria-hidden="true">
          <Pass name="Stephanie Murray" sub="Talent Advisor" state="First member" photo />
          <Pass name="Your name" sub="Your title" blank />
        </div>
      </div>
    </section>
  )
}

export const frontRowBandCss = `${passCss}
  .frb{margin-top:clamp(96px,11vw,140px);background:#0F0F12;color:#fff;overflow:hidden;scroll-margin-top:0;}
  .frb + .band{margin-top:0 !important;}
  .frb .wrap{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(40px,5vw,72px);align-items:center;padding-top:clamp(96px,11vw,140px);padding-bottom:clamp(96px,11vw,140px);}
  .frb h2{color:#fff;margin:0;}
  .frb-dek{font-size:clamp(18px,1.6vw,20px);line-height:1.6;color:#DAD9E8;margin-top:24px;max-width:560px;text-wrap:balance;}
  .frb-dek b{color:#fff;font-weight:800;}
  .frb .frb-btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:14px 26px;margin-top:34px;font-size:17px;line-height:1.2;text-align:center;background:#fff;color:var(--ink);border-color:#fff;box-shadow:5px 5px 0 var(--indigo);}
  .frb .frb-btn:hover{box-shadow:7px 7px 0 var(--indigo);}
  .frb .frb-btn:active{box-shadow:2px 2px 0 var(--indigo);}
  .frb-door{margin-top:28px;font-size:16px;line-height:1.5;color:#C9C8DA;}
  .frb-door a{color:#fff;font-weight:700;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;}
  .frb-door a:hover{text-decoration-thickness:3px;}
  .frb :focus-visible{outline:3px solid #FFD166;outline-offset:3px;}
  /* Hers in front, the empty one a step back. */
  .frb-row{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(0,1fr);gap:clamp(24px,3vw,36px);align-items:end;}
  .frb-row .fr-pass{border-color:#fff;box-shadow:10px 10px 0 var(--coral);}
  .frb-row .fr-pass.is-wait{border-color:#8A8A9E;box-shadow:none;}
  @media(max-width:1020px){
    .frb .wrap{grid-template-columns:minmax(0,1fr);gap:56px;}
    .frb-row{max-width:704px;}
  }
  @media(max-width:640px){
    .frb .wrap{padding-top:72px;padding-bottom:80px;}
    .frb .frb-btn{width:100%;}
    .frb-row{gap:22px;}
    .frb-row .is-wait .fr-strip b{font-size:max(14px,8cqw);}
    .frb-row .fr-strip > span{margin-top:2px;}
    /* No room for both on a small pass, so her title stays. */
    .frb-row .fr-strip > span > span:last-child{display:none;}
  }
`
