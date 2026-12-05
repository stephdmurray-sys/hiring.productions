import { Dots, Squiggle, Swash, Zigzag } from './retro'
import { ToolIcon } from './free-tools'
import { keepLast } from '@/lib/site-line'
import { HERO, STUCK, sideName } from '@/lib/home-top'
import { freeToolCount } from '@/lib/free-tools'

/**
 * The top of the homepage (Stephanie picked option A, "Clapperboards", Nov 16, 2026): the headline
 * with four trust lines, two solid clapperboards (indigo for job seekers, coral for hiring teams)
 * that clap once as they come into view (Motion adds .is-clapping) and snap shut on hover, then Where are you stuck?, one clapperboard panel per side, with the
 * four questions each side searches for most. Now playing was cut Dec 4, 2026 to shorten the page.
 * Also shown at /mockups/home-a. Needs retroCss on the page.
 */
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
        <div className="wrap">
          <Squiggle className="ha-squig" />
          <h2 id="stuck-h">Where are you stuck?</h2>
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
  .clap-title{font-size:clamp(28px,2.7vw,38px);font-weight:900;line-height:1.02;letter-spacing:-0.025em;text-wrap:balance;}
  .clap-title mark{display:inline-block;background:#fff;color:var(--ink);padding:0 8px;border-radius:10px;transform:rotate(-2deg);}
  .clap-hiring .clap-title mark{transform:rotate(2deg);}
  /* Both clapperboard lines sit on the same three lines (breaks set in lib/home-top.ts); the size follows the card so no line wraps. */
  .clap{container-type:inline-size;}
  .clap-line{font-size:clamp(13px,7.4cqi,17px);line-height:1.5;}
  .clap-line > span{display:block;white-space:nowrap;}
  .clap-go{align-self:flex-start;margin-top:6px;background:#fff;color:var(--ink);}
  .clap:hover .clap-go,.clap:focus-visible .clap-go{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink);}
  /* Keyboard focus: a thick ink ring set off from the card, so it never blends into the card's own color. */
  .clap:focus-visible{outline:3px solid var(--ink);outline-offset:6px;}

  /* Where are you stuck? */
  .ha-stuck{position:relative;background:var(--paper-2);border-top:3px solid var(--ink);border-bottom:3px solid var(--ink);padding:clamp(64px,8vw,104px) 0;}
  .ha-stuck .wrap{position:relative;}
  .ha-squig{top:-18px;right:4%;color:var(--coral);}
  .ha-stuck h2{font-size:clamp(40px,6vw,64px);font-weight:900;letter-spacing:-0.025em;line-height:1.05;text-align:center;}
  .ha-groups{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,3vw,44px);margin-top:44px;}
  /* Each side is its own panel, built like the hero's clapperboards (Stephanie, Dec 5, 2026: the
     side labels were too hard to see): a striped band, a big header in the side's color, then the
     questions on the side's tint. */
  .ha-group{--side:var(--indigo);--tint:var(--indigo-tint);display:flex;flex-direction:column;background:var(--tint);border:3px solid var(--ink);border-radius:24px;box-shadow:8px 8px 0 var(--ink);overflow:hidden;}
  .ha-group-hiring{--side:var(--coral);--tint:var(--coral-tint);}
  .ha-group::before{content:"";height:22px;flex:none;background:repeating-linear-gradient(135deg,var(--ink) 0 18px,#fff 18px 36px);border-bottom:3px solid var(--ink);}
  .ha-group-k{margin:0;padding:18px 26px 20px;background:var(--side);color:#fff;border-bottom:3px solid var(--ink);font-size:clamp(26px,2.6vw,34px);font-weight:900;letter-spacing:-0.02em;line-height:1.1;}
  .ha-group-hiring .ha-group-k{color:var(--ink);}
  .ha-group .ha-tiles{padding:26px 26px 30px;}
  /* Four questions a side, two by two, every tile the same height. */
  .ha-tiles{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:18px;}
  .ha-tile{--fti-accent:var(--indigo);display:flex;flex-direction:column;align-items:center;gap:14px;padding:22px 14px 20px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:18px;box-shadow:6px 6px 0 var(--indigo);text-align:center;text-decoration:none;transition:transform .14s ease,box-shadow .14s ease;}
  .ha-hiring.ha-tile{--fti-accent:var(--coral);box-shadow:6px 6px 0 var(--coral);}
  .ha-tile:hover,.ha-tile:focus-visible{transform:translate(-3px,-3px);box-shadow:9px 9px 0 var(--ink);}
  .ha-icon{flex:none;display:grid;place-items:center;width:72px;height:72px;border:3px solid var(--ink);border-radius:18px;background:var(--indigo-tint);}
  .ha-hiring .ha-icon{background:var(--coral-tint);}
  .ha-tile:nth-child(odd) .ha-icon{transform:rotate(-4deg);}
  .ha-tile:nth-child(even) .ha-icon{transform:rotate(3deg);}
  .ha-icon .fti{width:46px;height:46px;}
  /* Every question sits on exactly two lines, at every width: the break is set in lib/home-top.ts and the size shrinks with the tile so neither line wraps. */
  .ha-q{font-size:clamp(15px,1.3vw,18.5px);font-weight:900;line-height:1.2;letter-spacing:-0.01em;}
  .ha-q > span{display:block;white-space:nowrap;}
  .ha-all{margin-top:48px;text-align:center;}

  .ha-rest{margin-top:48px;padding:16px 20px;border:2px dashed var(--rule-2);border-radius:12px;font-size:15px;color:var(--ink-3);text-align:center;}

  @media(max-width:1000px){
    .ha-hero{grid-template-columns:1fr;}
    .ha-groups{grid-template-columns:1fr;}
    .ha-group{border-radius:20px;box-shadow:6px 6px 0 var(--ink);}
    .ha-group-k{padding:14px 18px 16px;font-size:24px;}
    .ha-group .ha-tiles{padding:18px 16px 22px;}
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
  @media(prefers-reduced-motion:reduce){.clap-stick,.ha-tile{transition:none;}.clap:hover,.clap:focus-visible,.clap:hover .clap-pow,.clap:focus-visible .clap-pow{animation:none;}}
`
