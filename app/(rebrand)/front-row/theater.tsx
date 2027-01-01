/**
 * The Front Row's movie theater (Stephanie, Jan 1, 2027: "make it more of the movie scene where talent leaders
 * have the first review"). You sit a few rows back: the words are on the screen, the front row is right under
 * it with one seat held for the reader, and two dark seats frame the corners. Drawn here in the site's own
 * colors and ink lines. Everything but the words is hidden from screen readers.
 */
const SEATS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]

/** A seat right in front of you: the headrest, then the shoulder, with a coral edge. */
function NearSeat({ side }: { side: string }) {
  return (
    <svg className={`th-near ${side}`} viewBox="0 0 340 230" aria-hidden="true" focusable="false">
      <path className="th-edge" d="M-20 8 H168 Q212 8 212 52 V98 H230 Q286 104 306 158 Q318 192 322 250 H-20 Z" />
      <path d="M-20 8 H168 Q212 8 212 52 V98 H230 Q286 104 306 158 Q318 192 322 250 H-20 Z" />
      <path className="th-seam" d="M-20 34 H160 Q186 34 186 60 V122 H222 Q262 126 280 168 Q290 196 294 250" />
    </svg>
  )
}

export function Theater({ children }: { children: React.ReactNode }) {
  return (
    <div className="th">
      <div className="th-wall">
        <div className="th-screen">
          <div className="th-pic">{children}</div>
        </div>
      </div>
      <div className="th-floor" aria-hidden="true">
        <span className="th-light" />
        <div className="th-row">
          {SEATS.map((n) => (
            <span className="th-seat" key={n}>
              {n === 0 && (
                <span className="th-tag">
                  Saved
                  <br />
                  for you
                </span>
              )}
            </span>
          ))}
        </div>
        <NearSeat side="th-left" />
        <NearSeat side="th-right" />
      </div>
    </div>
  )
}

export const theaterCss = `
  .th{position:relative;background:#0F0F12;overflow:hidden;}
  .th-wall{max-width:1200px;margin:0 auto;padding:clamp(56px,6vw,80px) 32px 0;}
  /* The screen: a film strip down each side, like a frame of film. */
  .th-screen{position:relative;max-width:1020px;margin:0 auto;padding:0 46px;border:3px solid #fff;border-radius:10px;background:#211457;}
  .th-screen::before,.th-screen::after{content:"";position:absolute;top:12px;bottom:12px;width:20px;background:repeating-linear-gradient(to bottom,#fff 0 16px,transparent 16px 32px);}
  .th-screen::before{left:13px;}
  .th-screen::after{right:13px;}
  .th-pic{background:#fff;color:var(--ink);text-align:center;padding:clamp(44px,5vw,68px) clamp(24px,6vw,84px) clamp(40px,4.6vw,60px);}
  .th-floor{position:relative;height:clamp(210px,20vw,262px);}
  /* The screen's light on the floor: one flat shape. */
  .th-light{position:absolute;top:0;left:50%;width:min(1320px,118%);height:100%;transform:translateX(-50%);background:#211457;clip-path:polygon(15% 0,85% 0,100% 100%,0 100%);}
  .th-row{position:absolute;left:50%;bottom:0;display:flex;align-items:flex-end;gap:12px;transform:translateX(-50%);}
  /* A seat from behind: the back, its stitched panel, and an arm on each side. */
  .th-seat{position:relative;flex:none;width:128px;height:158px;background:var(--coral);border:3px solid var(--ink);border-bottom:0;border-radius:36px 36px 0 0;}
  .th-seat::before{content:"";position:absolute;inset:14px 14px 0;border:3px solid var(--ink);border-bottom:0;border-radius:22px 22px 0 0;opacity:.28;}
  .th-seat::after{content:"";position:absolute;left:-19px;bottom:0;width:22px;height:66px;background:var(--ink);border:3px solid #4B4378;border-bottom:0;border-radius:11px 11px 0 0;z-index:1;}
  .th-tag{position:absolute;z-index:2;left:50%;top:30px;width:112px;padding:13px 6px 12px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:10px;box-shadow:4px 4px 0 var(--ink);font-size:20px;font-weight:900;line-height:1.1;letter-spacing:-0.015em;text-align:center;transform:translateX(-50%) rotate(-5deg);}
  /* The two seats in front of you, half out of the picture. */
  .th-near{position:absolute;z-index:3;bottom:0;width:clamp(230px,26vw,400px);height:auto;overflow:hidden;}
  .th-near path{fill:#16161D;stroke:var(--coral);stroke-width:12;}
  .th-near .th-edge{stroke:#0F0F12;stroke-width:24;}
  .th-near .th-seam{fill:none;stroke:#3A3550;stroke-width:3;}
  .th-left{left:clamp(-110px,-5vw,-30px);}
  .th-right{right:clamp(-110px,-5vw,-30px);transform:scaleX(-1);}
  @media(max-width:640px){
    .th-wall{padding:40px 12px 0;}
    .th-screen{padding:0 24px;border-radius:8px;}
    .th-screen::before,.th-screen::after{width:10px;top:8px;bottom:8px;background:repeating-linear-gradient(to bottom,#fff 0 10px,transparent 10px 20px);}
    .th-screen::before{left:7px;}
    .th-screen::after{right:7px;}
    .th-pic{padding:38px 18px 34px;}
    .th-floor{height:178px;}
    .th-seat{width:104px;height:126px;border-radius:30px 30px 0 0;}
    .th-seat::before{inset:11px 11px 0;}
    .th-seat::after{height:52px;}
    .th-tag{top:24px;width:94px;font-size:17px;padding:10px 4px;}
    .th-near{width:170px;}
    .th-left{left:-78px;}
    .th-right{right:-78px;}
  }
`
