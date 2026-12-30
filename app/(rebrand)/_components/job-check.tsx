'use client'

import { useState } from 'react'
import { JOB_REPORT, JOB_SIGNS, JOB_VERDICTS, JOB_VERIFY_SRC, jobVerdict } from '@/lib/evidence/job-signs'
import { keepLast } from '@/lib/site-line'

/**
 * Tap the signs you see, get a straight answer (Dec 30, 2026, "Fix the first
 * five"). Before this the page listed six signs and left people to work out
 * the answer. Nothing picked is saved or sent. "None of these" is its own
 * choice, so nobody reads "looks fine" before they've looked.
 */
export function JobCheck() {
  const [seen, setSeen] = useState<string[]>([])
  const [none, setNone] = useState(false)

  const toggle = (id: string) => {
    setNone(false)
    setSeen((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }
  const answered = none || seen.length > 0
  const kind = jobVerdict(seen)
  const v = JOB_VERDICTS[kind]
  const reasons = JOB_SIGNS.filter((s) => seen.includes(s.id))

  return (
    <div className="jc">
      <fieldset className="jc-signs">
        <legend>Tap every sign you see</legend>
        {JOB_SIGNS.map((s) => (
          <label className="jc-row" key={s.id}>
            <input type="checkbox" checked={seen.includes(s.id)} onChange={() => toggle(s.id)} />
            <span>{keepLast(s.sign)}</span>
          </label>
        ))}
        <label className="jc-row jc-none">
          <input
            type="checkbox"
            checked={none}
            onChange={() => {
              setNone((n) => !n)
              setSeen([])
            }}
          />
          <span>I don&rsquo;t see any&nbsp;of&nbsp;these</span>
        </label>
      </fieldset>

      <div className={`jc-answer${answered ? ` jc-${kind}` : ''}`} role="status">
        {!answered ? (
          <>
            <h3>Your answer shows up&nbsp;here</h3>
            <p>{keepLast('Tap what you see and you’ll know whether to apply, check first or walk away.')}</p>
            <noscript>
              <p>If you see even one sign, stop. Look for the job on the company&rsquo;s own website, and never send money or bank details to get a&nbsp;job.</p>
            </noscript>
          </>
        ) : (
          <>
            <h3>{keepLast(v.title)}</h3>
            <p>{keepLast(kind === 'walk' && seen.length === 1 ? 'That one sign is enough. You don’t owe them a reply.' : v.lead)}</p>
            {reasons.length > 0 && (
              <ul className="jc-why">
                {reasons.map((r) => (
                  <li key={r.id}>
                    {keepLast(r.why)}{' '}
                    <a href={r.src.url} rel="noopener" target="_blank">
                      {r.src.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="jc-k">What to do now</p>
            <ol className="jc-do">
              {v.steps.map((s) => (
                <li key={s}>{keepLast(s)}</li>
              ))}
            </ol>
            <p className="jc-go">
              {kind === 'walk' ? (
                <a className="btn" href={JOB_REPORT.url} rel="nofollow noopener" target="_blank">
                  Report it to the FTC <span className="arr">&#8599;</span>
                </a>
              ) : (
                <a className="btn" href="#check">
                  Free ways to check <span className="arr">&darr;</span>
                </a>
              )}
              {kind === 'check' && (
                <a className="tl" href={JOB_VERIFY_SRC} rel="noopener" target="_blank">
                  The FTC&rsquo;s advice on checking
                </a>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export const jobCheckCss = `
  .jc{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(28px,4vw,56px);align-items:start;margin-top:32px;}
  .jc-signs{min-width:0;margin:0;padding:0;border:0;}
  .jc-signs legend{padding:0;margin-bottom:12px;font-size:20px;line-height:1.3;font-weight:900;color:var(--ink);}
  .jc-row{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;min-height:64px;padding:14px 16px;border-top:2px solid var(--ink);font-size:18px;line-height:1.45;font-weight:700;color:var(--ink);cursor:pointer;transition:background .15s ease;}
  .jc-row:last-child{border-bottom:2px solid var(--ink);}
  .jc-row input{appearance:none;-webkit-appearance:none;width:28px;height:28px;margin:0;border:3px solid var(--ink);border-radius:8px;background:#fff;display:grid;place-items:center;cursor:pointer;}
  .jc-row input:checked{background:var(--indigo);}
  .jc-row input:checked::after{content:"";width:7px;height:13px;margin-top:-3px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg);}
  .jc-row:hover{background:var(--indigo-tint);}
  .jc-row:has(input:checked){background:var(--indigo-tint);}
  .jc-row input:focus-visible{outline:none;}
  .jc-row:has(input:focus-visible){outline:3px solid var(--indigo);outline-offset:2px;position:relative;z-index:1;}

  .jc-answer{position:sticky;top:88px;padding:clamp(22px,2.8vw,32px);background:var(--paper-2);color:var(--ink);border:3px solid var(--ink);border-radius:18px;box-shadow:8px 8px 0 var(--ink);}
  .jc-fine{background:#DDF8EA;}
  .jc-check{background:#FFF0C2;}
  .jc-walk{background:var(--coral-tint);}
  .jc-answer h3{margin:0;font-size:clamp(28px,3vw,38px);line-height:1.1;font-weight:900;letter-spacing:-0.02em;color:var(--ink);text-wrap:balance;}
  .jc-answer p{margin:12px 0 0;font-size:18px;line-height:1.5;color:var(--ink);text-wrap:pretty;}
  .jc-why{list-style:none;margin:18px 0 0;padding:0;}
  .jc-why li{padding:12px 0;border-top:1.5px solid var(--ink);font-size:16.5px;line-height:1.5;color:var(--ink);text-wrap:pretty;}
  .jc-why li:last-child{border-bottom:1.5px solid var(--ink);}
  .jc-why a{font-size:15px;font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px;}
  .jc-why a:hover{text-decoration-thickness:2px;}
  .jc-answer .jc-k{margin-top:22px;font-size:17px;font-weight:900;}
  .jc-do{margin:8px 0 0;padding-left:22px;font-size:17.5px;line-height:1.5;font-weight:600;color:var(--ink);}
  .jc-do li{padding:4px 0;text-wrap:pretty;}
  .jc-answer .jc-go{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-top:22px;}
  .jc-go .tl{color:var(--ink);font-size:16px;font-weight:700;}
  @media(max-width:900px){.jc{grid-template-columns:minmax(0,1fr);}.jc-answer{position:static;box-shadow:6px 6px 0 var(--ink);}.jc-row{padding:14px 6px;}}
  @media (prefers-reduced-motion: reduce){.jc-row{transition:none;}}
`
