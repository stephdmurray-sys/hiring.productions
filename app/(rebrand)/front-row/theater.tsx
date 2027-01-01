import { Viewer, audienceCss } from './audience'

/**
 * The Front Row's movie theater (Stephanie, Jan 1, 2027: "make it more of the movie scene where talent leaders
 * have the first review"). You sit a few rows back: the words are on the screen, the front row is right under
 * it with people in it and one empty seat lit up for the reader, and two dark seats frame the corners. Drawn here in the site's own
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

/** One outline of the sign, `d` in from its edge. The scooped corners share a center, so every outline runs parallel. It starts at the top center, so the bulbs match on all four corners. */
function signPath(d: number) {
  const [l, t, r, b] = [4, 4, 496, 148]
  const radius = 20 + d
  const c = Math.round(Math.sqrt(radius * radius - d * d) * 100) / 100
  const arc = `A${radius} ${radius} 0 0 0`
  return `M250 ${t + d} H${r - c} ${arc} ${r - d} ${t + c} V${b - c} ${arc} ${r - c} ${b - d} H${l + c} ${arc} ${l + d} ${b - c} V${t + c} ${arc} ${l + c} ${t + d} Z`
}

/** A multiple of four: the lights chase in four sets, and the corners match. */
const BULBS = 48

/**
 * The lit sign over the screen (Stephanie, Jan 1, 2027: "what about “Now Casting” as a fun sign"). It's for
 * talent leaders: she's choosing the first members. It comes after the words in the page, so a screen reader
 * hears the heading first. When she stops taking applications, take it down.
 */
function NowCasting() {
  return (
    <div className="th-sign">
      <svg viewBox="0 0 500 152" role="img" aria-label="Now Casting" focusable="false">
        <path className="th-sign-frame" d={signPath(0)} />
        <path className="th-sign-panel" d={signPath(30)} />
        <path className="th-bulb th-socket" d={signPath(15)} pathLength={BULBS} />
        <path className="th-bulb th-unlit" d={signPath(15)} pathLength={BULBS} />
        {[0, 1, 2, 3].map((n) => (
          <path className="th-bulb th-lit" key={n} d={signPath(15)} pathLength={BULBS} style={{ strokeDashoffset: -n, animationDelay: `${n * 0.2 - 0.8}s` }} />
        ))}
        <text x="250" y="93" textAnchor="middle">
          Now Casting
        </text>
      </svg>
    </div>
  )
}

export function Theater({ children }: { children: React.ReactNode }) {
  return (
    <div className="th">
      <div className="th-wall">
        <div className="th-screen">
          <div className="th-pic">{children}</div>
          <NowCasting />
        </div>
      </div>
      <div className="th-floor" aria-hidden="true">
        <span className="th-light" />
        <span className="th-beam" />
        <div className="th-row">
          {SEATS.map((n) => (
            <span className={n === 0 ? 'th-seat th-open' : 'th-seat'} key={n}>
              <Viewer seat={n} />
            </span>
          ))}
        </div>
        <NearSeat side="th-left" />
        <NearSeat side="th-right" />
      </div>
    </div>
  )
}

