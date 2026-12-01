/** Resume guide layer on the stage system. */
import { pickFaceCss } from '@/app/(rebrand)/_components/pick-face-css'

export const guidePageCss = pickFaceCss + `
  /* Phones: the ranking table keeps rank, tool, free version, overall and users; the rest is one tap away on each review. */
  @media(max-width:640px){.rank-table th:nth-child(3),.rank-table td:nth-child(3),.rank-table th:nth-child(5),.rank-table td:nth-child(5),.rank-table th:nth-child(8),.rank-table td:nth-child(8),.rank-table th:nth-child(9),.rank-table td:nth-child(9),.rank-table th:nth-child(10),.rank-table td:nth-child(10){display:none;}}
  .vid-more{margin-top:28px;}
  .vid-more summary{display:inline-block;cursor:pointer;font-weight:800;font-size:16px;padding:12px 18px;border:2px solid var(--ink);border-radius:10px;box-shadow:3px 3px 0 var(--ink);background:#fff;list-style:none;}
  .vid-more summary::-webkit-details-marker{display:none;}
  .vid-more[open] summary{margin-bottom:8px;}
  .g-signup{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;border-top:1px solid var(--ink);padding-top:40px;}
  @media(max-width:960px){.g-signup{grid-template-columns:1fr;}}
  /* Picks: three columns divided by rules, no boxes */
  .picks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:40px;border-top:1px solid var(--ink);}
  .pick{display:flex;flex-direction:column;padding:26px 28px 6px 0;}
  .pick + .pick{padding-left:28px;border-left:1px solid var(--rule);}
  .pick-label{font-weight:800;font-size:15px;color:var(--indigo-text);margin-bottom:14px;}
  .pick-name{display:flex;align-items:center;gap:12px;font-weight:900;font-size:clamp(26px,2.6vw,32px);letter-spacing:-0.02em;line-height:1.1;margin-bottom:14px;}
  .pick-line{color:var(--ink-2);margin-bottom:16px;}
  .pick-face{margin:18px 0 22px 14px;}
  .pick-by{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--ink-3);line-height:1.35;margin-bottom:16px;}
  .pick-by img{width:36px;height:36px;border-radius:50%;object-fit:cover;flex-shrink:0;}
  .pick-by b{display:block;color:var(--ink);}
  .pick-facts{font-family:var(--mono);font-size:13px;color:var(--ink-3);margin:auto 0 12px;padding-top:6px;}

  /* Agreement table */
  .agree-grid th.col-list,.agree-grid td.cell{text-align:center;}
  .agree-grid th.col-list span{display:block;font-weight:400;color:var(--ink-3);margin-top:2px;}
  .agree-grid td.cell b{color:var(--ok);font-weight:900;}

  .owner{margin-top:8px;}
  .lists-details{margin-top:40px;background:var(--surface);border:1px solid var(--rule);border-radius:var(--r-lg);padding:0 22px;}
  .lists-details > summary{padding:18px 0;font-weight:800;font-size:17px;display:flex;justify-content:space-between;gap:16px;}
  .lists-details > summary::after{content:"+";font-weight:400;font-size:26px;line-height:1;color:var(--indigo);}
  .lists-details[open] > summary::after{content:"\\2212";}
  .lists-details .tscroll{margin-top:0;}
  .lists-details .footnote{margin-bottom:22px;}

  .boxnote{margin-top:28px;color:var(--ink-2);max-width:860px;font-size:18px;line-height:1.6;}
  .boxnote b{color:var(--coral-text);}

  .vid-check{display:block;font-size:12px;margin-top:4px;}

  /* Evidence files: rows that open */
  .efiles{margin-top:32px;background:var(--surface);border:1px solid var(--rule);border-radius:var(--r-lg);overflow:hidden;}
  .efile{border-bottom:1px solid var(--rule-soft);scroll-margin-top:72px;}
  .efile:last-child{border-bottom:0;}
  .efile > summary{display:grid;grid-template-columns:110px minmax(0,1fr) 64px 200px 24px;align-items:center;gap:16px;padding:16px 22px;}
  .efile > summary:hover{background:var(--surface-2);}
  .efile > summary:hover .ef-name{text-decoration:underline;text-underline-offset:4px;}
  .ef-rank{font-family:var(--mono);font-size:13px;color:var(--ink-3);}
  .ef-name{display:flex;align-items:center;gap:12px;font-weight:800;font-size:20px;color:var(--ink);}
  .ef-score{font-weight:900;font-size:18px;text-align:right;font-variant-numeric:tabular-nums;}
  .ef-toggle::after{content:"+";font-size:26px;line-height:1;color:var(--indigo);}
  .efile[open] .ef-toggle::after{content:"\\2212";}
  .efile[open] > summary{background:var(--surface-2);border-bottom:1px solid var(--rule-soft);}
  .ef-body{padding:24px 22px 30px;}
  .ef-call{font-size:clamp(18px,1.6vw,21px);line-height:1.5;color:var(--ink);max-width:820px;margin-bottom:22px;}
  .ef-grid{display:grid;grid-template-columns:minmax(0,0.75fr) minmax(0,2fr);gap:40px;align-items:start;}
  .sbars{display:grid;gap:12px;}
  .sbar{display:grid;grid-template-columns:110px minmax(0,1fr) 44px;align-items:center;gap:10px;font-size:14px;color:var(--ink-2);}
  .sbar-track{height:8px;background:#F0EEF7;border-radius:4px;overflow:hidden;}
  .sbar-track i{display:block;height:100%;background:var(--indigo);border-radius:4px;}
  .sbar b{text-align:right;font-variant-numeric:tabular-nums;color:var(--ink);font-weight:900;}
  .facts{display:grid;grid-template-columns:1fr 1fr;gap:22px 32px;}
  .facts > div{border-top:1px solid var(--rule);padding-top:12px;}
  .facts dt{font-weight:800;font-size:15px;color:var(--ink);margin-bottom:6px;}
  .facts dd{font-size:15px;color:var(--ink-2);}
  .facts ul{list-style:none;margin:6px 0;}
  .facts li{margin-bottom:4px;}
  .facts p{margin-bottom:4px;}
  .flag{color:var(--coral-text);font-weight:700;}
  .verdict{display:grid;gap:0;margin-top:26px;border-top:1px solid var(--rule);}
  .verdict > div{display:grid;grid-template-columns:130px minmax(0,1fr);gap:16px;padding:12px 0;border-bottom:1px solid var(--rule-soft);}
  .verdict dt{font-weight:800;color:var(--ink);font-size:15px;}
  .verdict dd{color:var(--ink-2);}
  .ef-visit{display:inline-block;margin-top:18px;}
  .refresh-log{list-style:none;margin-top:24px;font-size:14px;color:var(--ink-2);}
  .refresh-log li{margin-bottom:6px;}
  .refresh-log .mono{color:var(--ink-3);margin-right:8px;}

  @media(max-width:900px){
    .picks{grid-template-columns:1fr;}
    .pick,.pick + .pick{padding:24px 0;border-left:0;border-bottom:1px solid var(--rule);}
    .ef-grid,.facts{grid-template-columns:1fr;gap:20px;}
  }
  @media(max-width:760px){
    .efile > summary{grid-template-columns:minmax(0,1fr) auto 20px;grid-template-areas:"name score toggle" "rank stance stance";row-gap:4px;padding:14px 16px;}
    .ef-name{grid-area:name;font-size:18px;}
    .ef-score{grid-area:score;}
    .ef-toggle{grid-area:toggle;}
    .ef-rank{grid-area:rank;}
    .efile > summary .stance{grid-area:stance;justify-self:end;}
    .ef-body{padding:20px 16px 26px;}
    .verdict > div{grid-template-columns:1fr;gap:2px;}
  }


  /* ===== Design take, Dec 2026: the 80s layer comes to the guide ===== */

  /* Hero: the indigo block, every tool's logo, and the "What do you need?" card */
  .rh h1{font-size:clamp(40px,5.4vw,68px);line-height:1.04;}
  .rh-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,0.95fr);gap:56px;align-items:start;}
  .rh-logos{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px;}
  .rh-logos a{display:inline-flex;border-radius:12px;}
  .rh-logos .lg{border:2px solid var(--ink);box-shadow:3px 3px 0 var(--ink);border-radius:12px;transition:transform .12s ease,box-shadow .12s ease;}
  .rh-logos a:hover .lg,.rh-logos a:focus-visible .lg{transform:translate(-2px,-2px);box-shadow:5px 5px 0 var(--ink);}
  .rh .dateline{margin-top:26px;}
  .rh .swash-line path{stroke:var(--coral);}

  .need{background:#fff;color:var(--ink);border-radius:14px;padding:26px 26px 14px;border:3px solid var(--ink);box-shadow:8px 8px 0 var(--ink);}
  .need h2{font-size:clamp(24px,2.4vw,30px);font-weight:900;letter-spacing:-0.02em;line-height:1.15;margin:0 0 8px;color:var(--ink);}
  .need-rows{list-style:none;}
  .need-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;border-top:1px solid var(--rule);font-weight:800;font-size:16.5px;line-height:1.3;color:var(--ink);cursor:pointer;}
  .need-row .arr{color:var(--ink-3);transition:transform .15s ease,color .15s ease;}
  .need-row:hover{color:var(--indigo-text);}
  .need-row:hover .arr{transform:translateX(3px);color:var(--indigo-text);}
  .need-row[aria-pressed="true"]{color:var(--indigo-text);}
  .need-row[aria-pressed="true"] .arr{transform:rotate(90deg);color:var(--indigo-text);}
  .need-row:focus-visible{outline:2px solid var(--indigo);outline-offset:2px;border-radius:4px;}
  .need-answer:not(:empty){border-top:3px solid var(--ink);margin-top:2px;padding:20px 0 10px;}
  .need-out{animation:need-in .35s cubic-bezier(.2,.7,.2,1) both;}
  @keyframes need-in{from{opacity:0;transform:translateY(8px);}}
  .need-verdict{display:flex;align-items:center;gap:12px;font-weight:900;font-size:clamp(24px,2.3vw,28px);letter-spacing:-0.02em;line-height:1.15;color:var(--ink);}
  .need-why{margin-top:10px;font-size:16px;line-height:1.55;color:var(--ink-2);}
  .need-score{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px 12px;margin-top:16px;}
  .need-track{height:10px;background:#F0EEF7;border-radius:5px;overflow:hidden;}
  .need-track i{display:block;height:100%;background:var(--indigo);border-radius:5px;transform-origin:left;animation:bfill 1s cubic-bezier(.2,.7,.2,1) .1s both;}
  .need-score b{font-weight:900;font-size:19px;font-variant-numeric:tabular-nums;color:var(--ink);}
  .need-note{grid-column:1 / -1;font-size:13.5px;color:var(--ink-3);}
  .need-cost{margin-top:10px;font-size:15px;font-weight:700;color:var(--ink);}
  .need-go{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-top:18px;}
  .need .btn-indigo{background:var(--indigo);color:#fff;}
  .need .btn-indigo:hover{background:var(--indigo-deep);}
  .need .btn-coral{background:var(--coral);color:var(--coral-deep);}
  .need .btn-coral:hover{background:#FF3A59;}
  .need .tl{color:var(--indigo-text);}
  .need .money{color:var(--ink-3);margin-top:10px;}

  /* The scoreboard: two boards side by side, then Stephanie's note */
  .rb-boards{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;margin-top:40px;}
  .steph{display:grid;grid-template-columns:112px minmax(0,1fr) minmax(0,auto);gap:28px;align-items:start;margin-top:48px;padding-top:28px;border-top:3px solid var(--indigo);}
  .steph-face{display:flex;justify-content:center;}
  .steph-label{font-weight:800;font-size:15px;color:var(--indigo-text);margin-bottom:6px;}
  .steph-name{display:flex;align-items:center;gap:12px;font-weight:900;font-size:clamp(24px,2.4vw,30px);letter-spacing:-0.02em;line-height:1.1;margin-bottom:10px;}
  .steph-line{color:var(--ink-2);max-width:620px;margin-bottom:14px;}
  .steph .pick-by{margin-bottom:0;}
  .steph-go{display:flex;flex-direction:column;align-items:flex-start;}
  .steph-go .pick-facts{margin:0 0 14px;}

  /* How we score: the four parts as one bar, in the scoreboard's hover colors */
  .wt{margin-top:36px;}
  .wt-bar{display:flex;gap:4px;height:22px;}
  .wt-bar i{display:block;height:100%;border-radius:4px;}
  .wt .k-u,.wt-keys .k-u{background:var(--indigo);}
  .wt .k-m,.wt-keys .k-m{background:var(--lavender);}
  .wt .k-c,.wt-keys .k-c{background:var(--indigo-ink);}
  .wt .k-v,.wt-keys .k-v{background:#CFC3FF;}
  .wt-keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin-top:22px;}
  .wt-keys > div{border-top:1px solid var(--rule);padding-top:12px;}
  .wt-keys dt{display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;color:var(--ink);}
  .wt-keys dt i{width:12px;height:12px;border-radius:3px;flex-shrink:0;}
  .wt-keys dt b{margin-left:auto;font-weight:900;font-variant-numeric:tabular-nums;}
  .wt-keys dd{margin-top:6px;font-size:15px;line-height:1.55;color:var(--ink-2);}
  .rk-fold{margin-top:40px;}
  .rk-fold .h3:first-of-type{margin-top:8px;}
  .rk-fold .tscroll{margin-top:20px;}
  .rk-fold > .footnote{margin-bottom:22px;}

  /* Pop quiz: rows on a ruled board in the 80s outline, with a sticker */
  .quiz{position:relative;margin-top:44px;max-width:900px;background:#fff;border:3px solid var(--ink);border-radius:14px;box-shadow:8px 8px 0 var(--ink);}
  .quiz-sticker{position:absolute;top:-20px;right:26px;z-index:2;margin:0;padding:9px 14px 8px;font-weight:900;font-size:15px;line-height:1;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;background:var(--coral);color:var(--ink);border:3px solid var(--ink);border-radius:10px;box-shadow:4px 4px 0 var(--ink);transform:rotate(5deg);animation:qz-in .7s cubic-bezier(.2,1.7,.4,1) .1s both;}
  @keyframes qz-in{from{opacity:0;transform:rotate(14deg) scale(.6);}to{opacity:1;transform:rotate(5deg) scale(1);}}
  .quiz-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:20px 26px 16px;border-bottom:1px solid var(--rule);}
  .quiz-head b{font-size:18px;font-weight:900;}
  .quiz-head span{font-family:var(--mono);font-size:13px;color:var(--ink-3);white-space:nowrap;}
  .quiz-rows{list-style:none;}
  .quiz-row{display:grid;grid-template-columns:32px minmax(0,1fr);gap:14px;padding:20px 26px;border-bottom:1px solid var(--rule-soft);}
  .quiz-n{font-weight:900;font-size:20px;line-height:1.35;color:var(--ink-3);font-variant-numeric:tabular-nums;}
  .quiz-q{font-size:clamp(17px,1.5vw,19px);font-weight:700;line-height:1.4;color:var(--ink);margin-bottom:12px;}
  .quiz-btns{display:flex;flex-wrap:wrap;gap:10px;}
  .quiz-btn{font:inherit;font-weight:800;font-size:15px;line-height:1;padding:11px 20px;border:2px solid var(--ink);border-radius:8px;background:#fff;color:var(--ink);box-shadow:3px 3px 0 var(--ink);cursor:pointer;transition:transform .12s ease,box-shadow .12s ease;}
  .quiz-btn:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink);}
  .quiz-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink);}
  .quiz-btn:focus-visible{outline:2px solid var(--indigo);outline-offset:3px;}
  .quiz-btn:disabled{cursor:default;transform:none;box-shadow:none;color:var(--ink-3);border-color:var(--rule-2);}
  .is-right .quiz-btn.chosen{background:var(--ok);border-color:var(--ok);color:#fff;}
  .is-wrong .quiz-btn.chosen{background:var(--coral-text);border-color:var(--coral-text);color:#fff;}
  .quiz-a{margin-top:12px;font-size:16px;line-height:1.55;color:var(--ink-2);}
  .quiz-tf{font-weight:800;color:var(--ink);}
  .quiz-verdict{font-weight:900;}
  .is-right .quiz-verdict{color:var(--ok);}
  .is-wrong .quiz-verdict{color:var(--coral-text);}
  .quiz-live .quiz-row:not(.is-right):not(.is-wrong) .quiz-a{display:none;}
  .quiz-live .quiz-row.is-right .quiz-a,.quiz-live .quiz-row.is-wrong .quiz-a{animation:need-in .3s ease-out both;}
  .quiz-foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px 24px;padding:18px 26px;background:var(--surface-2);border-radius:0 0 11px 11px;}
  .quiz-foot p{font-size:15px;color:var(--ink-2);font-weight:600;}

  .nw{white-space:nowrap;}
  /* The wall of lists: one lit, the rest dimmed; point at one to see why */
  .wall{margin-top:36px;}
  .wall-tiles{list-style:none;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:12px;}
  .wall-tiles li:first-child{grid-column:span 2;}
  .wall-tiles li:first-child .wall-name{font-size:19px;}
  .wall-tiles li{display:flex;}
  .wall-tile{display:grid;justify-items:start;align-content:start;gap:8px;width:100%;padding:14px 14px 12px;font:inherit;text-align:left;color:var(--ink);background:#fff;border:2px solid var(--rule-2);border-radius:12px;cursor:pointer;transition:border-color .15s ease,box-shadow .15s ease;}
  .wall-tile .lg img{filter:grayscale(1);opacity:.55;transition:filter .2s ease,opacity .2s ease;}
  .wall-tile.lit .lg img,.wall-tile:hover .lg img,.wall-tile[aria-pressed="true"] .lg img{filter:none;opacity:1;}
  .wall-name{font-weight:800;font-size:15px;line-height:1.25;}
  .wall-status{font-size:13px;line-height:1.3;color:var(--ink-3);}
  .wall-tile.lit{border:2px solid var(--ink);box-shadow:4px 4px 0 var(--ok);}
  .wall-tile.lit .wall-status{color:var(--ok);font-weight:800;}
  .wall-tile:hover{border-color:var(--ink);}
  .wall-tile[aria-pressed="true"]{border-color:var(--ink);box-shadow:4px 4px 0 var(--ink);}
  .wall-tile.lit[aria-pressed="true"]{box-shadow:4px 4px 0 var(--ok);}
  .wall-tile:focus-visible{outline:2px solid var(--indigo);outline-offset:3px;}
  .wall-why{margin-top:20px;padding-top:14px;border-top:1px solid var(--ink);padding-right:calc(100% - 880px);min-height:5.2em;font-size:17px;line-height:1.55;color:var(--ink-2);}
  .wall-why b{color:var(--ink);}
  .wall-why.lit b{color:var(--ok);}

  @media(max-width:960px){
    .wall-tiles{grid-template-columns:repeat(3,minmax(0,1fr));}
    .wall-tiles li:first-child{grid-column:span 3;}
    .rh-grid{display:flex;flex-direction:column;align-items:stretch;gap:0;}
    .rh-grid .start-wrap{margin:28px 8px 0 0;}
    .steph{grid-template-columns:88px minmax(0,1fr);}
    .steph-go{grid-column:1 / -1;}
    .wt-keys{grid-template-columns:repeat(2,minmax(0,1fr));}
  }
  @media(max-width:560px){
    .need{padding:22px 18px 12px;}
    .quiz-row{padding:18px 18px;grid-template-columns:24px minmax(0,1fr);gap:10px;}
    .quiz-head,.quiz-foot{padding-left:18px;padding-right:18px;}
    .quiz-head{flex-direction:column;gap:4px;align-items:flex-start;}
    .wt-keys{grid-template-columns:1fr;gap:18px;}
    .wall-tiles{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}
    .wall-tiles li:first-child{grid-column:span 3;}
    .wall-tile{gap:6px;padding:10px 10px 9px;border-radius:10px;}
    .wall-tile .lg{width:28px!important;height:28px!important;font-size:12px!important;}
    .wall-name{font-size:13px;}
    .wall-tiles li:first-child .wall-name{font-size:16px;}
    .wall-status{font-size:12px;}
    .wall-tile[aria-pressed="true"],.wall-tile.lit{box-shadow:3px 3px 0 var(--ink);}
    .wall-tile.lit,.wall-tile.lit[aria-pressed="true"]{box-shadow:3px 3px 0 var(--ok);}
    .wall-why{font-size:16px;}
    .steph{grid-template-columns:1fr;gap:16px;}
    .steph-face{justify-content:flex-start;}
  }
  @media (prefers-reduced-motion: reduce){
    .need-out,.need-track i,.quiz-sticker,.quiz-live .quiz-a,.quiz-row .quiz-a{animation:none;}
    .rh-logos .lg,.need-row .arr,.quiz-btn,.wall-tile,.wall-tile .lg img{transition:none;}
  }
`
