import { initials } from '@/lib/front-row-options'
import { Shell } from '../../shell'
import { previewOnly } from '../people'
import { ASKED, COMMENTS, LEADERS, TOOL } from '../project'
import { Screen } from './screen'

export const metadata = { title: 'Answers preview', robots: { index: false, follow: false } }

const css = `
  /* The site hides sideways overflow on the body, which would stop anything from sticking. */
  html,body{overflow-x:clip;}
  .an-top{background:var(--night);color:#fff;overflow:hidden;}
  .an-top .wrap{padding-top:clamp(40px,5vw,72px);}
  .an-top .fr-h1{color:#fff;max-width:900px;}
  .an-top .fr-dek{max-width:720px;}
  .an-five{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 28px;}
  .an-meet{margin-top:clamp(40px,4vw,56px);padding-bottom:clamp(48px,5vw,72px);}
  .an-meet li{display:flex;flex-direction:column;align-items:flex-start;}
  .an-face{display:grid;place-items:center;width:112px;height:112px;border:3px solid #fff;border-radius:50%;background:#C4B5FF;color:var(--ink);font-weight:900;font-size:40px;letter-spacing:-.04em;}
  .an-meet h2{margin-top:20px;color:#fff;font-size:23px;line-height:1.2;letter-spacing:-.015em;}
  .an-meet h2 + p{margin-top:4px;color:#fff;font-weight:700;font-size:16px;line-height:1.4;}
  .an-meet p{text-wrap:balance;}
  .an-meet p + p{margin-top:8px;color:#C9C8DA;font-size:16px;line-height:1.5;}
  .an-on{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(32px,4vw,56px);align-items:center;margin-top:36px;}
  .an-on ol{list-style:none;border-top:1px solid var(--rule);}
  .an-on li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:0 16px;padding:18px 0;border-bottom:1px solid var(--rule);}
  .an-on li > b{display:grid;place-items:center;width:34px;height:34px;border:2px solid var(--ink);border-radius:50%;background:var(--coral);color:var(--ink);font-weight:900;font-size:17px;}
  .an-on li p{font-size:18px;font-weight:700;line-height:1.4;color:var(--ink);text-wrap:balance;}
  .an-on li p + p{margin-top:4px;font-size:16px;font-weight:600;color:var(--ink-3);}
  .sc{display:block;width:100%;height:auto;overflow:visible;}
  .sc text{fill:var(--ink);font-size:22px;font-weight:600;}
  .sc .sc-h{font-size:26px;font-weight:900;letter-spacing:-.02em;}
  .sc .sc-l{font-size:20px;font-weight:800;}
  .sc .sc-a{fill:var(--indigo-text);font-weight:800;text-decoration:underline;}
  .sc .sc-on{font-weight:900;}
  .sc-page{fill:#fff;stroke:var(--ink);stroke-width:3;}
  .sc-line{fill:none;stroke:var(--ink);stroke-width:2;}
  .sc-in{fill:#fff;stroke:#8A8A9E;stroke-width:2;}
  .sc-pin{fill:var(--coral);stroke:var(--ink);stroke-width:3;}
  .sc .sc-n{font-weight:900;font-size:25px;}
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
    .an-on{grid-template-columns:minmax(0,1fr);}
    .an-who{display:none;}
    .an-top .an-five{grid-template-columns:minmax(0,1fr);}
    .an-meet{padding-bottom:24px;border-top:1px solid #3A3A48;}
    .an-meet li{display:grid;grid-template-columns:76px minmax(0,1fr);gap:0 18px;padding:24px 0;border-bottom:1px solid #3A3A48;}
    .an-meet li:last-child{border-bottom:0;}
    .an-meet li > *{grid-column:2;}
    .an-meet .an-face{grid-column:1;grid-row:1 / span 5;width:76px;height:76px;font-size:27px;}
    .an-meet h2{margin-top:0;}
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

/** Everything the company gets: who the five are, their comments on the spots that confused them, then each question with all five answers in a row. */
export default function Page() {
  previewOnly()
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="an-top">
        <div className="wrap">
          <h1 className="fr-h1">What five talent leaders&nbsp;think</h1>
          <p className="fr-dek">Five talent leaders used {TOOL}, left comments on the spots that confused them and answered every question in their own words. This page is only for people at your&nbsp;company.</p>
          <ul className="an-five an-meet">
            {LEADERS.map((l) => (
              <li key={l.id}>
                <span className="an-face" aria-hidden="true">
                  {initials(l.name)}
                </span>
                <h2>{l.name}</h2>
                <p>
                  {l.title}, {l.field.toLowerCase()}
                </p>
                <p>{l.about}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap fr-sec">
        <h2>Where they got&nbsp;stuck</h2>
        <p className="lead">This is one screen. You&rsquo;d get every screen that someone commented&nbsp;on.</p>
        <div className="an-on">
          <Screen />
          <ol>
            {COMMENTS.map((c, i) => (
              <li key={c.on}>
                <b aria-hidden="true">{i + 1}</b>
                <div>
                  <p>{c.said}</p>
                  <p>
                    {LEADERS[c.who].name}, on &ldquo;{c.on}&rdquo;
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap fr-sec" style={{ paddingBottom: 32 }}>
        <h2>All 50&nbsp;answers</h2>
      </section>

      <div>
        <div className="an-who" aria-hidden="true">
          <div className="wrap">
            <ul className="an-five">
              {LEADERS.map((l) => (
                <li key={l.id}>
                  <b>{l.name}</b>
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
                  <li key={l.id}>
                    <b>
                      {l.name}, {l.field.toLowerCase()}
                    </b>
                    {l.answers[i]}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="an-end">You can share this with anyone at your company. You can&rsquo;t use the answers, the comments or anyone&rsquo;s name in your&nbsp;marketing.</p>
        </div>
      </div>
    </Shell>
  )
}