export const theaterCss = `${audienceCss}
  .th{position:relative;background:#0F0F12;overflow:hidden;}
  .th-wall{max-width:1200px;margin:0 auto;padding:clamp(124px,11.5vw,148px) 32px 0;}
  /* The screen: a film strip down each side, like a frame of film. */
  .th-screen{position:relative;max-width:1020px;margin:0 auto;padding:0 46px;border:3px solid #fff;border-radius:10px;background:#211457;}
  .th-screen::before,.th-screen::after{content:"";position:absolute;top:12px;bottom:12px;width:20px;background:linear-gradient(to bottom,transparent 25%,#fff 25% 75%,transparent 75%) 0 0/100% 32px round;}
  .th-screen::before{left:13px;}
  .th-screen::after{right:13px;}
  .th-pic{background:#fff;color:var(--ink);text-align:center;padding:clamp(92px,8.8vw,120px) clamp(24px,6vw,84px) clamp(40px,4.6vw,60px);}
  /* The sign hangs from the ceiling on two rods and overlaps the top of the screen. */
  .th-sign{position:absolute;z-index:2;top:0;left:50%;width:clamp(400px,35vw,500px);transform:translate(-50%,-56%);}
  .th-sign::before,.th-sign::after{content:"";position:absolute;z-index:-1;bottom:calc(100% - 4px);width:5px;height:300px;background:#8A8A9E;}
  .th-sign::before{left:20%;}
  .th-sign::after{right:20%;}
  .th-sign svg{display:block;width:100%;height:auto;overflow:visible;}
  .th-sign-frame{fill:var(--coral);stroke:var(--ink);stroke-width:5;}
  .th-sign-panel{fill:var(--indigo-ink);stroke:var(--ink);stroke-width:4;}
  .th-sign text{fill:#fff;font-size:55px;font-weight:900;letter-spacing:-0.025em;}
  .th-bulb{fill:none;stroke-linecap:round;stroke-dasharray:0 1;}
  .th-socket{stroke:var(--ink);stroke-width:17;}
  .th-unlit{stroke:#8E1D35;stroke-width:11;}
  .th-lit{stroke:#fff;stroke-width:11;stroke-dasharray:0 4;}
  /* Two on, two off, running clockwise. Each bulb comes on 1.25 times a second: keep it under 3. */
  @media(prefers-reduced-motion:no-preference){.th-lit{animation:th-chase .8s linear infinite;}}
  @keyframes th-chase{0%,44%{opacity:1;}52%,92%{opacity:0;}100%{opacity:1;}}
  .th-floor{position:relative;height:296px;}
  /* The screen's light on the floor: one flat shape. */
  .th-light{position:absolute;top:0;left:50%;width:min(1320px,118%);height:100%;transform:translateX(-50%);background:var(--indigo);clip-path:polygon(15% 0,85% 0,100% 100%,0 100%);}
  /* It falls on the one empty seat. */
  .th-beam{position:absolute;top:0;left:50%;width:250px;height:100%;transform:translateX(-50%);background:var(--lavender);clip-path:polygon(0 0,100% 0,76% 100%,24% 100%);}
  .th-row{position:absolute;left:50%;bottom:0;display:flex;align-items:flex-end;gap:12px;transform:translateX(-50%);}
  /* A seat from behind: the back, its stitched panel, and an arm on each side. */
  .th-seat{position:relative;flex:none;width:128px;height:158px;background:#D93B56;border:3px solid var(--ink);border-bottom:0;border-radius:36px 36px 0 0;}
  .th-seat::before{content:"";position:absolute;inset:14px 14px 0;border:3px solid var(--ink);border-bottom:0;border-radius:22px 22px 0 0;opacity:.28;}
  .th-seat::after{content:"";position:absolute;left:-19px;bottom:0;width:22px;height:66px;background:var(--ink);border:3px solid #4B4378;border-bottom:0;border-radius:11px 11px 0 0;z-index:1;}
  .th-open{background:#FF7488;}
  .th-open::before{background:#FF93A3;border-bottom:0;opacity:1;border-color:#D93B56;}
  /* The two seats in front of you, half out of the picture. */
  .th-near{position:absolute;z-index:3;bottom:0;width:clamp(230px,26vw,400px);height:auto;overflow:hidden;}
  .th-near path{fill:#16161D;stroke:var(--coral);stroke-width:12;}
  .th-near .th-edge{stroke:#0F0F12;stroke-width:24;}
  .th-near .th-seam{fill:none;stroke:#3A3550;stroke-width:3;}
  .th-left{left:clamp(-110px,-5vw,-30px);}
  .th-right{right:clamp(-110px,-5vw,-30px);transform:scaleX(-1);}
  @media(max-width:640px){
    .th-wall{padding:72px 12px 0;}
    .th-sign{width:min(272px,70vw);transform:translate(-50%,-58%);}
    .th-sign::before,.th-sign::after{width:4px;}
    .th-screen{padding:0 24px;border-radius:8px;}
    .th-screen::before,.th-screen::after{width:10px;top:8px;bottom:8px;background-size:100% 20px;}
    .th-screen::before{left:7px;}
    .th-screen::after{right:7px;}
    .th-pic{padding:56px 18px 34px;}
    .th-floor{height:232px;}
    .th-beam{width:190px;}
    .th-seat{width:104px;height:126px;border-radius:30px 30px 0 0;}
    .th-seat::before{inset:11px 11px 0;}
    .th-seat::after{height:52px;}
      .th-near{width:170px;}
    .th-left{left:-78px;}
    .th-right{right:-78px;}
  }
`
