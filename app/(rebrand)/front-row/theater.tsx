/**
 * The Front Row's movie theater (Stephanie, Jan 1, 2027: "make it more of the movie scene where talent leaders
 * have the first review"). You sit a few rows back: the words are on the screen, the front row is right under
 * it with a soft spotlight on one empty seat and the rest falling into shadow, and two dark seats frame the corners. Drawn here in the site's own
 * colors and ink lines. Everything but the words is hidden from screen readers.
 */
const SEATS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]

/** What the light leaves on an armrest, by how far it is from the lit seat. Both of that seat's arms get the same. */
const ARM_LIGHT = ['#E08C9B', '#7A3045', '#542333', '#3A1824']

/**
 * One seat from behind: a padded back with a crown, the shell set into it, and the armrest on its left. The row curves around the screen,
 * so seats away from the middle turn a little and sit lower, and each one gets less light (th-s0 to th-s5).
 */
function Seat({ n }: { n: number }) {
  const away = Math.abs(n)
  return (
    <svg
      className={`th-seat th-s${away}`}
      viewBox="0 0 140 190"
      focusable="false"
      style={{ transform: `translateY(${away * away * 1.1}%) rotate(${n * 0.9}deg)` }}
    >
      <path className="th-arm" d="M-13 200V126C-13 113 9 113 9 126V200Z" />
      <path className="th-rim" style={{ stroke: ARM_LIGHT[Math.min(n > 0 ? n - 1 : away, 3)] }} d="M-10 123C-8 117 4 117 6 123" />
      <path className="th-back" d="M9 200C7 150 7 92 12 52C15 27 30 17 46 13Q70 7 94 13C110 17 125 27 128 52C133 92 133 150 131 200Z" />
      <path className="th-shell" d="M25 200C23 156 23 104 27 68C29 50 38 43 50 40Q70 36 90 40C102 43 111 50 113 68C117 104 117 156 115 200Z" />
      <path className="th-shade" d="M9 200C7 150 7 92 12 52C15 27 30 17 46 13Q70 7 94 13C110 17 125 27 128 52C133 92 133 150 131 200Z" fill="url(#th-fall)" />
      <path className="th-rim" d="M15 50C18 30 32 21 47 17Q70 11 93 17C108 21 122 30 125 50" />
    </svg>
  )
}

/** A seat right in front of you: the headrest, then the shoulder, with a thin edge of light. */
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
        <svg width="0" height="0" style={{ position: 'absolute' }} focusable="false">
          <linearGradient id="th-fall" x1="0" y1="0" x2="0" y2="1">
            <stop className="th-fall-a" offset=".2" />
            <stop className="th-fall-b" offset="1" />
          </linearGradient>
        </svg>
        <span className="th-light">
          <span className="th-beam" />
        </span>
        <div className="th-row">
          {SEATS.map((n) => (
            <Seat n={n} key={n} />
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
  .th-floor{position:relative;height:clamp(236px,21vw,272px);}
  /* What the screen gives off: a low glow that runs out before the walls. */
  .th-light{position:absolute;top:0;bottom:0;left:50%;width:min(100%,1500px);transform:translateX(-50%);overflow:hidden;background:radial-gradient(50% 120% at 50% 0,#32207F 0,#211457 42%,rgba(33,20,87,.38) 72%,rgba(33,20,87,0) 100%);}
  /* The spotlight: soft at the edges, strongest at the seat. The blur sits on the outside so the edges blur too. */
  .th-beam{position:absolute;top:0;left:50%;width:330px;height:100%;transform:translateX(-50%);filter:blur(13px);}
  .th-beam::before{content:"";position:absolute;inset:-26px 30px -30px;background:linear-gradient(to bottom,rgba(198,184,255,.06) 8%,rgba(198,184,255,.30) 62%,rgba(198,184,255,.16));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);}
  .th-row{position:absolute;left:50%;bottom:-8px;display:flex;align-items:flex-end;gap:4px;transform:translateX(-50%);}
  .th-seat{flex:none;width:136px;height:auto;overflow:visible;--back:#1B0D16;--shell:#140B13;--rim:#3A1A2A;}
  .th-seat path{stroke:#0B0A0E;stroke-width:2.5;}
  .th-seat .th-shade{stroke:none;}
  .th-fall-a{stop-color:#0B0812;stop-opacity:0;}
  .th-fall-b{stop-color:#0B0812;stop-opacity:.8;}
  .th-arm{fill:#15101B;}
  .th-back{fill:var(--back);}
  .th-shell{fill:var(--shell);}
  .th-seat .th-rim{fill:none;stroke:var(--rim);stroke-width:2.5;stroke-linecap:round;}
  .th-s0{--back:#FF4F6A;--shell:#E03C57;--rim:#FFD3DA;}
  .th-s1{--back:#5C1A2A;--shell:#4A1522;--rim:#B04A60;}
  .th-s2{--back:#3A121D;--shell:#2E0F18;--rim:#7A3045;}
  .th-s3{--back:#260D15;--shell:#1E0B11;--rim:#54233280;}
  .th-s4{--back:#1A0A10;--shell:#15090D;--rim:#3A182480;}
  /* The two seats in front of you, half out of the picture. */
  .th-near{position:absolute;z-index:3;bottom:0;width:clamp(230px,26vw,400px);height:auto;overflow:hidden;}
  .th-near path{fill:#111116;stroke:#7E2438;stroke-width:5;}
  .th-near .th-edge{stroke:#0B0A0E;stroke-width:16;}
  .th-near .th-seam{fill:none;stroke:#26232F;stroke-width:3;}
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
    .th-floor{height:190px;}
    .th-beam{width:270px;}
    .th-row{gap:2px;}
    .th-seat{width:108px;}
    .th-near{width:170px;}
    .th-left{left:-78px;}
    .th-right{right:-78px;}
  }
`
