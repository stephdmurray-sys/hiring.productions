import { REPVERA_NOTE_LABEL, REPVERA_SIDES, repveraLink } from '@/lib/repvera'
import { keepLast } from '@/lib/site-line'
import { TrackedLink } from './picker-track'

/**
 * Stephanie's labeled RepVera note: her label, one line for the side the page is for, what it is, and one button
 * to that side's page on RepVera (Dec 27, 2026). No score and no rank, and it always sits in its own section,
 * outside any ranking. `line` fits the note to what the visitor just did on the page. `page` tags the link and
 * the click count, so /admin shows which pages send people over. Styles are self-contained, like NextStep, so it
 * also works on the static guides.
 */
export function RepveraNote({ side, page, line, className = '' }: { side: 'seekers' | 'hiring'; page: string; line?: string; className?: string }) {
  const s = REPVERA_SIDES[side]
  return (
    <section className={`rvn rvn-${side} ${className}`} id="repvera" aria-labelledby="rvn-h">
      <style dangerouslySetInnerHTML={{ __html: RVN_CSS }} />
      <div className="rvn-in">
        <div className="rvn-note">
          <p className="rvn-k">{REPVERA_NOTE_LABEL}</p>
          <h2 className="rvn-h" id="rvn-h">
            {keepLast(line ?? s.line)}
          </h2>
          <div className="rvn-side">
            <p className="rvn-p">{keepLast(s.body)}</p>
            <TrackedLink className="rvn-btn" href={repveraLink(page, s.path)} event="repvera_profile_click" side={side} page={page} newTab>
              {s.button} <span aria-hidden="true">&#8599;</span>
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  )
}

const RVN_CSS = `
  .rvn{padding:clamp(72px,9vw,120px) 0 0;scroll-margin-top:64px;}
  .rvn-in{max-width:1200px;margin:0 auto;padding:0 32px;}
  .rvn-note{border-left:4px solid #6C47FF;padding:4px 0 8px 28px;}
  .rvn-hiring .rvn-note{border-left-color:#FF4F6A;}
  .rvn .rvn-in .rvn-k{margin:0;font-size:15px;line-height:1.4;font-weight:800;color:#5432E0;}
  .rvn.rvn-hiring .rvn-in .rvn-k{color:#C42E48;}
  .rvn .rvn-in h2.rvn-h{margin:10px 0 0;font-weight:900;font-size:clamp(26px,3vw,36px);line-height:1.15;letter-spacing:-0.02em;color:#1A1A22;text-wrap:balance;}
  .rvn .rvn-in .rvn-p{margin:14px 0 0;max-width:620px;font-size:18px;line-height:1.55;color:#4A4A5A;text-wrap:pretty;}
  .rvn .rvn-in .rvn-btn{display:inline-block;margin-top:22px;padding:15px 22px;border:2px solid #1A1A22;border-radius:8px;background:#6C47FF;color:#fff;font-weight:800;font-size:16px;line-height:1;text-decoration:none;box-shadow:4px 4px 0 #1A1A22;transition:transform .12s ease,box-shadow .12s ease;}
  .rvn.rvn-hiring .rvn-in .rvn-btn{background:#FF4F6A;color:#2A0B14;}
  .rvn .rvn-in .rvn-btn:hover{background:#4B2BD6;color:#fff;transform:translate(-2px,-2px);box-shadow:6px 6px 0 #1A1A22;}
  .rvn.rvn-hiring .rvn-in .rvn-btn:hover{background:#FF3A59;color:#2A0B14;}
  .rvn .rvn-in .rvn-btn:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #1A1A22;}
  .rvn .rvn-in .rvn-btn:focus-visible{outline:3px solid #1A1A22;outline-offset:4px;}
  /* Desktop: the line on the left and what it is beside it, so the note fills the same width as the page. */
  @media(min-width:900px){
    .rvn-note{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:10px clamp(40px,5vw,72px);align-items:start;}
    .rvn-k{grid-column:1 / -1;}
    .rvn .rvn-in h2.rvn-h{margin-top:0;}
    .rvn .rvn-in .rvn-p{margin-top:4px;}
  }
  @media(max-width:760px){.rvn-in{padding:0 18px;}.rvn-note{padding-left:20px;}}
  @media (prefers-reduced-motion: reduce){.rvn .rvn-in .rvn-btn,.rvn .rvn-in .rvn-btn:hover,.rvn .rvn-in .rvn-btn:active{transition:none;transform:none;}}
`
