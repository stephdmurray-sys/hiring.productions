type TapeGroup = { side: 'seekers' | 'hiring'; label: string; items: { id: string; text: string }[] }

/**
 * A strip of tape rolling across the page (Stephanie, Dec 5, 2026: the top of the page needed movement and a
 * break), high on the left and low on the right: a colored label chip for each side, then its items. Shown
 * twice in a row so the roll loops without a jump. Everything on it is a click away on the page, so it's
 * hidden from screen readers.
 */
export function Tape({ groups }: { groups: TapeGroup[] }) {
  const set = (k: string) => (
    <span className="tk-set" key={k}>
      {groups.map((g) => (
        <span className={`tk-group tk-${g.side}`} key={g.side}>
          <b className="tk-label">{g.label}</b>
          {g.items.map((it) => (
            <span className="tk-item" key={it.id}>
              <i />
              {it.text}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
  return (
    <div className="tk" aria-hidden="true">
      <div className="tk-track">
        {set('a')}
        {set('b')}
      </div>
    </div>
  )
}

export const tapeCss = `
  .tk{--side:var(--indigo);position:relative;z-index:2;width:106%;margin-left:-3%;transform:rotate(1.4deg);background:#fff;color:var(--ink);border-block:3px solid var(--ink);overflow:hidden;}
  .tk-track{display:flex;width:max-content;animation:tk-roll 104s linear infinite;}
  .tk:hover .tk-track{animation-play-state:paused;}
  .tk-set,.tk-group{display:flex;flex:none;align-items:stretch;}
  .tk-hiring{--side:var(--coral);}
  .tk-label{display:flex;align-items:center;padding:0 22px;background:var(--side);color:#fff;font-size:14px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;border-inline:3px solid var(--ink);}
  .tk-hiring .tk-label{color:var(--ink);}
  .tk-item{display:flex;align-items:center;gap:10px;padding:15px 24px;font-size:18px;font-weight:800;white-space:nowrap;}
  .tk-item i{width:11px;height:11px;border-radius:50%;background:var(--side);box-shadow:0 0 0 2px var(--ink);}
  @keyframes tk-roll{to{transform:translateX(-50%);}}
  @media(max-width:640px){
    .tk-item{padding:12px 18px;font-size:16px;}
    .tk-label{font-size:12.5px;padding:0 16px;}
  }
  @media(prefers-reduced-motion:reduce){.tk-track{animation:none;}}
`
