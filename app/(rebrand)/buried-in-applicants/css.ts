/** Styles for /buried-in-applicants. The sheets are white, outlined in ink like the site's other boards. */
export const css = `
  .ba .sl-num-big{background:var(--coral);color:var(--coral-deep);}
  .ba .sl-head .lead{max-width:1000px;}

  /* Hero: the title on the left, the six steps as links on the right */
  .ba-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(36px,5vw,72px);align-items:center;}
  .ba-hero h1.display{font-size:clamp(44px,5.6vw,72px);}
  .ba-toc-box{position:relative;}
  .ba-toc-box .m-dots{top:-42px;right:-34px;color:var(--ink);opacity:.5;}
  .ba-toc-box .m-zig{bottom:-46px;right:-22px;color:var(--indigo);}
  .ba-toc{position:relative;z-index:2;padding:8px 26px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:14px;box-shadow:8px 8px 0 var(--ink);}
  .ba-toc ol{list-style:none;}
  .ba-toc li + li{border-top:1px solid var(--rule);}
  .ba-toc a{display:grid;grid-template-columns:28px minmax(0,1fr);gap:12px;align-items:baseline;padding:14px 0;font-weight:800;font-size:17px;line-height:1.35;color:var(--ink);}
  .ba-toc-n{font-weight:900;color:var(--coral-text);font-variant-numeric:tabular-nums;}
  .ba-toc a:hover{color:var(--coral-text);}
  .ba-toc a:hover span:last-child{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;}
  .ba .ba-toc a:focus-visible{outline:3px solid var(--indigo);outline-offset:2px;border-radius:4px;}
  @media(max-width:900px){.ba-hero{grid-template-columns:minmax(0,1fr);}.ba-toc-box{margin-right:8px;}.ba-toc{padding:6px 20px;}.ba-toc-box .m-dots{right:-8px;}.ba-toc-box .m-zig{right:-8px;}}
  @media(max-width:359px){.ba .sl-h{font-size:34px;}}

  /* Places held for Stephanie. Preview only. */
  .ba-slot{margin-top:32px;padding:20px 24px;background:#FFF6D6;border:2px dashed #8A6D00;border-radius:14px;color:#3D2F00;}
  .ba-slot b{display:block;font-size:15px;font-weight:900;}
  .ba-slot p{margin-top:4px;font-size:18px;line-height:1.5;}
  .ba-video{display:grid;}
  .ba-video .ba-slot{display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0;padding:32px;aspect-ratio:21/9;text-align:center;}
  .ba-video .ba-slot b{font-size:clamp(24px,3vw,34px);letter-spacing:-0.02em;line-height:1.15;}
  .ba-video .ba-slot p{max-width:620px;margin-top:10px;text-wrap:balance;}
  @media(max-width:760px){.ba-video .ba-slot{aspect-ratio:auto;padding:48px 20px;}}

  /* The sheets */
  .ws{margin-top:32px;padding:clamp(22px,3.2vw,40px);background:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:6px 6px 0 var(--ink);}
  .ws-h{font-weight:900;font-size:clamp(24px,2.6vw,32px);line-height:1.15;letter-spacing:-0.02em;}
  .ws-note{margin-top:8px;font-size:17px;line-height:1.5;color:var(--ink-2);}
  .ws-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(28px,4vw,56px);}
  .ws-field{margin-top:22px;}
  .ws-field label,.ws-set legend,.ws-sub{display:block;padding:0;font-weight:800;font-size:17px;line-height:1.35;color:var(--ink);letter-spacing:0;}
  .ws-hint{margin-top:3px;font-size:15px;line-height:1.45;color:var(--ink-2);}
  .ws .input{display:block;margin-top:8px;font-size:17px;line-height:1.45;}
  .ws textarea.input{min-height:84px;resize:vertical;field-sizing:content;}
  .ws .input::placeholder{color:var(--ink-3);opacity:1;}
  .ws .input:focus-visible{border-color:var(--ink);outline:3px solid var(--indigo);outline-offset:1px;}
  /* The ring clears the button's hard shadow. */
  .ba .btn:focus-visible,.ba-clear:focus-visible{outline:3px solid var(--indigo);outline-offset:7px;}
  .ws-set{margin-top:22px;border:0;min-width:0;}
  .ws-num{display:grid;grid-template-columns:22px minmax(0,1fr);gap:10px;align-items:center;margin-top:12px;font-weight:900;color:var(--coral-text);}
  .ws-num .input{margin-top:0;font-weight:400;}
  .ws-cols > div:first-child:has(> .ws-field){display:flex;flex-direction:column;}
  .ws-cols > div:first-child > .ws-field:last-child:has(textarea){flex:1;display:flex;flex-direction:column;}
  .ws-cols > div:first-child > .ws-field:last-child textarea{flex:1;}
  .ws textarea.ws-one{min-height:52px;resize:none;}
  .ws-job select{max-width:340px;}
  .ws-job .ws-hint:empty{display:none;}
  .ws-job .ws-hint{margin-top:8px;}
  .ws-grid{display:none;}
  .ws-job select.input{appearance:auto;}
  .ws-rules{margin-top:22px;border-top:1px solid var(--rule);}
  .ws-rule{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);gap:12px 28px;padding:20px 0;border-bottom:1px solid var(--rule);align-items:start;}
  .ws-rule .ws-field{margin-top:0;}
  .ws-rule .ws-field label{font-size:15px;}
  .ws-rule-n{font-weight:900;font-size:19px;line-height:1.3;}
  .ws-sub{margin-top:26px;}
  .ws-list{list-style:none;counter-reset:c;margin-top:8px;border-top:1px solid var(--rule);}
  .ws-list li{counter-increment:c;display:grid;grid-template-columns:22px minmax(0,1fr);gap:10px;padding:11px 0;border-bottom:1px solid var(--rule);font-size:17px;line-height:1.4;overflow-wrap:anywhere;}
  .ws-list li::before{content:counter(c);font-weight:900;color:var(--coral-text);}
  .ws-scale{margin-top:8px;border-top:1px solid var(--rule);}
  .ws-scale div{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;padding:14px 0;border-bottom:1px solid var(--rule);}
  .ws-scale dt{font-weight:900;font-size:34px;line-height:1;color:var(--coral-text);font-variant-numeric:tabular-nums;}
  .ws-scale dd{font-size:18px;line-height:1.4;}
  .ws-tie{margin-top:18px;font-size:17px;line-height:1.5;color:var(--ink-2);}
  .ws-mail{margin-top:20px;padding-top:20px;border-top:1px solid var(--rule);display:grid;gap:14px;font-size:18px;line-height:1.55;overflow-wrap:anywhere;}
  .ws-copy{margin-top:28px;}
  .ws-hand{display:block;margin-top:18px;font-size:15px;font-weight:700;color:var(--coral-text);}
  .ws-hand .input{font-weight:400;}
  .ws-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;}
  .ws-pair .ws{display:flex;flex-direction:column;}
  .ws-pair .ws-copy{margin-top:auto;padding-top:28px;}
  @media(max-width:860px){
    .ws-cols,.ws-pair,.ws-rule{grid-template-columns:minmax(0,1fr);}
    .ws-pair{gap:0;}
    .ws{margin-right:6px;}
  }

  .ba-more{margin-top:28px;font-size:18px;line-height:1.55;color:var(--ink);}
  .ba-more + .ba-more{margin-top:14px;}
  .ba-src{margin-top:12px;font-size:13px;line-height:1.5;color:var(--ink-3);}
  .ba-src a{text-decoration:underline;text-underline-offset:3px;}
  .ba-src a:hover{color:var(--ink);}
  .ba-tool{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px 48px;align-items:center;margin-top:36px;padding:22px 0;border-top:1px solid var(--rule-2);border-bottom:1px solid var(--rule-2);}
  .ba-tool p{font-size:18px;line-height:1.55;color:var(--ink-2);}
  .ba-tool b{color:var(--ink);}
  @media(max-width:860px){.ba-tool{grid-template-columns:minmax(0,1fr);}}

  .ba-keep{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;margin-top:28px;}
  .ba-clear{padding:8px 0;background:none;border:0;font:inherit;font-weight:800;font-size:16px;color:var(--ink);text-decoration:underline;text-underline-offset:4px;cursor:pointer;}
  .ba-clear:hover{color:var(--coral-text);}
  .ba-cleared{font-size:16px;font-weight:700;color:var(--ok);}

  @media print{
    .site-nav,.site-footer,.demo-note,.sl-hero,#video,#keep,.ns,.rvn,.ba-slot,.ba-more,.ba-src,.ba-tool,.ws-copy,.sl-head .lead,.no-print{display:none !important;}
    html,body{background:#fff !important;}
    .ba .rv-hide{opacity:1 !important;transform:none !important;}
    .ba .sec{padding:0 0 24px !important;}
    .ba .sl-h{font-size:22px;}
    .ba .sl-head{gap:8px;align-items:baseline;}
    .ba .sl-num-big{width:auto;height:auto;border:0;box-shadow:none;transform:none;background:none;color:var(--ink);font-size:22px;}
    .ws-grid{display:table;margin-top:18px;table-layout:fixed;}
    .ws-grid th,.ws-grid td{height:26px;padding:2px 6px;border:1px solid var(--rule-2);font-size:13px;text-align:left;}
    .ws-grid th:first-child{width:36%;}
    .ws{margin:10px 0 0;padding:18px;border-width:1px;box-shadow:none;break-inside:avoid;}
    .ws-cols,.ws-pair{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 20px;}
    .ws-rule{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);padding:10px 0;}
    .ws .input::placeholder{color:transparent;}
  }
`
