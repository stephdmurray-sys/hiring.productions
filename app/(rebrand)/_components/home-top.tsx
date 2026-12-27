import { Dots, Squiggle, Swash, Zigzag } from './retro'
import { ToolIcon } from './free-tools'
import Image from 'next/image'
import { keepLast } from '@/lib/site-line'
import { HERO, STUCK, sideName, sideShort } from '@/lib/home-top'
import { FREE_TOOL_CARDS, freeToolCount } from '@/lib/free-tools'
import { Tape } from './score-cards'
import { KeepLast } from './keep-last'

/**
 * The top of the homepage (Stephanie picked option A, "Clapperboards", Nov 16, 2026): the headline
 * with four trust lines, two solid clapperboards (indigo for job seekers, coral for hiring teams)
 * that clap once as they come into view (Motion adds .is-clapping) and snap shut on hover, then Where are you stuck?, one clapperboard panel per side, with the
 * four questions each side searches for most. Now playing was cut Dec 4, 2026 to shorten the page.
 * Also shown at /mockups/home-a. Needs retroCss on the page.
 */
/**
 * The tape above Where are you stuck? (Stephanie, Dec 5, 2026): the other questions the free tools
 * answer, the ones that aren't on the tiles below it. "really" comes out of the tape's wording.
 */
const TILE_LINKS = new Set([...STUCK.seekers, ...STUCK.hiring].map((c) => c.href))
const questionTape = (['seekers', 'hiring'] as const).map((side) => ({
  side,
  label: sideShort(side),
  items: FREE_TOOL_CARDS[side].filter((c) => !TILE_LINKS.has(c.href)).map((c) => ({ id: c.id, text: c.title.replace(/ really\b/, '') })),
}))

