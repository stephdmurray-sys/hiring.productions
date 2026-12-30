/** Styles for the saved answers on Interview practice. Kept apart from the component, which runs in the browser: a page can only read styles from a plain file. */
export const savedAnswersCss = `
  .ans-note{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;margin-top:18px;}
  .ans-note p{margin:0;font-size:17px;line-height:1.5;color:var(--ink-2);text-wrap:pretty;}
  .ans-ask{display:inline-flex;flex-wrap:wrap;gap:10px;}
  .ans-btn{font:inherit;font-weight:800;font-size:15px;line-height:1.2;min-height:44px;padding:10px 16px;border:2px solid var(--ink);border-radius:8px;background:var(--surface);color:var(--ink);cursor:pointer;}
  .ans-btn:hover{background:var(--ink);color:#fff;}
  .ans-btn:focus-visible{outline:3px solid var(--indigo);outline-offset:3px;}
  .ans-yes{background:var(--coral);color:var(--coral-deep);}
`
