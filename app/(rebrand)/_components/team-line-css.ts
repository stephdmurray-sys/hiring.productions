/** Styles for team-line-builder.tsx, on top of value-prop-css.ts. Every two-column row shares one split. */
export const teamLineCss = `
  .tl-sec{padding-top:clamp(64px,7vw,96px);}
  .tl-first{padding-top:clamp(32px,3.5vw,44px);}
  .tl-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,3.4vw,44px);margin-top:32px;}
  .tl-ask{align-items:center;}
  .tl-check{align-items:start;margin-top:0;}
  .tl-build{align-items:stretch;}
  .tl-msg{display:grid;gap:16px;justify-items:start;padding:clamp(22px,3vw,32px);background:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:6px 6px 0 var(--ink);}
  .tl-msg p{margin:0;font-size:17px;line-height:1.55;color:var(--ink);text-wrap:pretty;overflow-wrap:anywhere;}
  .tl-msg ol{display:grid;gap:10px;margin:0;padding-left:26px;list-style:decimal;}
  .tl-msg li{padding-left:4px;font-size:clamp(18px,1.7vw,20px);line-height:1.4;font-weight:800;color:var(--ink);text-wrap:pretty;}
  .tl-msg li::marker{color:var(--coral-text);}
  .tl-msg .btn{margin-top:6px;}
  .tl-msg .tl-line{font-size:clamp(20px,2vw,24px);line-height:1.35;font-weight:900;letter-spacing:-0.01em;}
  .tl-sec .btn-coral:disabled{background:#fff;color:var(--ink-3);border-color:var(--ink-3);box-shadow:none;cursor:not-allowed;transform:none;}
  .tl-msg .tl-wait,.tl-build .tl-wait{margin:-4px 0 0;font-size:14.5px;line-height:1.5;color:var(--ink-2);}
  .tl-who h3{margin:0;font-size:clamp(22px,2.2vw,26px);line-height:1.2;font-weight:900;letter-spacing:-0.01em;color:var(--ink);}
  .tl-who ul{list-style:none;margin:14px 0 0;padding:0;}
  .tl-who li{display:grid;gap:2px;padding:14px 0;border-top:2px solid var(--rule-2);}
  .tl-who li b{font-size:17.5px;line-height:1.35;font-weight:800;color:var(--ink);}
  .tl-who li span{font-size:16.5px;line-height:1.5;color:var(--ink-2);}
  .tl-field{display:grid;gap:8px;}
  .tl-row{display:flex;align-items:center;gap:10px;}
  .tl-row textarea{display:block;resize:none;flex:1;min-width:0;width:100%;font:inherit;font-size:16.5px;line-height:1.45;color:var(--ink);background:var(--paper);border:2px solid var(--ink);border-radius:10px;padding:11px 13px;}
  .tl-row textarea::placeholder{color:var(--ink-3);}
  .tl-row textarea:focus{outline:3px solid var(--vp);outline-offset:1px;}
  .tl-build .vp-main{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:18px;margin:0;padding:clamp(24px,3.4vw,44px);}
  .tl-build .vp-where{font-size:15px;}
  .tl-build .vp-main-text{font-size:clamp(25px,2.9vw,36px);line-height:1.22;letter-spacing:-0.02em;overflow-wrap:anywhere;}
  .tl-uses .vp-card{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:clamp(20px,2.4vw,26px);border-radius:18px;box-shadow:6px 6px 0 var(--ink);}
  .tl-uses .vp-text{overflow-wrap:anywhere;}
  .tl-uses .vp-note{font-size:14.5px;}
  .tl-uses .vp-copy{align-self:flex-start;margin-top:auto;padding:9px 18px;font-size:15px;transition:transform .12s ease,box-shadow .12s ease;}
  .tl-uses .vp-note + .vp-copy{translate:0 4px;}
  .tl-uses .vp-copy:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink);}
  .tl-uses .vp-copy:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink);}
  .tl-uses .vp-copy:disabled{color:var(--ink-3);border-color:var(--ink-3);box-shadow:none;cursor:not-allowed;transform:none;}
  .tl-mail{margin-top:44px;}
  @media(min-width:901px){
    .tl-mail form.cap{max-width:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px clamp(28px,3.4vw,44px);}
    .tl-mail form.cap > *{grid-column:2;}
    .tl-mail form.cap > .cap-promise{grid-column:1;grid-row:1 / span 2;text-wrap:balance;}
  }
  @media(max-width:900px){.tl-two{grid-template-columns:minmax(0,1fr);}}
  @media(max-width:560px){.tl-row{flex-direction:column;align-items:stretch;gap:4px;}}
  @media(prefers-reduced-motion:reduce){.tl-uses .vp-copy{transition:none;}.tl-uses .vp-copy:hover{transform:none;}}
`