export function HomeTop() {
  const lanes = [HERO.seekers, HERO.hiring].map((l, i) => ({ ...l, side: (i === 0 ? 'seekers' : 'hiring') as 'seekers' | 'hiring' }))
  return (
    <>
      <header className="wrap ha-hero">
        <div className="ha-copy">
          <h1 className="display ha-h1">
            Hiring is a{' '}
            <span className="ha-nowrap">
              <Swash>production</Swash>.
            </span>
          </h1>
          <p className="dek ha-dek">{keepLast(HERO.dek)}</p>
          <ul className="ha-trust">
            {HERO.trust.map((t) => (
              <li key={t}>
                <i aria-hidden="true" />
                {keepLast(t)}
              </li>
            ))}
          </ul>
        </div>

        <div className="ha-claps">
          <Dots className="ha-dots" />
          <Zigzag className="ha-zig" />
          {lanes.map((l) => (
            <a className={`clap clap-${l.side}`} href={l.href} key={l.side}>
              <span className="clap-stick" aria-hidden="true" />
              <span className="clap-band" aria-hidden="true" />
              <svg className="clap-pow" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M14 34h16M13 26l13-13M6 22V7" />
              </svg>
              <span className="clap-k">{l.k}</span>
              <span className="clap-title">
                {l.title[0]}
                <mark>{l.title[1]}</mark>
                {l.title[2]}
              </span>
              <span className="clap-line">
                {l.lines.map((x, k) => (
                  <span key={k}>{x}{k < l.lines.length - 1 ? ' ' : ''}</span>
                ))}
              </span>
              <span className="btn clap-go">
                {l.cta} <span className="arr">&rarr;</span>
              </span>
            </a>
          ))}
        </div>
      </header>

      <section className="ha-stuck" id="stuck" aria-labelledby="stuck-h">
        <Tape groups={questionTape} tilt="down" />
        <div className="wrap">
          <Squiggle className="ha-squig" />
          {/* Stephanie, Dec 5, 2026: one of her faces on the left, pointing at the heading. None of her
              photos has her pointing, so her laughing face looks toward it and a drawn arrow does the pointing. */}
          <div className="ha-stuck-head">
            <span className="ha-point" aria-hidden="true">
              <span className="ha-face">
                <Image src="/people/stephanie-love.webp" alt="" width={288} height={288} sizes="144px" />
              </span>
              <svg className="ha-arrow" viewBox="0 0 104 72">
                <path className="ha-arrow-line" pathLength={1} d="M4 50 C 22 62, 44 60, 52 44 C 58 30, 44 24, 40 36 C 36 50, 64 56, 98 30" />
                <path className="ha-arrow-head" pathLength={1} d="M83 32 L98 30 L92 44" />
              </svg>
            </span>
            <h2 id="stuck-h"><KeepLast text="Where are you stuck?" /></h2>
          </div>
          <div className="ha-groups">
            {(['seekers', 'hiring'] as const).map((side) => (
              <div className={`ha-group ha-group-${side}`} key={side}>
                <h3 className="ha-group-k">{sideName(side)}</h3>
                <div className="ha-tiles">
                  {STUCK[side].map((c) => (
                    <a className={`ha-tile ha-${side}`} href={c.href} key={c.id}>
                      <span className="ha-icon">
                        <ToolIcon name={c.icon} />
                      </span>
                      <span className="ha-q">
                        <span>{c.lines[0]}</span> <span>{c.lines[1]}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="ha-all">
            <a className="btn" href="/tools">
              {`See all ${freeToolCount()} free tools`} <span className="arr">&rarr;</span>
            </a>
          </p>
        </div>
      </section>

    </>
  )
}

export const homeTopCss = `
  /* Hero: words left, clapperboards right */
  .ha-nowrap{white-space:nowrap;}
  .ha-hero{overflow-x:clip;display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.3fr);gap:clamp(32px,5vw,72px);align-items:center;padding-top:clamp(56px,7vw,96px);padding-bottom:clamp(72px,9vw,120px);}
  .ha-copy{position:relative;z-index:3;}
  .ha-h1{font-size:clamp(50px,6.4vw,84px);line-height:.98;}
  .ha-h1 .swash-line path{stroke:var(--indigo);}
  .ha-dek{margin-top:26px;max-width:520px;}
  .ha-trust{list-style:none;display:grid;gap:12px;margin:30px 0 0;padding:0;}
  .ha-trust li{display:flex;align-items:center;gap:12px;font-size:17px;font-weight:700;color:var(--ink);}
  .ha-trust i{position:relative;flex:none;width:24px;height:24px;border:2.5px solid var(--ink);border-radius:7px;background:var(--lavender);}
  .ha-trust i::after{content:"";position:absolute;left:6px;top:2px;width:6px;height:11px;border-right:3px solid var(--ink);border-bottom:3px solid var(--ink);transform:rotate(45deg);}

  .ha-claps{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:28px;padding-top:40px;}
  .ha-claps::before{content:"";position:absolute;z-index:0;inset:-8% -10% -14% -8%;border-radius:46% 54% 42% 58% / 52% 44% 56% 48%;background:var(--indigo-tint);}
  .ha-claps > .m-dots,.ha-claps > .m-zig{z-index:1;}
  .ha-dots{top:-6px;right:-18px;color:var(--lavender);}
  .ha-zig{bottom:-46px;left:22%;color:var(--coral);}

  /* A clapperboard: a striped stick hinged at the left that snaps shut on hover */
  .clap{--side:var(--indigo);position:relative;z-index:2;display:flex;flex-direction:column;gap:14px;padding:58px 26px 28px;background:var(--side);color:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:8px 8px 0 var(--ink);text-decoration:none;}
  .clap-hiring{--side:var(--coral);color:var(--ink);}
  .clap-band,.clap-stick{position:absolute;left:-3px;right:-3px;height:30px;border:3px solid var(--ink);background:repeating-linear-gradient(135deg,var(--ink) 0 22px,#fff 22px 44px);}
  .clap-band{top:-3px;border-radius:18px 18px 0 0;}
  .clap-stick{top:-34px;border-radius:8px;transform-origin:3px 100%;transform:rotate(var(--rest,-11deg));transition:transform .22s cubic-bezier(.3,1.6,.6,1);}
  .clap-stick::before{content:"";position:absolute;left:-2px;bottom:-12px;width:14px;height:14px;border-radius:50%;background:var(--ink);}
  .clap:hover .clap-stick,.clap:focus-visible .clap-stick,.clap:active .clap-stick{transform:rotate(0deg);}
  /* The clap (Dec 5, 2026): the stick lifts, snaps shut, the board jolts and three ink marks flash off
     the tip. Once as each board comes into view, and a quicker snap on every hover. */
  .clap{--rest:-11deg;--lift:-24deg;}
  .clap-pow{position:absolute;z-index:3;top:-50px;right:-56px;width:52px;height:52px;fill:none;stroke:var(--ink);stroke-width:4.5;stroke-linecap:round;opacity:0;pointer-events:none;transform-origin:0 100%;}
  @keyframes clap-stick{
    0%{transform:rotate(var(--rest));animation-timing-function:cubic-bezier(.2,.7,.3,1);}
    38%{transform:rotate(var(--lift));animation-timing-function:cubic-bezier(.7,0,1,1);}
    52%{transform:rotate(0deg);animation-timing-function:ease-out;}
    58%{transform:rotate(-3deg);animation-timing-function:ease-in;}
    64%{transform:rotate(0deg);}
    82%{transform:rotate(0deg);animation-timing-function:ease-in-out;}
    100%{transform:rotate(var(--rest));}
  }
  @keyframes clap-jolt{0%,51%{transform:none;}55%{transform:translateY(6px) rotate(var(--tip,.7deg));}63%{transform:translateY(-2px);}72%,100%{transform:none;}}
  @keyframes clap-pow{0%,51%{opacity:0;transform:scale(.3);}56%{opacity:1;transform:scale(1.12);}72%{opacity:1;transform:scale(1);}88%,100%{opacity:0;transform:scale(1.2);}}
  @keyframes clap-jolt-hit{0%{transform:none;}35%{transform:translateY(4px) rotate(var(--tip,.7deg));}70%{transform:translateY(-1px);}100%{transform:none;}}
  @keyframes clap-pow-hit{0%{opacity:0;transform:scale(.3);}25%{opacity:1;transform:scale(1.12);}60%{opacity:1;transform:scale(1);}100%{opacity:0;transform:scale(1.2);}}
  .clap-hiring{--tip:-.7deg;}
  .clap:hover,.clap:focus-visible{animation:clap-jolt-hit .32s ease .12s;}
  .clap:hover .clap-pow,.clap:focus-visible .clap-pow{animation:clap-pow-hit .55s linear .12s both;}
  .clap.is-clapping{animation:clap-jolt 1.15s linear both;}
  /* The board that's clapping sits over its neighbor, so its marks are never hidden. */
  .clap:hover,.clap:focus-visible,.clap.is-clapping{z-index:4;}
  .clap.is-clapping .clap-stick{animation:clap-stick 1.15s both;}
  .clap.is-clapping .clap-pow{animation:clap-pow 1.15s linear both;}
  .clap-k{font-size:14px;font-weight:800;opacity:.92;}
  .clap-title{font-size:clamp(28px,2.7vw,38px);font-weight:900;line-height:1.1;letter-spacing:-0.025em;text-wrap:balance;}
  /* The pill sits a little lower than the line so the g in "building" above it is never covered (Dec 5, 2026). */
  .clap-title mark{display:inline-block;margin-top:.2em;background:#fff;color:var(--ink);padding:0 8px;border-radius:10px;transform:rotate(-2deg);}
  .clap-hiring .clap-title mark{transform:rotate(2deg);}
  /* Both clapperboard lines sit on the same three lines (breaks set in lib/home-top.ts); the size follows the card so no line wraps. */
  .clap{container-type:inline-size;}
  .clap-line{font-size:clamp(13px,7.4cqi,17px);line-height:1.5;}
  .clap-line > span{display:block;white-space:nowrap;}
  .clap-go{align-self:flex-start;margin-top:6px;background:#fff;color:var(--ink);}
  .clap:hover .clap-go,.clap:focus-visible .clap-go{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink);}
  /* Keyboard focus: a thick ink ring set off from the card, so it never blends into the card's own color. */
  .clap:focus-visible{outline:3px solid var(--ink);outline-offset:6px;}

  /* Where are you stuck? (Dec 5, 2026, second pass: the page repeated one look, indigo card left and coral
     card right, three times.) The two sides are now color fields that run to the edges of the screen and
     meet in the middle, with the white question cards on top and the button sitting on the bottom edge. */
  .ha-stuck{position:relative;padding:clamp(48px,6vw,80px) 0 0;overflow-x:clip;}
  .ha-stuck > .tk{margin-bottom:clamp(64px,8vw,112px);}
  .ha-stuck .wrap{position:relative;}
  .ha-squig{top:-18px;right:4%;color:var(--coral);}
  .ha-stuck h2{font-size:clamp(40px,6vw,64px);font-weight:900;letter-spacing:-0.025em;line-height:1.05;text-align:center;}
  /* Centered, so its last two words get no extra room on the right (see .kl in globals.css). */
  .ha-stuck h2 .kl{margin-right:0;}
  /* The heading stays centered; her face and the arrow sit in the space to its left. */
  /* Dec 5, 2026: her circle went 75% larger with less zoom so her face isn't cropped tight, so the face,
     the arrow and the heading now sit together as one centered group at every width. */
  .ha-stuck-head{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;column-gap:clamp(8px,1vw,14px);}
  .ha-stuck-head h2{grid-column:2;margin:0;text-align:left;}
  .ha-point{grid-column:1;grid-row:1;display:flex;align-items:center;gap:4px;}
  .ha-face{position:relative;display:block;flex:none;width:clamp(182px,18.2vw,262px);aspect-ratio:1;border-radius:50%;border:4px solid var(--ink);box-shadow:7px 7px 0 var(--ink);background:var(--lavender);overflow:hidden;transform:rotate(-4deg);transition:transform .22s cubic-bezier(.3,1.6,.5,1);}
  .ha-face img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:50% 50%;transform:scale(1.06) translate(-7%,5%);}
  .ha-face:hover{transform:rotate(4deg) scale(1.06);}
  .ha-arrow{flex:none;width:clamp(96px,9.4vw,136px);height:auto;margin-top:-12%;overflow:visible;animation:pt-nudge 3.4s ease-in-out 2.2s infinite;}
  .ha-arrow path{fill:none;stroke:var(--ink);stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round;}
  /* Motion adds pt-wait, then is-pointing when the heading scrolls in: the face pops in, the arrow
     draws itself toward the heading, then nudges at it every few seconds. */
  .ha-point.pt-wait .ha-face{transform:scale(0);}
  .ha-point.pt-wait .ha-arrow path{opacity:0;}
  .ha-point.is-pointing .ha-face{animation:pt-pop .6s cubic-bezier(.3,1.6,.5,1) backwards;}
  .ha-point.is-pointing .ha-arrow path{stroke-dasharray:1;}
  .ha-point.is-pointing .ha-arrow-line{animation:pt-draw .75s ease-out .4s backwards;}
  .ha-point.is-pointing .ha-arrow-head{animation:pt-draw .25s ease-out 1.1s backwards;}
  @keyframes pt-pop{from{transform:scale(.3) rotate(-18deg);opacity:0;}}
  @keyframes pt-draw{0%{stroke-dashoffset:1;opacity:0;}1%{opacity:1;}100%{stroke-dashoffset:0;}}
  @keyframes pt-nudge{0%,72%,100%{transform:translate(0,0);}80%{transform:translate(7px,-3px);}88%{transform:translate(1px,0);}}
  .ha-groups{display:grid;grid-template-columns:1fr 1fr;margin-top:clamp(40px,5vw,56px);}
  /* The field runs past the page edge: a wide shadow in the side's color, cut off at the middle seam. */
  .ha-group{--side:var(--indigo);display:flex;flex-direction:column;padding:clamp(48px,5.5vw,76px) clamp(24px,3vw,44px) clamp(72px,7vw,100px) 0;background:var(--side);box-shadow:0 0 0 100vmax var(--side);clip-path:inset(0 0 0 -100vmax);}
  .ha-group-hiring{--side:var(--coral);padding-left:clamp(24px,3vw,44px);padding-right:0;clip-path:inset(0 -100vmax 0 0);}
  .ha-group-k{margin:0 0 28px;color:#fff;font-size:clamp(28px,2.8vw,38px);font-weight:900;letter-spacing:-0.02em;line-height:1.1;}
  .ha-group-hiring .ha-group-k{color:var(--ink);}
  /* Four questions a side, two by two, every tile the same height. */
  .ha-tiles{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:18px;}
  .ha-tile{--fti-accent:var(--indigo);display:flex;flex-direction:column;align-items:center;gap:14px;padding:22px 14px 20px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:18px;box-shadow:5px 5px 0 var(--ink);text-align:center;text-decoration:none;transition:transform .14s ease,box-shadow .14s ease;}
  .ha-hiring.ha-tile{--fti-accent:var(--coral);}
  .ha-tile:hover,.ha-tile:focus-visible{transform:translate(-3px,-3px);box-shadow:8px 8px 0 var(--ink);}
  .ha-tile:focus-visible{outline:3px solid #fff;outline-offset:3px;}
  .ha-icon{flex:none;display:grid;place-items:center;width:72px;height:72px;border:3px solid var(--ink);border-radius:18px;background:var(--indigo-tint);transition:transform .22s cubic-bezier(.3,1.6,.5,1);}
  .ha-hiring .ha-icon{background:var(--coral-tint);}
  .ha-tile:nth-child(odd) .ha-icon{transform:rotate(-4deg);}
  .ha-tile:nth-child(even) .ha-icon{transform:rotate(3deg);}
  .ha-tile:hover .ha-icon,.ha-tile:focus-visible .ha-icon{transform:rotate(-9deg) scale(1.08);}
  .ha-icon .fti{width:46px;height:46px;}
  /* Every question sits on exactly two lines, at every width: the break is set in lib/home-top.ts and the size shrinks with the tile so neither line wraps. */
  .ha-q{font-size:clamp(15px,1.3vw,18.5px);font-weight:900;line-height:1.2;letter-spacing:-0.01em;}
  .ha-q > span{display:block;white-space:nowrap;}
  /* The button sits on the fields' bottom edge, half on the color and half on the white. */
  .ha-all{position:relative;z-index:1;margin:-27px 0 0;text-align:center;}
  .ha-all .btn{font-size:17px;padding:17px 26px;}

  .ha-rest{margin-top:48px;padding:16px 20px;border:2px dashed var(--rule-2);border-radius:12px;font-size:15px;color:var(--ink-3);text-align:center;}

  @media(max-width:900px){
    .ha-face{width:150px;box-shadow:6px 6px 0 var(--ink);}
    .ha-arrow{width:82px;}
  }
  /* Phones: her face and the arrow sit above the heading, the arrow turned down toward it. */
  @media(max-width:760px){
    .ha-stuck-head{grid-template-columns:1fr;justify-items:center;row-gap:6px;}
    .ha-stuck-head h2{grid-column:1;grid-row:2;text-align:center;}
    .ha-point{padding-right:24px;}
    .ha-face{width:128px;box-shadow:5px 5px 0 var(--ink);}
    .ha-arrow{width:70px;margin:96px 0 0 -14px;rotate:82deg;}
    .ha-arrow path{stroke-width:5;}
  }
  @media(max-width:1000px){
    .ha-hero{grid-template-columns:1fr;}
    .ha-groups{grid-template-columns:1fr;}
    .ha-group,.ha-group-hiring{padding:44px 0 52px;clip-path:inset(0 -100vmax);}
    .ha-group-hiring{padding-bottom:72px;}
    .ha-group-k{margin-bottom:20px;font-size:28px;}
  }
  @media(max-width:640px){
    /* Phone first screen: headline, one line, then the first clapperboard and its button. The four
       trust lines move under the clapperboards. */
    .ha-hero{padding-top:40px;gap:0;}
    .ha-copy{display:contents;}
    .ha-h1{order:1;}
    .ha-dek{order:2;margin-top:18px;}
    .ha-claps{order:3;}
    .ha-trust{order:4;margin-top:64px;}
    /* The tilted stick rises about 50px at its right end, so the stacked cards need room or it overlaps the card above. */
    .ha-claps{grid-template-columns:1fr;gap:108px;padding-top:64px;}
    .clap{padding:52px 22px 24px;gap:12px;}
    .clap{--rest:-6deg;--lift:-11deg;}
    .clap-pow{right:-12px;top:-80px;width:44px;height:44px;}
    .ha-claps::before{inset:20px -12px -24px -12px;border-radius:32px;}
    .ha-tiles{grid-template-columns:1fr;grid-template-rows:none;}
    .ha-tile{flex-direction:row;text-align:left;padding:16px;}
    .ha-icon{width:60px;height:60px;}
    .ha-q{font-size:18px;}
    .ha-icon .fti{width:38px;height:38px;}
  }
  @media(prefers-reduced-motion:reduce){.ha-arrow{animation:none;}.ha-face{transition:none;}.clap-stick,.ha-tile,.ha-icon{transition:none;}.clap:hover,.clap:focus-visible,.clap:hover .clap-pow,.clap:focus-visible .clap-pow{animation:none;}}
`
