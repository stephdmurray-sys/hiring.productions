import { Shell } from '../../shell'
import { previewOnly } from '../people'
import { DOES, TOOL } from '../project'
import { isRecorded, type Search } from '../recorded'
import { AnswerForm } from './answer-form'
import { Hour } from './hour'

export const metadata = { title: 'Talent leader page preview', robots: { index: false, follow: false } }

const css = `
  /* The site hides sideways overflow on the body, which would stop anything from sticking. */
  html,body{overflow-x:clip;}
  .ld-a{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:clamp(32px,6vw,88px);align-items:start;}
  .ld-side{position:sticky;top:32px;}
  .ld-count{font-weight:900;font-size:clamp(28px,3vw,38px);letter-spacing:-.025em;line-height:1.05;}
  .ld-bar{height:12px;margin-top:16px;border:2px solid var(--ink);border-radius:99px;background:#fff;overflow:hidden;}
  .ld-bar i{display:block;height:100%;background:var(--indigo);transition:width .2s ease;}
  .ld-try{list-style:none;counter-reset:t;margin-top:18px;border-top:1px solid var(--rule);max-width:640px;}
  .ld-try li{counter-increment:t;display:grid;grid-template-columns:34px minmax(0,1fr);padding:14px 0;border-bottom:1px solid var(--rule);font-size:19px;font-weight:700;line-height:1.4;color:var(--ink);}
  .ld-try li::before{content:counter(t);font-weight:900;color:var(--indigo-text);}
  .ld-try:focus{outline:none;}
  .fr .ld-hour .fr-btn{margin-top:20px;}
  .fr .ld-hour .ld-after{margin-top:16px;}
  .ld-hour h3 span{display:block;margin-top:6px;font-size:17px;font-weight:600;letter-spacing:0;color:var(--ink-3);}
  .ld-q{list-style:none;display:grid;gap:34px;}
  .ld-q .fr-f > label{display:grid;grid-template-columns:44px minmax(0,1fr);font-size:clamp(20px,1.9vw,23px);font-weight:900;line-height:1.25;letter-spacing:-.01em;margin-bottom:12px;}
  .ld-q .fr-f > label b{color:var(--indigo-text);font-weight:900;}
  .ld-go{display:inline-flex;flex-wrap:wrap;gap:16px 22px;align-items:center;margin-top:32px;}
  .ld-go p{font-size:16px;line-height:1.45;color:#C9C8DA;max-width:300px;}
  @media(max-width:900px){.ld-a{grid-template-columns:minmax(0,1fr);}.ld-side{position:static;}}
  @media(max-width:640px){.ld-go{display:grid;}.ld-go p{max-width:none;}.ld-q .fr-f > label{grid-template-columns:36px minmax(0,1fr);}}
  @media(prefers-reduced-motion:reduce){.ld-bar i{transition:none;}}
`

export default async function Page({ searchParams }: { searchParams: Search }) {
  previewOnly()
  const recorded = await isRecorded(searchParams)
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="fr-hero">
        <div className="wrap" style={{ gridTemplateColumns: 'minmax(0,1fr)', gap: 0, paddingBottom: 'clamp(56px,6vw,84px)' }}>
          <h1>{TOOL}</h1>
          <p className="fr-dek" style={{ maxWidth: 760 }}>
            {DOES} You said yes to an hour with it, so the company knows who you are and is waiting to hear what you&nbsp;think.
          </p>
          <div className="ld-go">
            <a className="btn fr-btn is-white" href="#hour">
              {recorded ? 'Open your Zoom link' : `Open ${TOOL}`}
            </a>
            <p>{recorded ? 'The Zoom link and your login are' : 'Your login is'} in the email Stephanie sent&nbsp;you. In this preview, the button only takes you down the&nbsp;page.</p>
          </div>
        </div>
      </section>
      <section className="wrap fr-sec" id="hour" style={{ paddingTop: 'clamp(56px,6vw,88px)' }}>
        <h2>Your&nbsp;hour</h2>
        <Hour recorded={recorded} />
      </section>
      <section className="wrap fr-sec fr-me-end" id="answers">
        <h2 style={{ marginBottom: 44 }}>The 10&nbsp;questions</h2>
        <AnswerForm recorded={recorded} />
      </section>
    </Shell>
  )
}
