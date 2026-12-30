/**
 * The "stage" design system for the review site (see DESIGN.md).
 *
 * Color with a job to do: indigo is the job seeker's side, coral the
 * hiring team's side, and every tool shows up as its real logo. Evidence
 * still reads like evidence (dated, sourced, tabular), but on white cards
 * on warm paper, with real color blocks where a visitor chooses a side.
 *
 * Still out (the AI-template tells from the de-AI pass): purple glow
 * gradients, glass blur, uppercase eyebrow labels, pill badges, hover
 * lifts, pulsing dots, tilted card stacks, stat-number rows.
 */
export const siteCss = `
  /* Stephanie's rule: no single word alone on the last line of any block. */
  h1,h2,h3,h4,.display{text-wrap:balance;}
  /* Stephanie's rule: no italics anywhere, including the browser's default for em, i and cite. */
  em,i,cite,dfn,var,address{font-style:normal;}
  /* Set on body so every block inherits it, including card text in spans and links; headings keep balance. */
  body{text-wrap-style:pretty;}
  /* Short labels and titles set in links, bold and buttons balance their lines, so a last word never sits alone. */
  b,strong,a,button,summary,.pill{text-wrap-style:balance;}
  p,li,dd,dt,summary,label,blockquote,figcaption,a.rec-sit,a.g-card,.g-card span,a.row-title,.rec-sit{text-wrap:pretty;}
  .money{display:block;font-size:12.5px;line-height:1.4;font-weight:600;color:var(--ink-3);margin-top:6px;letter-spacing:0;text-transform:none;}
  :root{
    /* White pages, cool grey bands and rules (Stephanie, Dec 5, 2026: no more beige anywhere). */
    --paper:#FFFFFF; --paper-2:#F5F5F8; --surface:#FFFFFF; --surface-2:#FCFBFF;
    --ink:#1A1A22; --ink-2:#4A4A5A; --ink-3:#62627A;
    --rule:#E4E4EC; --rule-2:#CFCFDA; --rule-soft:#F0F0F5;
    /* Form field edges: about 4.2 to 1 on white, so a box reads as a box (WCAG asks 3 to 1). */
    --rule-field:#7C7C8C;
    --indigo:#6C47FF; --indigo-text:#5432E0; --indigo-deep:#4B2BD6; --indigo-ink:#211457; --indigo-tint:#EEEAFF; --lavender:#A78BFA;
    --coral:#FF4F6A; --coral-text:#C42E48; --coral-deep:#2A0B14; --coral-tint:#FFE8EC;
    --ok:#157347; --ok-bright:#5EE6A8;
    --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
    --r:8px; --r-lg:14px;
    --shadow:0 1px 0 rgba(0,0,0,0.03),0 12px 32px rgba(30,20,80,0.08);
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  html{background:var(--paper);}
  body{background:var(--paper);color:var(--ink);font-family:inherit;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;}
  a{color:inherit;text-decoration:none;}
  img{max-width:100%;}
  :focus-visible{outline:2px solid var(--indigo);outline-offset:3px;}
  .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}

  .wrap{max-width:1200px;margin:0 auto;padding-left:32px;padding-right:32px;}
  .narrow{max-width:880px;}
  .mono{font-family:var(--mono);font-size:0.82em;letter-spacing:0;}
  .muted{color:var(--ink-3);font-size:14px;}
  .faint{color:var(--ink-3);}
  .nowrap{white-space:nowrap;}
  .logo-img{display:inline-block;vertical-align:-3px;border-radius:3px;flex-shrink:0;}
  .dot-seekers,.dot-hiring{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:9px;vertical-align:1px;}
  .dot-seekers{background:var(--indigo);}
  .dot-hiring{background:var(--coral);}
  /* Side pills: which side of the table a label belongs to, in the side's color. */
  .pill{display:inline-flex;align-items:center;gap:8px;padding:7px 14px 7px 12px;border-radius:999px;font-weight:800;font-size:14px;line-height:1.15;white-space:nowrap;}
  .pill::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;flex-shrink:0;}
  .pill-seekers{background:var(--indigo);color:#fff;}
  .pill-hiring{background:var(--coral);color:var(--coral-deep);}
  .rec-sits-k .pill{font-size:15.5px;padding:8px 16px 8px 13px;}
  .pill-sm{font-size:12.5px;padding:4px 10px 4px 9px;gap:6px;}
  .pill-sm::before{width:6px;height:6px;}

  /* Logos: the real mark on a white tile, a lettermark underneath */
  .lg{position:relative;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:#fff;border:1px solid rgba(20,16,40,0.10);border-radius:10px;overflow:hidden;vertical-align:middle;}
  .lg-round{border-radius:50%;}
  .lg-letter{font-weight:800;color:#3A3550;line-height:1;}
  .lg img{position:absolute;inset:15%;width:70%;height:70%;object-fit:contain;background:#fff;}
  .lg-stack{display:inline-flex;align-items:center;}
  .lg-stack .lg{border:2px solid #fff;margin-right:-6px;}
  .lg-stack .lg:last-child{margin-right:0;}

  /* Type */
  h1,h2,h3{font-family:inherit;color:var(--ink);text-wrap:balance;}
  .ph h1,.display{font-weight:900;font-size:clamp(44px,6.6vw,84px);line-height:1.02;letter-spacing:-0.03em;}
  h2{font-weight:900;font-size:clamp(40px,6vw,64px);line-height:1.04;letter-spacing:-0.025em;margin-bottom:16px;}
  .h3{font-weight:800;font-size:clamp(22px,2.4vw,28px);line-height:1.2;letter-spacing:-0.01em;margin:56px 0 10px;}
  .lead{font-size:clamp(18px,1.6vw,20px);line-height:1.6;color:var(--ink-2);max-width:700px;}
  .sublead{font-size:16px;color:var(--ink-2);max-width:700px;}
  .footnote{font-size:14px;color:var(--ink-3);line-height:1.6;margin-top:16px;max-width:860px;}
  .footnote a,.tl{color:var(--indigo-text);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;}
  .tl,.footnote a{transition:text-underline-offset .18s ease,text-decoration-thickness .18s ease;}
  .tl:hover,.footnote a:hover{text-decoration-thickness:2px;text-underline-offset:5px;}
  .arr{display:inline-block;transition:transform .2s ease;}
  a:hover > .arr,a:focus-visible > .arr{transform:translateX(4px);}

  /* Tooltips on logo tiles and list tiles: the name and the number, on hover or keyboard focus */
  [data-tip]{position:relative;}
  @media (hover:hover){
    [data-tip]::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 8px);transform:translate(-50%,4px);opacity:0;pointer-events:none;background:var(--ink);color:#fff;font-size:13px;font-weight:700;line-height:1.35;padding:6px 10px;border-radius:6px;white-space:nowrap;z-index:20;transition:opacity .15s ease,transform .15s ease;}
    [data-tip]:hover::after,[data-tip]:focus-visible::after{opacity:1;transform:translate(-50%,0);}
  }
  @media (prefers-reduced-motion: reduce){.arr,[data-tip]::after,.tl{transition:none;}}
  .tl-strong{font-weight:700;}
  .hl-seekers{color:var(--indigo);}
  .hl-hiring{color:var(--coral-text);}

  /* Page header */
  /* Every page header is a colored band: indigo by default, coral on hiring pages (SiteNav sets data-side). */
  .ph{position:relative;overflow:hidden;background:var(--indigo);color:#fff;padding:clamp(40px,6vw,80px) 0 clamp(44px,5.5vw,72px);border-bottom:3px solid var(--ink);}
  .site-nav[data-side="hiring"] ~ .ph{background:var(--coral);color:var(--coral-deep);}
  .ph::before{content:"";position:absolute;top:-8px;right:4%;width:128px;height:96px;background-image:radial-gradient(currentColor 2.6px,transparent 3px);background-size:16px 16px;opacity:.38;pointer-events:none;}
  .ph > .wrap{position:relative;z-index:1;}
  .ph h1,.ph .display,.ph .crumbs,.ph .crumbs a,.ph .dek,.ph .dateline,.ph .dateline a,.ph .disclosure,.ph .disclosure a,.ph .lead,.ph .dek .tl,.ph > .wrap > p .tl{color:inherit;}
  .ph .crumbs a,.ph .dek .tl,.ph .dateline a{text-decoration-color:currentColor;}
  .ph .card{color:var(--ink);}
  .ph .btn,.ph .btn-indigo,.ph .btn-coral{background:#fff;color:var(--ink);}
  .ph .btn:hover{background:#fff;}
  .ph .rv-seg,.ph .money,.ph .cmp-note{color:inherit;}
  .ph .dot-seekers{background:#fff;}
  /* A pill the same color as the hero disappears and leaves its text floating, so pills in a hero are white. */
  .ph .pill{background:#fff;color:var(--ink);border:2px solid var(--ink);}
  .ph .rv-visit{margin-top:24px;}
  .ph .rv-visit .tl{display:inline-block;background:#fff;color:var(--ink);text-decoration:none;font-weight:800;padding:14px 20px;border:2px solid var(--ink);border-radius:var(--r);box-shadow:4px 4px 0 var(--ink);}
  .ph .rv-visit .tl:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink);}
  .ph .rv-visit .money{margin-top:12px;}
  .ph :focus-visible{outline-color:currentColor;}
  @media(max-width:760px){.ph::before{right:-48px;top:-30px;}}
  @media(max-width:600px){.ph::before{display:none;}}
  .crumbs{font-size:14px;color:var(--ink-3);margin-bottom:22px;}
  .crumbs a{text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--rule-2);}
  .dek{font-size:clamp(19px,1.8vw,22px);line-height:1.55;color:var(--ink-2);max-width:760px;margin-top:22px;}
  .dateline{font-family:var(--mono);font-size:13px;color:var(--ink-3);margin-top:22px;line-height:1.7;}
  .dateline a{color:var(--ink-2);text-decoration:underline;text-underline-offset:3px;}
  .disclosure{font-size:14px;color:var(--ink-3);margin-top:8px;max-width:780px;}
  .disclosure a{text-decoration:underline;text-underline-offset:3px;}
  .demo-note{background:#FFF6D6;border-bottom:1px solid #F0DE9C;font-size:14px;color:#5A4500;padding:10px 0;}
  .demo-note b{color:#3D2F00;}

  /* Sections */
  .sec{padding-top:clamp(96px,11vw,150px);scroll-margin-top:64px;}
  @media(max-width:640px){.sec{padding-top:72px;}}
  .sec-tight{padding-top:clamp(56px,7vw,88px);}

  /* Sticky in-page index */
  .toc-bar{position:sticky;top:0;z-index:25;background:rgba(250,248,243,0.97);border-bottom:1px solid var(--rule);}
  .toc-bar .wrap{display:flex;gap:26px;overflow-x:auto;scrollbar-width:none;}
  .toc-bar .wrap::-webkit-scrollbar{display:none;}
  .toc-bar a{flex-shrink:0;font-weight:700;font-size:14.5px;color:var(--ink-2);padding:14px 0;border-bottom:2px solid transparent;}
  .toc-bar a:hover{color:var(--indigo-text);border-bottom-color:var(--indigo);}
  .toc-bar a[aria-current="true"]{color:var(--indigo-text);border-bottom-color:var(--indigo);}

  /* Buttons: one per moment */
  .btn{display:inline-block;font-weight:800;font-size:16px;line-height:1;padding:15px 22px;border-radius:var(--r);background:var(--ink);color:#fff;border:2px solid var(--ink);box-shadow:4px 4px 0 var(--ink);cursor:pointer;transition:transform .12s ease,box-shadow .12s ease;}
  /* Hover moves the button and its shadow and never changes its colors. A color change on hover is
     how the white "Help me choose" button went black with black text (Nov 29, 2026). A button with
     its own colors keeps them in every state unless its own hover rule changes both together. */
  .btn:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink);}
  .btn:active{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--ink);}
  .btn:disabled{cursor:progress;transform:none;box-shadow:4px 4px 0 var(--ink);}
  @media (prefers-reduced-motion: reduce){.btn,.btn:hover,.btn:active{transition:none;transform:none;}}
  .btn-indigo{background:var(--indigo);}
  .btn-indigo:hover{background:var(--indigo-deep);}
  .btn-coral{background:var(--coral);color:var(--coral-deep);}
  .btn-coral:hover{background:#FF3A59;}
  .btn-quiet{background:var(--surface);color:var(--ink);}
  .btn-quiet:hover{background:var(--surface);}

  /* Cards */
  .card{background:var(--surface);border:2px solid var(--ink);border-radius:var(--r-lg);}
  .card-lift{box-shadow:6px 6px 0 var(--ink);}

  /* Tables: white card, logos in the name column */
  .tscroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:28px;border:1px solid var(--rule);border-radius:var(--r-lg);background:var(--surface);}
  table{width:100%;border-collapse:collapse;font-size:15px;}
  .ledger{background:var(--surface);}
  .ledger th{text-align:left;font-weight:700;font-size:13px;color:var(--ink-2);padding:13px 14px 11px;background:var(--surface-2);border-bottom:1px solid var(--rule);vertical-align:bottom;white-space:nowrap;}
  .ledger td{padding:14px;border-bottom:1px solid var(--rule-soft);color:var(--ink-2);vertical-align:top;}
  .ledger tr:last-child td{border-bottom:0;}
  .ledger td.num,.ledger th.num{text-align:right;font-variant-numeric:tabular-nums;}
  .ledger td b{color:var(--ink);}
  .ledger .group td{padding-top:22px;color:var(--ink);font-weight:800;font-size:15px;background:var(--surface-2);border-bottom:1px solid var(--rule);}
  .tool-cell{white-space:nowrap;}
  .tool-cell a{font-weight:800;color:var(--ink);margin-left:10px;text-decoration:underline;text-decoration-color:var(--rule-2);text-underline-offset:3px;}
  .tool-cell a:hover{text-decoration-color:var(--indigo);}
  .tscore{font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums;}

  /* Stances: colored words */
  .stance{font-weight:800;font-size:14.5px;white-space:nowrap;}
  .stance-agrees{color:var(--ok);}
  .stance-breaks{color:var(--indigo-text);}
  .stance-thin{color:var(--ink-3);font-weight:600;}

  /* Rows */
  .rows{border-top:1px solid var(--rule);margin-top:28px;}
  .row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:24px;padding:24px 0;border-bottom:1px solid var(--rule);}
  .row b,.row-title{font-weight:800;font-size:21px;line-height:1.3;color:var(--ink);}
  .row p{color:var(--ink-2);}
  .row .tl{display:inline-block;margin-top:6px;}

  /* Forms */
  .field{display:grid;gap:6px;font-weight:700;font-size:15px;color:var(--ink);}
  input,select,textarea{font:inherit;font-size:16px;}
  .input,.signup input,.vf input:not([type=radio]),.vf select,.vf textarea{width:100%;min-height:52px;border:1.5px solid var(--rule-field);border-radius:var(--r);padding:10px 14px;background:var(--surface);color:var(--ink);font-weight:400;}
  .signup input:focus,.vf input:focus,.vf select:focus,.vf textarea:focus{border-color:var(--indigo);outline:none;box-shadow:0 0 0 3px var(--indigo-tint);}
  .signup{display:flex;flex-wrap:wrap;gap:10px;max-width:560px;}
  .signup input{flex:1 1 240px;}
  .signup button{min-height:52px;}
  .signup-error{flex-basis:100%;font-size:15px;color:var(--coral-text);font-weight:700;}
  .signup-done{font-size:17px;font-weight:700;color:var(--ok);}
  .signup-fine{flex-basis:100%;font-size:13.5px;color:var(--ink-3);line-height:1.5;}
  .signup-fine a{text-decoration:underline;text-underline-offset:3px;}
  .signup-after{display:grid;gap:12px;justify-items:start;max-width:560px;}
  .signup-li-line{font-size:16px;font-weight:600;color:var(--ink-2);line-height:1.5;max-width:440px;}
  .btn-li{background:var(--surface);color:var(--ink);margin-top:4px;}
  .btn-li:hover{background:var(--surface);}
  .btn-li:focus-visible{outline:3px solid var(--indigo);outline-offset:3px;}

  /* Details (FAQ, evidence files, list of lists) */
  details > summary{list-style:none;cursor:pointer;}
  details > summary::-webkit-details-marker{display:none;}
  .faq{border-top:1px solid var(--rule);margin-top:28px;}
  .faq-item{border-bottom:1px solid var(--rule);}
  .faq-item summary{display:flex;justify-content:space-between;gap:20px;padding:20px 0;font-weight:800;font-size:19px;color:var(--ink);}
  .faq-item summary::after{content:"+";font-weight:400;font-size:26px;line-height:1;color:var(--indigo);}
  .faq-item[open] summary::after{content:"\\2212";}
  .faq-item p{color:var(--ink-2);padding:0 0 22px;max-width:760px;}

  /* The ink band (findings ticker) */
  .ticker{background:var(--ink);color:#fff;overflow:hidden;white-space:nowrap;border-radius:var(--r);}
  .ticker-track{display:inline-flex;gap:56px;padding:15px 0;animation:tk 60s linear infinite;font-family:var(--mono);font-size:14px;}
  .ticker:hover .ticker-track{animation-play-state:paused;}
  .ticker-track b{color:#FF9DAE;font-weight:700;}
  .ticker-track i{font-style:normal;color:#C4B5FF;}
  @keyframes tk{to{transform:translateX(-50%);}}
  @media (prefers-reduced-motion: reduce){.ticker-track{animation:none;}.ticker{overflow-x:auto;}}

  @media(max-width:760px){
    .wrap{padding-left:18px;padding-right:18px;}
    .row{grid-template-columns:1fr;gap:6px;}
    body{font-size:16.5px;}
  }
`
