/** Styles for the "Is this job even real?" check. Kept apart from the component, which runs in the browser: a page can only read styles from a plain file. */
export const jobCheckCss = `
  .jc{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(28px,4vw,56px);align-items:start;margin-top:32px;}
  .jc-signs{min-width:0;margin:0;padding:0;border:0;}
  .jc-signs legend{padding:0;margin-bottom:12px;font-size:20px;line-height:1.3;font-weight:900;color:var(--ink);}
  .jc-row{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;min-height:64px;padding:14px 16px;border-top:2px solid var(--ink);font-size:18px;line-height:1.45;font-weight:700;color:var(--ink);cursor:pointer;transition:background .15s ease;}
  .jc-row.jc-none{border-bottom:2px solid var(--ink);}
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
  .jc-do{list-style:decimal;margin:8px 0 0;padding-left:24px;font-size:17.5px;line-height:1.5;font-weight:600;color:var(--ink);}
  .jc-do li{padding:4px 0;text-wrap:pretty;}
  .jc-answer .jc-go{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-top:22px;}
  .jc-go .tl{color:var(--ink);font-size:16px;font-weight:700;}
  .jc-mini{display:none;}
  @media(max-width:900px){.jc-mini{display:flex;position:sticky;bottom:calc(12px + var(--ask-room,0px));z-index:2;align-items:center;justify-content:space-between;gap:14px;margin-top:14px;padding:14px 16px;border:3px solid var(--ink);border-radius:14px;box-shadow:4px 4px 0 var(--ink);color:var(--ink);text-decoration:none;font-size:17px;line-height:1.25;}.jc-mini b{font-weight:900;}.jc-mini span{flex:none;font-weight:700;text-decoration:underline;text-underline-offset:3px;}.jc-mini:focus-visible{outline:3px solid var(--indigo);outline-offset:3px;}}
  .jc-answer{scroll-margin-top:24px;}
  @media(max-width:900px){.jc{grid-template-columns:minmax(0,1fr);}.jc-answer{position:static;box-shadow:6px 6px 0 var(--ink);}.jc-row{padding:14px 6px;}}
  @media (prefers-reduced-motion: reduce){.jc-row{transition:none;}}
`
