/** Styles for "Want Stephanie to pick for you?". Kept apart from the component, which runs in the browser: a page can only read styles from a plain file. */
export const askCss = `
  .cs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(36px,6vw,88px);align-items:start;padding-bottom:clamp(96px,11vw,150px);}
  .cs-side h2{margin:0;}
  .cs-side p{margin:20px 0 0;max-width:520px;font-size:clamp(18px,1.6vw,20px);line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .cs-side .cs-who{font-size:16.5px;}
  .cs-side a{color:var(--coral-text);font-weight:700;text-decoration:underline;text-underline-offset:3px;}
  .cs-side a:hover{text-decoration-thickness:2px;}
  .cs-form{background:var(--surface);border:3px solid var(--ink);border-radius:20px;box-shadow:8px 8px 0 var(--ink);padding:clamp(24px,3.4vw,40px);}
  .cs-form label{display:block;font-weight:800;font-size:16px;color:var(--ink);margin:20px 0 8px;}
  .cs-form label:first-of-type{margin-top:0;}
  .cs-form input,.cs-form select,.cs-form textarea{width:100%;min-height:52px;border:1.5px solid var(--rule-field);border-radius:var(--r);padding:12px 14px;background:var(--surface);color:var(--ink);font:inherit;font-size:16px;box-sizing:border-box;}
  .cs-form textarea{min-height:110px;resize:vertical;}
  .cs-form input:focus,.cs-form select:focus,.cs-form textarea:focus{border-color:var(--ink);outline:3px solid var(--coral);outline-offset:1px;}
  .cs-form ::placeholder{color:var(--ink-3);opacity:1;}
  .cs-form .btn{width:100%;margin-top:26px;font-size:17px;padding:18px 22px;}
  .cs-form .btn:disabled{opacity:.6;cursor:default;}
  .cs-fine{margin-top:16px;font-size:14px;line-height:1.55;color:var(--ink-3);}
  .cs-fine a{text-decoration:underline;text-underline-offset:3px;}
  .cs-error{margin-top:12px;font-size:15px;color:var(--coral-text);font-weight:700;}
  .cs-done{font-size:19px;line-height:1.6;color:var(--ink);}
  .cs-done b{display:block;font-size:clamp(26px,2.8vw,32px);font-weight:900;letter-spacing:-0.02em;margin-bottom:10px;}
  @media(max-width:880px){.cs{grid-template-columns:minmax(0,1fr);}}
  @media(max-width:480px){.cs-form{box-shadow:5px 5px 0 var(--ink);}}
`
