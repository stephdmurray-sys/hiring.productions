/** Styles for team-line-builder.tsx, on top of value-prop-css.ts. Every two-column row shares one split. */
export const teamLineCss = `
  .tl-sec{padding-top:clamp(64px,7vw,96px);}
  .tl-first{padding-top:clamp(32px,3.5vw,44px);}
  .tl-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,3.4vw,44px);margin-top:32px;}
  .tl-build{align-items:stretch;}
  .tl-msg{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px clamp(28px,4vw,56px);align-items:center;margin-top:32px;padding:clamp(22px,3vw,32px);background:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:6px 6px 0 var(--ink);}
  .tl-msg > div{display:grid;gap:16px;}
  .tl-msg p{margin:0;font-size:17px;line-height:1.55;color:var(--ink);text-wrap:pretty;overflow-wrap:anywhere;}
  .tl-msg ol{display:grid;gap:10px;margin:0;padding-left:26px;list-style:decimal;}
  .tl-msg li{padding-left:4px;font-size:clamp(18px,1.7vw,20px);line-height:1.4;font-weight:800;color:var(--ink);text-wrap:pretty;}
  .tl-msg li::marker{color:var(--coral-text);}
  .tl-sec .btn-coral:disabled{background:#fff;color:var(--ink-3);border-color:var(--ink-3);box-shadow:none;cursor:not-allowed;transform:none;}
  .tl-build .tl-use{margin:-6px 0 0;font-size:16px;line-height:1.5;color:var(--ink-2);}
  .tl-hard{align-self:stretch;margin-top:8px;padding-top:20px;border-top:2px dashed var(--ink);}
  .tl-hard .vp-where{font-size:14.5px;}
  .tl-hard-text{margin:6px 0 0;font-size:17.5px;line-height:1.45;font-weight:700;color:var(--ink);text-wrap:pretty;overflow-wrap:anywhere;}
  .tl-build .vp-in{grid-template-rows:repeat(3,1fr) auto;}
  .tl-field{display:grid;grid-template-rows:auto 1fr;gap:8px;}
  .tl-row{display:flex;align-items:stretch;gap:10px;}
  .tl-row .vp-lead-k{align-self:center;}
  .tl-row textarea{display:block;resize:none;flex:1;min-width:0;width:100%;font:inherit;font-size:16.5px;line-height:1.45;color:var(--ink);background:var(--paper);border:2px solid var(--ink);border-radius:10px;padding:11px 13px;}
  .tl-row textarea::placeholder{color:var(--ink-3);}
  .tl-row textarea:focus{outline:3px solid var(--vp);outline-offset:1px;}
  .tl-build .vp-main{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:18px;margin:0;padding:clamp(24px,3.4vw,44px);}
  .tl-build .vp-where{font-size:15px;}
  .tl-build .vp-main-text{font-size:clamp(25px,2.9vw,36px);line-height:1.22;letter-spacing:-0.02em;overflow-wrap:anywhere;}
  .tl-mail{margin-top:44px;}
  @media(min-width:901px){
    .tl-mail form.cap{max-width:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px clamp(28px,3.4vw,44px);}
    .tl-mail form.cap > *{grid-column:2;}
    .tl-mail form.cap > .cap-promise{grid-column:1;grid-row:1 / span 2;text-wrap:balance;}
  }
  @media(max-width:900px){.tl-two{grid-template-columns:minmax(0,1fr);}}
  @media(max-width:700px){.tl-msg{grid-template-columns:minmax(0,1fr);}.tl-msg .btn{justify-self:start;}}
  @media(max-width:560px){.tl-row{flex-direction:column;gap:4px;}.tl-row .vp-lead-k{align-self:start;}}
`
