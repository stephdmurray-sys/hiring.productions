import Image from 'next/image'
import { liveChannels, type Channel } from '@/lib/follow-stephanie'

/**
 * Follow Stephanie (Dec 4, 2026): her channels as a fanned hand of phones, each screen in a side
 * color with her cutout rising from the bottom (or a still from one of her videos, see
 * lib/follow-stephanie.ts). Hover straightens a phone, lifts it and spins its play button.
 * No follower counts, views or likes: nothing on it is a number.
 */
export function FollowStephanie({ title = 'Follow Stephanie', heading = 'h3', small = false }: { title?: string; heading?: 'h2' | 'h3'; small?: boolean }) {
  const H = heading
  const channels = liveChannels()
  if (!channels.length) return null
  return (
    <div className={small ? 'fs fs-small' : 'fs'}>
      <H className={heading === 'h2' ? 'fs-k fs-k2' : 'fs-k'}>{title}</H>
      <ul className="fs-phones" data-n={channels.length}>
        {channels.map((c) => (
          <li key={c.id}>
            <a className={`fs-phone fs-${c.tone}`} href={c.url!} target="_blank" rel="me noopener noreferrer" aria-label={`Stephanie on ${c.name}`}>
              <span className="fs-screen">
                <span className="fs-notch" aria-hidden="true" />
                <span className="fs-app" aria-hidden="true">
                  <Glyph id={c.id} />
                </span>
                <Image
                  className={c.still.kind === 'face' ? 'fs-face' : 'fs-still'}
                  src={c.still.src}
                  alt=""
                  width={c.still.kind === 'face' ? 480 : 540}
                  height={c.still.kind === 'face' ? 480 : 960}
                  sizes="(max-width: 640px) 34vw, 200px"
                />
                <span className="fs-play" aria-hidden="true" />
              </span>
              <span className="fs-name">{c.name}</span>
              {c.handle && <span className="fs-handle">{c.handle}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Glyph({ id }: { id: Channel['id'] }) {
  if (id === 'linkedin')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" />
        <circle cx="8" cy="7.6" r="1.7" fill="#fff" />
        <rect x="6.4" y="10.4" width="3.2" height="7.6" rx=".6" fill="#fff" />
        <path d="M11.4 10.4h3v1.2c.5-.9 1.5-1.4 2.7-1.4 2 0 3.1 1.3 3.1 3.7V18h-3.2v-3.6c0-1-.4-1.6-1.2-1.6-.9 0-1.3.6-1.3 1.6V18h-3.1z" fill="#fff" />
      </svg>
    )
  if (id === 'instagram')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4">
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.5 3v11.6a3.6 3.6 0 1 1-3.6-3.6" />
      <path d="M13.5 3c.5 2.7 2.4 4.4 5.2 4.6" />
    </svg>
  )
}

export const followStephanieCss = `
  .fs-k{font-size:clamp(22px,2.2vw,26px);font-weight:900;letter-spacing:-0.015em;line-height:1.15;color:var(--ink);}
  .fs-k2{font-size:clamp(40px,6vw,64px);letter-spacing:-0.025em;line-height:1.05;}
  .fs-phones{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,190px));gap:clamp(14px,2vw,26px);}
  .fs-phones[data-n="2"]{--n:2;}
  .fs-phones[data-n="1"]{--n:1;}
  .fs-phone{container-type:inline-size;display:flex;flex-direction:column;align-items:center;gap:4px;color:var(--ink);text-decoration:none;}
  .fs-screen{--tone:var(--indigo);position:relative;display:block;width:100%;aspect-ratio:9/16;overflow:hidden;background:var(--tone);border:3px solid var(--ink);border-radius:26px;box-shadow:7px 7px 0 var(--ink);transition:transform .2s cubic-bezier(.3,1.5,.6,1),box-shadow .2s ease;}
  .fs-coral .fs-screen{--tone:var(--coral);}
  .fs-lavender .fs-screen{--tone:var(--lavender);}
  /* A hand of cards: each phone leans its own way and steps off the line a little. */
  .fs-phones li:nth-child(3n+1) .fs-screen{transform:rotate(-5deg);}
  .fs-phones li:nth-child(3n+2) .fs-screen{transform:rotate(3deg) translateY(-14px);}
  .fs-phones li:nth-child(3n) .fs-screen{transform:rotate(-2deg) translateY(6px);}
  .fs-phone:hover .fs-screen,.fs-phone:focus-visible .fs-screen{transform:rotate(0deg) translateY(-10px) scale(1.04);box-shadow:10px 10px 0 var(--ink);}
  .fs-phone:focus-visible{outline:none;}
  .fs-phone:focus-visible .fs-screen{outline:3px solid var(--ink);outline-offset:6px;}
  .fs-notch{position:absolute;z-index:2;top:9px;left:50%;width:34%;height:12px;margin-left:-17%;border-radius:8px;background:var(--ink);}
  .fs-app{position:absolute;z-index:2;top:30px;left:12px;display:grid;place-items:center;width:38px;height:38px;background:#fff;color:var(--ink);border:2.5px solid var(--ink);border-radius:11px;transform:rotate(-6deg);}
  .fs-app svg{width:24px;height:24px;}
  .fs-face{position:absolute;left:-34%;bottom:-3%;width:168%;max-width:none;height:auto;}
  .fs-still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .fs-play{position:absolute;z-index:2;right:12px;bottom:12px;width:44px;height:44px;border-radius:50%;background:#fff;border:2.5px solid var(--ink);box-shadow:3px 3px 0 var(--ink);transition:transform .3s cubic-bezier(.3,1.5,.6,1);}
  .fs-play::after{content:"";position:absolute;left:16px;top:11px;border-left:14px solid var(--ink);border-top:9px solid transparent;border-bottom:9px solid transparent;}
  .fs-phone:hover .fs-play,.fs-phone:focus-visible .fs-play{transform:rotate(360deg) scale(1.12);}
  .fs-name{margin-top:22px;font-size:18px;font-weight:900;letter-spacing:-0.01em;}
  .fs-handle{font-size:14px;font-weight:700;color:var(--ink-3);white-space:nowrap;text-align:center;}
  /* A phone too narrow for the whole handle on one line shows just the app name. */
  @container (max-width:158px){.fs-handle{display:none;}}
  .fs-phone:hover .fs-name{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;}
  @media(max-width:640px){
    .fs-phones{grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:14px;}
    .fs-screen{border-radius:20px;box-shadow:5px 5px 0 var(--ink);}
    .fs-app{top:26px;left:8px;width:32px;height:32px;border-radius:9px;}
    .fs-app svg{width:20px;height:20px;}
    .fs-play{right:8px;bottom:8px;width:36px;height:36px;}
    .fs-play::after{left:13px;top:8px;border-left-width:12px;border-top-width:8px;border-bottom-width:8px;}
    .fs-name{margin-top:16px;font-size:16px;}
  }
  /* The homepage's small set (Stephanie, Jan 1, 2027: her section took too much of the page): the same phones, about half the size. */
  .fs-small .fs-k{margin-top:10px;font-size:19px;}
  .fs-small .fs-phones{grid-template-columns:repeat(var(--n,3),minmax(0,98px));gap:18px;margin:22px 8px 0 0;}
  .fs-small .fs-screen{border-width:2.5px;border-radius:18px;box-shadow:4px 4px 0 var(--ink);}
  .fs-small .fs-phones li:nth-child(3n+2) .fs-screen{transform:rotate(3deg) translateY(-7px);}
  .fs-small .fs-phone:hover .fs-screen,.fs-small .fs-phone:focus-visible .fs-screen{transform:rotate(0deg) translateY(-6px) scale(1.04);box-shadow:6px 6px 0 var(--ink);}
  .fs-small .fs-notch{top:7px;height:8px;}
  .fs-small .fs-app{top:20px;left:7px;width:28px;height:28px;border-width:2px;border-radius:8px;}
  .fs-small .fs-app svg{width:18px;height:18px;}
  .fs-small .fs-play{right:7px;bottom:7px;width:28px;height:28px;border-width:2px;box-shadow:2px 2px 0 var(--ink);}
  .fs-small .fs-play::after{left:9px;top:6px;border-left-width:9px;border-top-width:6px;border-bottom-width:6px;}
  .fs-small .fs-name{margin-top:12px;font-size:15px;}
  @media(prefers-reduced-motion:reduce){.fs-screen,.fs-play{transition:none;}.fs-phone:hover .fs-play{transform:none;}}
`
