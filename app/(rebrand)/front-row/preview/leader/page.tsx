import { Shell } from '../../shell'
import { previewOnly } from '../people'
import { DOES, TOOL } from '../project'
import { AnswerForm } from './answer-form'

export const metadata = { title: 'Talent leader page preview', robots: { index: false, follow: false } }

const css = `
  /* The site hides sideways overflow on the body, which would stop anything from sticking. */
  html,body{overflow-x:clip;}
  .ld-a{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:clamp(32px,6vw,88px);align-items:start;}
  .ld-side{position:sticky;top:32px;}
  .ld-count{font-weight:900;font-size:clamp(28px,3vw,38px);letter-spacing:-.025em;line-height:1.05;}
  .ld-bar{height:12px;margin-top:16px;border:2px solid var(--ink);border-radius:99px;background:#fff;overflow:hidden;}
  .ld-bar i{display:block;height:100%;background:var(--indigo);transition:width .2s ease;}
  .ld-q{list-style:none;display:grid;gap:34px;}
  .ld-q .fr-f > label{display:grid;grid-template-columns:44px minmax(0,1fr);font-size:clamp(20px,1.9vw,23px);font-weight:900;line-height:1.25;letter-spacing:-.01em;margin-bottom:12px;}
  .ld-q .fr-f > label b{color:var(--indigo-text);font-weight:900;}
  .ld-go{display:inline-flex;flex-wrap:wrap;gap:16px 22px;align-items:center;margin-top:32px;}
  .ld-go p{font-size:16px;line-height:1.45;color:#C9C8DA;max-width:300px;}
  @media(max-width:900px){.ld-a{grid-template-columns:minmax(0,1fr);}.ld-side{position:static;}}
  @media(max-width:640px){.ld-go{display:grid;}.ld-go p{max-width:none;}.ld-q .fr-f > label{grid-template-columns:36px minmax(0,1fr);}}
  @media(prefers-reduced-motion:reduce){.ld-bar i{transition:none;}}
`

export default function Page() {
  previewOnly()
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="fr-hero">
        <div className="wrap" style={{ gridTemplateColumns: 'minmax(0,1fr)', gap: 0, paddingBottom: 'clamp(56px,6vw,84px)' }}>
          <h1>{TOOL}</h1>
          <p className="fr-dek" style={{ maxWidth: 760 }}>
            {DOES} Read the 10 questions before you open it. Use it the way you would at work for about 40 minutes, then take about 20 to answer&nbsp;them.
          </p>
          <div className="ld-go">
            <a className="btn fr-btn is-white" href="#answers">
              Open {TOOL}
            </a>
            <p>Your login is in the email. In this preview, the button only takes you to the&nbsp;questions.</p>
          </div>
        </div>
      </section>
      <section className="wrap fr-sec fr-me-end" id="answers" style={{ paddingTop: 'clamp(56px,6vw,88px)' }}>
        <AnswerForm />
      </section>
    </Shell>
  )
}
