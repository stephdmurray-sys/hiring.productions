/** The receipt's outline: straight sides and torn edges, as a clip path that fits any size. side and edge pull it in. */
const TEETH = 20
const DEPTH = 8
const paper = (side: number, edge: number) => {
  const x = (i: number) => (i === 0 ? `${side}px` : i === TEETH * 2 ? `calc(100% - ${side}px)` : `${(i * 50) / TEETH}%`)
  // Both edges start and end between two teeth, where the straight sides meet them.
  const steps = Array.from({ length: TEETH * 2 + 1 }, (_, i) => i)
  // At the corners the inner shape starts a little way along the first tooth, so its edge sits that much further out.
  const y = (i: number) => ((i % 2 ? 0 : DEPTH) + edge - (i === 0 || i === TEETH * 2 ? side * 0.85 : 0)).toFixed(1)
  const top = steps.map((i) => `${x(i)} ${y(i)}px`)
  const bottom = steps.map((i) => `${x(i)} calc(100% - ${y(i)}px)`).reverse()
  return `polygon(${[...top, ...bottom].join(',')})`
}

/** Styles for the stack builder (stack-builder.tsx). Kept out of the client file so server pages can read the string. */
export const stackCss = `
  .sb{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:clamp(28px,4vw,56px);align-items:start;margin-top:8px;}
  .sb-main{display:grid;gap:28px;min-width:0;}
  .sb-starters{display:flex;flex-wrap:wrap;gap:12px;align-items:center;}
  .sb-starter{font:inherit;font-weight:800;font-size:16px;padding:14px 18px;border-radius:12px;border:2px solid var(--ink);background:var(--surface);color:var(--ink);box-shadow:4px 4px 0 var(--ink);cursor:pointer;transition:transform .12s ease,box-shadow .12s ease;}
  .sb-starter:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink);}
  .sb-starter-free{background:var(--indigo);color:#fff;}
  .sb-hiring .sb-starter-free{background:var(--surface);color:var(--ink);}
  .sb-hiring .sb-starter[aria-pressed="true"]{background:var(--coral);color:var(--coral-deep);}
  .sb-clear{font:inherit;font-size:15px;font-weight:700;background:none;border:0;color:var(--ink-3);text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:8px;}
  .sb-control{display:grid;gap:12px;padding:22px 24px;border:2px solid var(--ink);border-radius:var(--r-lg);background:var(--surface);}
  .sb-control-2{grid-template-columns:1fr;gap:20px;}
  .sb-control-k{display:block;font-weight:900;font-size:clamp(20px,2vw,24px);letter-spacing:-0.01em;color:var(--ink);margin-bottom:10px;}
  .sb-chips{display:flex;flex-wrap:wrap;gap:8px;}
  .sb-chip{font:inherit;font-weight:800;font-size:15px;padding:10px 14px;border-radius:999px;border:2px solid var(--ink);background:var(--surface);color:var(--ink);cursor:pointer;min-height:44px;}
  .sb-chip[aria-checked="true"]{background:var(--ink);color:#fff;}
  .sb-range{width:100%;max-width:520px;accent-color:var(--indigo);height:28px;}
  .sb-slot{border:2px solid var(--ink);border-radius:var(--r-lg);background:var(--surface);padding:clamp(20px,2.6vw,32px);box-shadow:5px 5px 0 var(--rule-2);transition:box-shadow .15s ease;}
  .sb-slot-on{box-shadow:6px 6px 0 var(--ink);}
  .sb-slot-head{display:flex;justify-content:space-between;align-items:baseline;gap:14px;flex-wrap:wrap;}
  .sb-slot-head h3{font-size:clamp(22px,2.4vw,26px);font-weight:900;letter-spacing:-0.015em;line-height:1.15;margin:0;}
  .sb-slot-state{font-family:var(--mono);font-size:12.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);}
  .sb-slot-on .sb-slot-state{color:var(--indigo-text);}
  .sb-hiring .sb-slot-on .sb-slot-state{color:var(--coral-text);}
  .sb-why{margin:6px 0 0;color:var(--ink-2);font-size:16.5px;}
  .sb-auto{margin:14px 0 0;padding:12px 14px;border-radius:12px;background:var(--coral-tint);color:var(--ink);font-size:16px;line-height:1.45;font-weight:700;text-wrap:pretty;}
  .sb-dupe{margin:16px 0 0;}
  .sb-dupe button{font:inherit;font-size:15.5px;font-weight:800;text-align:left;background:var(--indigo-tint);color:var(--ink);border:2px dashed var(--indigo);border-radius:12px;padding:12px 14px;cursor:pointer;width:100%;}
  .sb-hiring .sb-dupe button{background:var(--coral-tint);border-color:var(--coral);}
  .sb-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:10px;margin-top:18px;}
  /* Even rows: the grid is two across, so an odd last option takes the full row instead of leaving a hole. */
  .sb-opts > :last-child:nth-child(odd){grid-column:1 / -1;}
  .sb-opt{font:inherit;display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;min-height:58px;border-radius:12px;border:2px solid var(--rule-2);background:var(--paper);color:var(--ink);cursor:pointer;transition:transform .12s ease,border-color .12s ease,box-shadow .12s ease;}
  .sb-opt:hover{border-color:var(--ink);transform:translate(-1px,-1px);box-shadow:3px 3px 0 var(--ink);}
  .sb-opt[aria-pressed="true"]{border-color:var(--ink);background:var(--indigo);color:#fff;box-shadow:4px 4px 0 var(--ink);}
  .sb-hiring .sb-opt[aria-pressed="true"]{background:var(--coral);color:var(--coral-deep);}
  .sb-opt .lg{flex:none;}
  .sb-opt-t{display:grid;min-width:0;flex:1;}
  .sb-opt-t b{font-size:15.5px;font-weight:800;line-height:1.2;}
  .sb-opt-t small{font-size:12.5px;font-weight:600;opacity:.8;line-height:1.3;}
  .sb-score{flex:none;font-weight:900;font-size:15px;font-variant-numeric:tabular-nums;}
  .sb-mark{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;border:2px solid currentColor;font-weight:900;font-size:15px;line-height:1;opacity:.55;}
  .sb-opt[aria-pressed="true"] .sb-mark{opacity:1;background:#fff;color:var(--ink);border-color:var(--ink);}
  .sb-detail-name{display:flex;align-items:baseline;gap:14px;margin:0;font-size:17px;}
  .sb-remove{font:inherit;font-size:14.5px;font-weight:700;color:var(--ink-3);background:none;border:0;padding:4px 0;text-decoration:underline;text-underline-offset:3px;cursor:pointer;}
  .sb-remove:hover{color:var(--coral-text);}
  .sb-detail{margin-top:20px;padding-top:18px;border-top:1px dashed var(--rule-2);display:grid;gap:12px;justify-items:start;}
  .sb-free{margin:0;color:var(--ink-2);font-size:16px;max-width:640px;}
  .sb-toggle{display:inline-flex;border:2px solid var(--ink);border-radius:999px;overflow:hidden;}
  .sb-toggle button{font:inherit;font-weight:800;font-size:15px;padding:10px 16px;min-height:44px;background:var(--surface);color:var(--ink);border:0;cursor:pointer;}
  .sb-toggle button[aria-checked="true"]{background:var(--ink);color:#fff;}
  .sb-cost{margin:0;font-size:16px;color:var(--ink-2);}
  .sb-cost b{font-size:22px;font-weight:900;color:var(--ink);margin-right:4px;font-variant-numeric:tabular-nums;}
  .sb-renew{margin:0;font-size:15.5px;font-weight:700;color:var(--ink);background:var(--paper-2,#F2EEE4);border-radius:10px;padding:10px 12px;}
  .sb-trap{margin:0;font-size:15px;font-weight:700;color:var(--coral-text);}
  .sb-trap a{color:inherit;text-decoration:underline;text-underline-offset:3px;}
  /*
   * The bill is a paper receipt: one shape in ink, the same shape in white just inside it, so the outline follows
   * every tooth and closes at any width or height, and the shadow follows it too. The first version cut the teeth
   * out with a mask, which also cut off the outline and the shadow.
   */
  .sb-bill{position:sticky;top:var(--sb-top,20px);}
  .sb-paper{position:relative;isolation:isolate;padding:36px 26px 34px;font-size:14px;line-height:20px;color:var(--ink);}
  .sb-sheet{position:absolute;inset:0;z-index:-1;filter:drop-shadow(6px 6px 0 var(--rule-2));}
  .sb-sheet::before,.sb-sheet::after{content:"";position:absolute;inset:0;}
  .sb-sheet::before{background:var(--ink);clip-path:${paper(0, 0)};}
  .sb-sheet::after{background:#fff;clip-path:${paper(2, 2.6)};}
  .sb-store{display:grid;justify-items:center;text-align:center;gap:2px;padding-bottom:16px;}
  .sb-store span,.sb-paper > :not(.sb-store){font-family:var(--mono);}
  .sb-store b{font-size:23px;font-weight:900;letter-spacing:-0.02em;line-height:28px;}
  .sb-store span{text-transform:uppercase;font-size:13px;letter-spacing:.04em;color:var(--ink-2);}
  .sb-row{display:flex;justify-content:space-between;align-items:baseline;gap:16px;}
  .sb-row span{min-width:0;text-wrap:pretty;}
  .sb-row b{flex:none;font-weight:700;font-variant-numeric:tabular-nums;}
  .sb-empty,.sb-lines,.sb-total,.sb-forget,.sb-perhire,.sb-save,.sb-foot{border-top:2px dashed var(--ink-3);padding:14px 0;margin:0;}
  .sb-empty{text-align:center;color:var(--ink-2);}
  .sb-lines{list-style:none;display:grid;gap:12px;}
  .sb-lines li{display:flex;justify-content:space-between;align-items:baseline;gap:16px;font-weight:700;}
  .sb-lines li span{display:grid;min-width:0;overflow-wrap:anywhere;}
  .sb-lines li small{font-size:12.5px;line-height:18px;font-weight:400;color:var(--ink-2);text-wrap:pretty;}
  .sb-lines li b{flex:none;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums;}
  .sb-count{text-transform:uppercase;}
  .sb-sum{align-items:center;gap:12px;margin-top:2px;}
  .sb-sum span{font-size:20px;font-weight:700;text-transform:uppercase;}
  .sb-sum b{font-size:38px;letter-spacing:-0.04em;line-height:46px;color:var(--indigo);}
  .sb-hiring .sb-sum b{color:var(--coral-text);}
  .sb-sum b.sb-words{font-size:22px;line-height:46px;}
  .sb-plusq{text-align:right;font-weight:700;}
  .sb-for{margin-top:4px;font-size:12.5px;line-height:18px;color:var(--ink-2);}
  .sb-pop{animation:sbpop .35s cubic-bezier(.2,.9,.3,1.4);}
  @keyframes sbpop{from{transform:scale(.9);opacity:.4;}to{transform:none;opacity:1;}}
  .sb-forget{color:var(--coral-text);font-weight:700;}
  .sb-forget b{font-size:18px;}
  .sb-perhire .sb-row b{font-size:18px;}
  .sb-perhire a{color:var(--coral-text);font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;}
  .sb-save{display:grid;gap:4px;}
  .sb-plus{margin-top:-2px;text-align:right;}
  .sb-foot{padding-bottom:0;text-align:center;}
  .sb-policy{text-transform:uppercase;font-weight:700;letter-spacing:.02em;}
  .sb-fine{margin-top:8px;font-size:12px;line-height:18px;color:var(--ink-3);text-wrap:balance;}
  .sb-bill > .sb-paper + *{margin-top:24px;}
  .sb-swap{font-size:15px;font-weight:700;line-height:1.5;color:var(--ink);}
  .sb-remind{display:block;width:100%;margin-top:12px;font:inherit;font-weight:800;font-size:16px;padding:14px 16px;border-radius:var(--r);border:2px solid var(--ink);background:var(--surface);color:var(--ink);box-shadow:4px 4px 0 var(--ink);cursor:pointer;}
  .sb-remind:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink);}
  .sb-free-btn{width:100%;margin-top:22px;font-size:17px;}
  .sb-note{margin-top:14px;font-size:15px;font-weight:700;color:var(--ink);background:var(--indigo-tint);border-radius:12px;padding:12px 14px;overflow-wrap:anywhere;}
  .sb-share{margin-top:14px;}
  .sb-share button{font:inherit;font-size:15px;font-weight:800;background:none;border:0;padding:6px 0;color:var(--indigo-text);text-decoration:underline;text-underline-offset:3px;cursor:pointer;}
  .sb-hiring .sb-share button{color:var(--coral-text);}
  .sb-capture{grid-column:1 / 2;}
  .sb-mini{display:none;}
  @media(max-width:980px){
    .sb-mini{display:flex;position:fixed;left:12px;right:12px;bottom:calc(12px + var(--ask-room,0px));z-index:40;align-items:center;gap:12px;padding:12px 16px;border:2px solid var(--ink);border-radius:14px;background:var(--surface);box-shadow:4px 4px 0 var(--ink);color:var(--ink);text-decoration:none;}
    .sb-mini span{font-weight:800;font-size:14.5px;color:var(--ink-2);}
    .sb-mini b{font-size:26px;font-weight:900;color:var(--indigo);font-variant-numeric:tabular-nums;}
    .sb-mini .sb-mini-words{font-size:19px;}
    .sb-hiring .sb-mini b{color:var(--coral-text);}
    .sb-mini .sb-mini-go{margin-left:auto;color:var(--ink);text-decoration:underline;text-underline-offset:3px;}
    .sb{grid-template-columns:1fr;}
    .sb-bill{position:relative;top:0;order:2;width:100%;max-width:400px;margin:0 auto;}
    .sb-capture{grid-column:auto;order:3;}
  }
  @media (prefers-reduced-motion: reduce){.sb-pop{animation:none;}.sb-starter,.sb-opt,.sb-slot{transition:none;}.sb-starter:hover,.sb-opt:hover{transform:none;}}
`
