import { Shell } from '../../shell'
import { previewOnly } from '../people'
import { ASKED, LEADERS, TOOL } from '../project'

export const metadata = { title: 'Answers preview', robots: { index: false, follow: false } }

const css = `
  /* The site hides sideways overflow on the body, which would stop anything from sticking. */
  html,body{overflow-x:clip;}
  .an-top{background:var(--night);color:#fff;overflow:hidden;}
  .an-top .wrap{padding-top:clamp(40px,5vw,72px);}
  .an-top .fr-h1{color:#fff;max-width:900px;}
  .an-top .fr-dek{max-width:720px;}
  .an-five{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 28px;}
  .an-seats{margin-top:clamp(40px,4vw,56px);}
  .an-seats svg{display:block;width:min(100%,150px);height:auto;}
  .an-seats path{stroke:#0B0A0E;stroke-width:3;}
  .an-seats .a{fill:#FF4F6A;}
  .an-seats .b{fill:#E03C57;}
  @media(min-width:901px){.an-seats svg{margin-left:-10px;}}
  .an-who{position:sticky;top:0;z-index:5;background:#fff;border-bottom:3px solid var(--ink);}
  .an-who .an-five{padding:16px 0;}
  .an-who b{display:block;font-weight:900;font-size:18px;line-height:1.2;color:var(--ink);}
  .an-who span{font-size:16px;font-weight:600;color:var(--ink-3);}
  .an-q{padding:44px 0 40px;border-bottom:1px solid var(--rule);scroll-margin-top:84px;}
  .an-q h2{display:flex;gap:16px;font-size:clamp(25px,2.6vw,32px);line-height:1.15;letter-spacing:-.02em;}
  .an-q h2 i{font-style:normal;color:var(--indigo-text);}
  .an-q .an-five{margin-top:20px;}
  .an-q li{font-size:17px;line-height:1.5;color:var(--ink);}
  .an-q li b{display:none;}
  .an-jump{display:none;}
  .an-end{max-width:760px;padding-top:44px;font-size:17px;color:var(--ink-2);}
  @media(max-width:900px){
    .an-who{display:none;}
    .an-top .an-five{gap:0 10px;}
    .an-jump{display:block;padding-top:48px;}
    .an-jump ol{list-style:none;margin-top:22px;border-top:3px solid var(--ink);}
    .an-jump a{display:grid;grid-template-columns:36px minmax(0,1fr);padding:14px 0;border-bottom:1px solid var(--rule);font-weight:700;font-size:17px;line-height:1.4;color:var(--ink);}
    .an-jump a b{color:var(--indigo-text);font-weight:900;}
    .an-jump a:hover{color:var(--indigo-text);}
    .an-q{scroll-margin-top:0;border-bottom:3px solid var(--ink);}
    .an-q .an-five{grid-template-columns:minmax(0,1fr);}
    .an-q li{padding:16px 0;border-top:1px solid var(--rule);font-size:18px;}
    .an-q li:first-child{border-top:0;padding-top:0;}
    .an-q li b{display:block;font-size:15px;font-weight:700;color:var(--ink-3);margin-bottom:3px;}
  }
`

/** Everything the company gets: each of its questions with all five answers in a row. */
export default function Page() {
  previewOnly()
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="an-top">
        <div className="wrap">
          <h1 className="fr-h1">All 50&nbsp;answers</h1>
          <p className="fr-dek">Five talent leaders used {TOOL} and answered every one. These are their own words, and this page is private to your&nbsp;company.</p>
          <ul className="an-five an-seats" aria-hidden="true">
            {LEADERS.map((l) => (
              <li key={l.field}>
                <svg viewBox="0 0 140 112" focusable="false">
                  <path className="a" d="M9 170C7 130 7 82 12 52C15 27 30 17 46 13Q70 7 94 13C110 17 125 27 128 52C133 82 133 130 131 170Z" />
                  <path className="b" d="M25 170C23 140 23 96 27 68C29 50 38 43 50 40Q70 36 90 40C102 43 111 50 113 68C117 96 117 140 115 170Z" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div>
        <div className="an-who" aria-hidden="true">
          <div className="wrap">
            <ul className="an-five">
              {LEADERS.map((l) => (
                <li key={l.field}>
                  <b>{l.level}</b>
                  <span>{l.field}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav className="wrap an-jump" aria-label="Your 10 questions">
          <h2>Your questions</h2>
          <ol>
            {ASKED.map((q, i) => (
              <li key={q}>
                <a href={`#q${i + 1}`}>
                  <b>{i + 1}</b>
                  <span>{q}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="wrap fr-me-end">
          {ASKED.map((q, i) => (
            <section key={q} className="an-q" id={`q${i + 1}`}>
              <h2>
                <i>{i + 1}</i>
                <span>{q}</span>
              </h2>
              <ul className="an-five">
                {LEADERS.map((l) => (
                  <li key={l.field}>
                    <b>
                      {l.level}, {l.field.toLowerCase()}
                    </b>
                    {l.answers[i]}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="an-end">Share this with anyone at your company. Please don&rsquo;t quote it in your&nbsp;marketing.</p>
        </div>
      </div>
    </Shell>
  )
}
