/** The backstage pass itself, shared with the home page's Front Row section. */
export const passCss = `
  .fr-pass{position:relative;width:100%;max-width:372px;margin-inline:auto;aspect-ratio:372/540;background:#fff;color:#fff;border-radius:26px;overflow:hidden;display:flex;flex-direction:column;border:3px solid var(--ink);container-type:inline-size;}
  .fr-hole{position:absolute;z-index:3;top:4.4%;left:50%;width:18%;height:2.9%;transform:translateX(-50%);border-radius:99px;background:#0F0F12;}
  .fr-ptop{position:relative;z-index:2;text-align:center;font-weight:900;font-size:8.3cqw;letter-spacing:-.03em;line-height:1;padding:15.5% 6% 0;}
  .fr-stage{position:absolute;inset:0 0 25.5% 0;background:var(--indigo);}
  .fr-stage svg{position:absolute;left:0;top:0;width:100%;height:100%;}
  .fr-stage img{position:absolute;left:50%;bottom:0;width:81%;transform:translateX(-50%);display:block;}
  .fr-init{position:absolute;left:50%;top:65.6%;transform:translate(-50%,-50%);font-weight:900;font-size:25cqw;letter-spacing:-.05em;line-height:1;}
  .fr-strip{position:relative;z-index:2;margin-top:auto;height:25.5%;background:#fff;color:var(--ink);border-top:3px solid var(--ink);padding:0 7%;display:flex;flex-direction:column;justify-content:center;}
  .fr-strip b{font-weight:900;font-size:8cqw;letter-spacing:-.025em;line-height:1.08;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
  .fr-strip b.is-long{font-size:6.3cqw;}
  .fr-strip > span{display:flex;justify-content:space-between;gap:12px;font-size:max(13px,4.3cqw);font-weight:700;color:var(--ink-2);margin-top:5px;line-height:1.3;}
  .fr-strip > span > span:last-child{color:var(--indigo-text);text-align:right;white-space:nowrap;}
  .fr-pass:not(.is-wait) .fr-init{color:var(--ink);}
  .fr-pass.is-wait,.fr-pass.is-wait .fr-stage{background:#16161D;}
  .fr-pass.is-wait{border-color:#8A8A9E;}
  .fr-pass.is-wait .fr-hole{background:#fff;}
  .fr-pass.is-wait .fr-strip{background:#16161D;color:#fff;border-top-color:#8A8A9E;}
  .fr-pass.is-wait .fr-strip > span,.fr-pass.is-wait .fr-strip > span > span:last-child{color:#C9C8DA;}
`

/** Styles for The Front Row's three pages, on top of the site's own (site-css.ts). Dark opening, white page, one purple band. */
export const frontRowCss = `
  .fr{--night:#0F0F12;}
  .fr *{min-width:0;}
  .fr h1,.fr h2,.fr h3{font-weight:900;}
  .fr h2{margin:0;}
  .fr [hidden]{display:none !important;}
  .fr .fr-tl{color:var(--indigo-text);font-weight:700;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px;}
  .fr .fr-tl:hover{text-decoration-thickness:3px;}
  .fr :focus-visible{outline:3px solid var(--indigo);outline-offset:3px;}
  .fr-hero :focus-visible,.fr-now :focus-visible,.fr-thx :focus-visible{outline-color:#FFD166;}
  /* The focus jump to the form lands below the heading, never under the edge. */
  #apply,#submit{scroll-margin-top:0;}

  .fr-hero{background:var(--night);color:#fff;overflow:hidden;}
  .fr-hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,372px);gap:clamp(40px,5vw,64px);align-items:center;padding-top:clamp(40px,5vw,72px);padding-bottom:clamp(72px,8vw,112px);}
  .fr-hero h1,.fr-thx h1{color:#fff;font-size:clamp(42px,5.3vw,68px);line-height:1.01;letter-spacing:-.035em;}
  .fr-dek{font-size:clamp(18px,1.7vw,21px);line-height:1.55;color:#DAD9E8;margin-top:26px;max-width:600px;}
  .fr-dek b{color:#fff;font-weight:800;}
  .fr-act{display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px;margin-top:36px;}
  .fr-act span{font-size:16px;color:#C9C8DA;max-width:270px;line-height:1.45;}
  .fr .fr-btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:14px 26px;font-size:17px;line-height:1.2;text-align:center;background:var(--indigo);color:#fff;box-shadow:5px 5px 0 var(--ink);}
  .fr .fr-btn:hover{box-shadow:7px 7px 0 var(--ink);}
  .fr .fr-btn:active{box-shadow:2px 2px 0 var(--ink);}
  .fr .fr-btn.is-white{background:#fff;color:var(--ink);border-color:#fff;box-shadow:5px 5px 0 var(--indigo);}
  .fr .fr-btn.is-white:hover{box-shadow:7px 7px 0 var(--indigo);}
  .fr .fr-btn.is-white:active{box-shadow:2px 2px 0 var(--indigo);}
  .fr-door{margin-top:26px;font-size:16px;color:#C9C8DA;line-height:1.5;}
  .fr-door a{color:#fff;font-weight:700;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;}
  .fr-door a:hover{text-decoration-thickness:3px;}
  /* The movie screen at the top of /front-row (theater.tsx): the same words in ink on white. */
  .fr-hero .th h1{max-width:820px;margin:0 auto;color:var(--ink);font-size:clamp(35px,5vw,62px);text-wrap:balance;}
  .fr-hero .th .fr-dek{max-width:640px;margin:22px auto 0;color:var(--ink-2);text-wrap:balance;}
  .fr-hero .th .fr-dek b{color:var(--ink);}
  .fr-hero .th .fr-btn{margin-top:30px;}
  .fr-hero .th .fr-door{max-width:520px;margin:22px auto 0;color:var(--ink-2);text-wrap:balance;}
  .fr-hero .th .fr-door a{color:var(--indigo-text);}
  .fr-hero .th :focus-visible{outline-color:var(--indigo);}
  .fr-price{font-size:20px;font-weight:700;line-height:1.3;color:#fff;margin-bottom:22px;}
  .fr-price b{display:block;font-weight:900;font-size:clamp(76px,8vw,104px);line-height:.9;letter-spacing:-.05em;margin-bottom:12px;}
  .fr-gets{list-style:none;border-top:3px solid #fff;}
  .fr-gets li{padding:22px 0;border-bottom:1px solid #3A3A48;font-size:17px;line-height:1.5;color:#DAD9E8;}
  .fr-gets b{display:block;color:#fff;font-weight:900;font-size:23px;letter-spacing:-.015em;line-height:1.25;margin-bottom:4px;}

${passCss}  .fr-hero .fr-pass{border-color:#fff;box-shadow:14px 14px 0 var(--coral);}
  .fr-thx .fr-pass.is-wait .fr-hole{background:#3A3A48;}

  .fr-sec{padding-top:clamp(96px,10vw,140px);}
  .fr-hero + .fr-sec{padding-top:clamp(80px,9vw,120px);}
  .fr .lead{margin-top:18px;max-width:820px;}
  .fr-rows{margin-top:44px;border-top:3px solid var(--ink);}
  .fr-rows > div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:10px 48px;padding:28px 0;border-bottom:1px solid var(--rule);}
  .fr-rows h3{font-size:clamp(23px,2.3vw,28px);letter-spacing:-.015em;line-height:1.15;}
  .fr-rows p{font-size:18px;color:var(--ink-2);max-width:640px;}
  .fr-rows p b{color:var(--ink);font-weight:800;}
  .fr-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:clamp(32px,6vw,88px);align-items:start;}
  .fr-split .fr-rows{margin-top:10px;}
  .fr-split .fr-rows > div{grid-template-columns:minmax(0,1fr);gap:8px;padding:24px 0;}
  .fr-now{margin-top:clamp(96px,10vw,140px);background:var(--indigo);color:#fff;border-block:3px solid var(--ink);}
  .fr-now h2{color:#fff;}
  .fr-now .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:clamp(24px,6vw,88px);align-items:center;padding-top:clamp(56px,7vw,92px);padding-bottom:clamp(56px,7vw,92px);}
  .fr-now p{font-size:clamp(19px,1.8vw,22px);line-height:1.5;font-weight:500;}
  .fr-now p + p{margin-top:16px;}
  /* The hour: a wider block takes longer. */
  .fr-hour{list-style:none;display:grid;grid-template-columns:1.25fr 2.3fr 1.75fr 1.4fr;margin-top:44px;}
  .fr-hour li > span{display:flex;align-items:center;height:104px;padding:0 24px;border:3px solid var(--ink);border-left-width:0;font-size:clamp(23px,2.3vw,30px);font-weight:900;letter-spacing:-.02em;white-space:nowrap;background:#C4B5FF;color:var(--ink);}
  .fr-hour li:first-child > span{border-left-width:3px;border-radius:var(--r) 0 0 var(--r);background:#E6DFFF;}
  .fr-hour li:nth-child(3) > span{background:var(--indigo);color:#fff;}
  .fr-hour li:last-child > span{border-radius:0 var(--r) var(--r) 0;background:var(--coral);}
  .fr-hour li > div{padding:22px 24px 0 0;}
  .fr-hour h3{font-size:clamp(21px,1.9vw,24px);letter-spacing:-.015em;line-height:1.2;text-wrap:balance;}
  .fr-hour p{margin-top:8px;font-size:17px;line-height:1.5;color:var(--ink-2);text-wrap:pretty;}
  .fr-four{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px 32px;margin-top:44px;}
  .fr-four li{border-top:3px solid var(--ink);padding-top:20px;}
  .fr-four b{display:block;font-size:clamp(46px,4.6vw,60px);font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--indigo-text);}
  .fr-four h3{margin-top:18px;font-size:clamp(21px,1.9vw,24px);letter-spacing:-.015em;line-height:1.2;text-wrap:balance;}
  .fr-four p{margin-top:8px;font-size:17px;line-height:1.5;color:var(--ink-2);text-wrap:balance;}
  .fr-asks{list-style:none;border-top:3px solid var(--ink);margin-top:10px;}
  .fr-asks li{padding:20px 0;border-bottom:1px solid var(--rule);font-size:clamp(20px,2vw,25px);font-weight:900;letter-spacing:-.015em;line-height:1.25;color:var(--ink);}
  .fr-asks.is-ten{counter-reset:q;display:grid;grid-auto-flow:column;grid-template:repeat(5,auto)/repeat(2,minmax(0,1fr));column-gap:clamp(32px,5vw,72px);margin-top:36px;}
  .fr-asks.is-ten li{counter-increment:q;display:grid;grid-template-columns:44px minmax(0,1fr);align-items:baseline;font-size:clamp(18px,1.7vw,21px);}
  .fr-asks.is-ten li::before{content:counter(q);color:var(--indigo-text);}
  .fr-hero .wrap.fr-cost-wrap{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);}
  .fr-cost{margin:0;padding:clamp(24px,2.6vw,34px);background:#fff;color:var(--ink);border-radius:var(--r);box-shadow:10px 10px 0 var(--indigo);}
  .fr-cost h2{font-size:clamp(21px,2vw,26px);letter-spacing:-.02em;line-height:1.2;color:var(--ink);}
  .fr-cost h2 b{display:block;margin-bottom:4px;font-size:clamp(54px,5.4vw,70px);font-weight:900;letter-spacing:-.025em;line-height:1;}
  .fr-cost p + h2{margin-top:24px;padding-top:24px;border-top:1px solid var(--rule);}
  .fr-cost svg{display:block;width:100%;height:auto;margin-top:16px;}
  .fr-cost .is-build{fill:var(--indigo);}
  .fr-cost .is-ask{fill:var(--coral);}
  .fr-cost p{margin-top:10px;font-size:17px;font-weight:600;line-height:1.4;color:var(--ink-2);}
  .fr-cost p b{display:block;font-weight:900;color:var(--ink);}
  .fr-cost figcaption{margin-top:22px;padding-top:14px;border-top:1px solid var(--rule);font-size:14px;font-weight:600;line-height:1.5;color:var(--ink-3);}
  .fr-cost a{display:block;width:fit-content;margin-top:2px;color:var(--indigo-text);text-decoration:underline;text-underline-offset:3px;}
  .fr-cost a:hover{color:var(--ink);}
  .fr-hero .fr-cost :focus-visible{outline-color:var(--indigo);}
  .fr-sample{list-style:none;border-top:3px solid var(--ink);}
  .fr-sample li{padding:20px 0;border-bottom:1px solid var(--rule);}
  .fr-sample li p{font-size:clamp(19px,1.8vw,22px);font-weight:800;line-height:1.35;color:var(--ink);}
  .fr-sample li span{display:block;margin-top:6px;font-size:16px;font-weight:600;line-height:1.4;color:var(--ink-3);}
  .fr-qa{border-top:3px solid var(--ink);margin-top:10px;}
  .fr-qa details{border-bottom:1px solid var(--rule);}
  .fr-qa summary{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 0;font-weight:800;font-size:20px;line-height:1.3;border-radius:4px;}
  .fr-qa summary:hover{color:var(--indigo-text);}
  .fr-qa summary::after{content:"+";font-weight:400;font-size:30px;line-height:1;color:var(--indigo-text);}
  .fr-qa details[open] summary::after{content:"\\2212";}
  .fr-qa p{padding:0 40px 24px 0;color:var(--ink-2);font-size:18px;}
  .fr-who{font-size:clamp(18px,1.7vw,21px);line-height:1.55;color:var(--ink-2);margin-top:6px;}

  .fr-apply{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(40px,7vw,104px);align-items:start;margin-top:44px;}
  .fr-side{position:sticky;top:24px;}
  .fr-side .fr-pass{max-width:330px;}
  .fr-side p{max-width:330px;margin:34px auto 0;font-size:16px;color:var(--ink-2);text-align:center;}
  .fr-form{display:grid;gap:26px;}
  .fr-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:26px 20px;align-items:start;}
  .fr-f{border:0;}
  .fr-f > label,.fr-f legend{display:block;font-weight:800;font-size:17px;line-height:1.35;margin-bottom:8px;color:var(--ink);}
  .fr-opt{font-weight:500;color:var(--ink-3);font-size:15px;}
  .fr-hint{display:block;font-weight:500;color:var(--ink-3);font-size:15px;line-height:1.45;margin-top:2px;}
  .fr .fr-in{width:100%;min-height:54px;border:1.5px solid var(--rule-field);border-radius:var(--r);padding:12px 14px;background-color:#fff;color:var(--ink);font-size:17px;font-weight:400;line-height:1.4;}
  .fr .fr-in::placeholder{color:#6B6B7C;opacity:1;}
  .fr .fr-in:hover{border-color:var(--ink);}
  .fr .fr-in:focus{border-color:var(--indigo);outline:3px solid #C9BCFF;outline-offset:0;}
  .fr textarea.fr-in{min-height:148px;resize:vertical;display:block;}
  .fr textarea.fr-in.is-short{min-height:104px;}
  .fr select.fr-in{appearance:none;cursor:pointer;padding-right:44px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' fill='none' stroke='%231A1A22' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1.5 1.5l5.5 5.5 5.5-5.5'/%3E%3C/svg%3E") no-repeat right 16px center;}
  .fr-qs{list-style:none;counter-reset:q;display:grid;gap:12px;margin-top:16px;}
  .fr-qs li{counter-increment:q;position:relative;padding-left:44px;}
  .fr-qs li::before{content:counter(q);position:absolute;left:0;top:13px;width:30px;font-weight:900;font-size:21px;line-height:28px;color:var(--indigo-text);}
  .fr textarea.fr-in[rows="1"]{min-height:54px;resize:none;field-sizing:content;font-weight:600;}
  @supports not (field-sizing:content){.fr textarea.fr-in[rows="1"]{min-height:80px;}}
  .fr-qs button{min-height:44px;padding:0;border:0;background:none;color:var(--indigo-text);font-weight:700;font-size:15.5px;text-decoration:underline;text-underline-offset:4px;cursor:pointer;}
  .fr-qs button:hover{text-decoration-thickness:3px;}
  .fr-opts{border-top:1px solid var(--rule);}
  .fr-opts label{display:flex;align-items:center;gap:12px;min-height:50px;padding:8px 2px;border-bottom:1px solid var(--rule);font-weight:600;font-size:17px;line-height:1.35;cursor:pointer;}
  .fr-opts label:hover{color:var(--indigo-text);}
  .fr-opts input{width:21px;height:21px;accent-color:var(--indigo);flex:none;cursor:pointer;}
  .fr-which{margin-top:16px;}
  .fr-which label{display:block;font-weight:700;font-size:16px;margin-bottom:8px;}
  .fr-adder{display:flex;gap:10px;}
  .fr-adder .fr-in{flex:1;}
  .fr-add{flex:none;min-height:54px;padding:0 24px;border:2px solid var(--ink);border-radius:var(--r);background:#fff;color:var(--ink);font-weight:800;font-size:17px;cursor:pointer;}
  .fr-add:hover{background:var(--ink);color:#fff;}
  .fr-tags{list-style:none;display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;}
  .fr-tags li{display:flex;align-items:center;max-width:100%;border:1.5px solid var(--ink);border-radius:6px;font-weight:700;font-size:16.5px;line-height:1.3;padding-left:14px;}
  .fr-tags span{overflow-wrap:anywhere;padding:9px 0;}
  .fr-tags button{flex:none;width:44px;height:44px;border:0;background:none;color:var(--ink-2);display:grid;place-items:center;cursor:pointer;border-radius:5px;}
  .fr-tags button:hover{color:#fff;background:var(--ink);}
  .fr-err{color:var(--coral-text);font-weight:700;font-size:15.5px;line-height:1.45;margin-top:8px;}
  .fr .is-bad .fr-in{border-color:var(--coral-text);border-width:2px;}
  .fr-say{font-size:16px;line-height:1.5;color:var(--ink-2);margin-top:12px;font-weight:600;}
  .fr-fine{font-size:15px;color:var(--ink-3);line-height:1.5;max-width:560px;}

  .fr-know{margin-top:30px;border-top:1px solid var(--rule);}
  .fr-know p{padding:16px 0;border-bottom:1px solid var(--rule);color:var(--ink-2);font-size:16.5px;line-height:1.5;}
  .fr-know p b{color:var(--ink);font-weight:800;}
  /* The company form: the questions come first, and on a phone the small print comes after them. */
  .fr-ask{grid-template-rows:auto 1fr;row-gap:0;}
  .fr-ask > .fr-form,.fr-ask > .fr-done{grid-column:2;grid-row:1 / span 2;}
  .fr-done{scroll-margin-top:28px;border-top:3px solid var(--ink);padding-top:26px;}
  .fr .fr-done:focus-visible{outline:none;}
  .fr-done h3{font-size:clamp(28px,3vw,36px);line-height:1.1;letter-spacing:-.02em;overflow-wrap:anywhere;}
  .fr-done p{margin:16px 0 28px;font-size:18px;color:var(--ink-2);overflow-wrap:anywhere;}

  .fr-thx{background:var(--night);color:#fff;}
  .fr-thx + .site-footer,.fr-thx ~ .site-footer{margin-top:0;}
  .fr-thx .wrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.9fr);gap:clamp(44px,6vw,96px);align-items:center;padding-top:clamp(40px,5vw,72px);padding-bottom:clamp(72px,8vw,112px);}
  .fr-thx h1{overflow-wrap:anywhere;}
  .fr-thx ul{list-style:none;margin-top:28px;border-top:1px solid #3A3A48;max-width:620px;}
  .fr-thx li{padding:15px 0;border-bottom:1px solid #3A3A48;font-size:18px;line-height:1.5;color:#DAD9E8;overflow-wrap:anywhere;}
  .fr-thx li b{color:#fff;font-weight:800;}
  .fr-thx .fr-btn{margin-top:30px;}

  /* Sign-in and each person's own page: the same dark opening as the thank-you page. */
  .fr-thx .fr-dek{max-width:600px;}
  .fr-thx .fr-pass:not(.is-wait){border-color:#fff;box-shadow:14px 14px 0 var(--coral);}
  .fr-sign{display:grid;gap:18px;max-width:460px;margin-top:32px;}
  .fr-thx .fr-f > label{color:#fff;}
  .fr-thx .fr-err{color:#FFB3C0;}
  .fr-thx .is-bad .fr-in{border-color:#FFB3C0;}
  .fr-sign .fr-btn,.fr-acts .fr-btn{justify-self:start;}
  .fr-thx .fr-sign .fr-btn{margin-top:0;}
  .fr-small{margin-top:22px;font-size:16px;line-height:1.55;color:#C9C8DA;max-width:520px;}
  .fr-small a,.fr-thx li a{color:#fff;font-weight:700;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;}
  .fr-small a:hover,.fr-thx li a:hover{text-decoration-thickness:3px;}

  .fr-steps{list-style:none;margin:10px 0 0;border-top:3px solid var(--ink);}
  .fr-steps li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 24px;align-items:baseline;padding:20px 0;border-bottom:1px solid var(--rule);font-size:18px;color:var(--ink-2);}
  .fr-steps b{font-size:20px;font-weight:800;color:var(--ink);line-height:1.3;}
  .fr-steps span{font-weight:600;text-align:right;}
  .fr-steps .is-now b,.fr-steps .is-now span{color:var(--indigo-text);}
  .fr-steps .is-now span{font-weight:800;}

  .fr .fr-h1{font-size:clamp(40px,5vw,64px);line-height:1.02;letter-spacing:-.035em;}
  .fr-terms{max-width:820px;counter-reset:t;list-style:none;margin:36px 0 0;border-top:3px solid var(--ink);}
  .fr-terms > li{counter-increment:t;position:relative;padding:24px 0 24px 52px;border-bottom:1px solid var(--rule);}
  .fr-terms > li::before{content:counter(t);position:absolute;left:0;top:24px;font-weight:900;font-size:23px;line-height:1.25;color:var(--indigo-text);}
  .fr-terms h3{font-size:23px;line-height:1.25;letter-spacing:-.015em;}
  .fr-terms p{margin-top:8px;font-size:18px;line-height:1.6;color:var(--ink-2);}
  .fr .fr-open{color:var(--coral-text);font-weight:700;}
  .fr-agree{max-width:820px;margin-top:36px;scroll-margin-top:28px;}
  .fr-agree label{display:flex;gap:14px;align-items:flex-start;padding:14px 0;font-size:18px;font-weight:700;line-height:1.45;color:var(--ink);cursor:pointer;}
  @media(hover:hover){.fr-agree label:hover{color:var(--indigo-text);}}
  .fr-agree input{flex:none;width:24px;height:24px;margin:1px 0 0;accent-color:var(--indigo);cursor:pointer;}
  .fr-agree .is-bad input{outline:2px solid var(--coral-text);outline-offset:2px;}
  .fr-agree .fr-btn{margin-top:18px;}
  .fr-sum{list-style:none;margin:10px 0 0;border-top:3px solid var(--ink);}
  .fr-sum li{padding:18px 0;border-bottom:1px solid var(--rule);font-size:18px;line-height:1.5;color:var(--ink);font-weight:600;}
  .fr-sum + p{margin-top:24px;font-size:18px;color:var(--ink-2);}
  .fr-me-end{padding-bottom:clamp(88px,10vw,140px);}
  .fr-out{display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center;justify-content:space-between;margin-top:clamp(72px,8vw,110px);padding-top:24px;border-top:1px solid var(--rule);font-size:16px;line-height:1.5;color:var(--ink-2);}
  .fr-out button{min-height:48px;padding:0 22px;border:2px solid var(--ink);border-radius:var(--r);background:#fff;color:var(--ink);font-weight:800;font-size:16px;cursor:pointer;}
  .fr-out button:hover{background:var(--ink);color:#fff;}

  @media(max-width:900px){
    .fr-hero .wrap,.fr-thx .wrap,.fr-split,.fr-now .wrap,.fr-apply{grid-template-columns:minmax(0,1fr);}
    .fr-hero .fr-pass,.fr-thx .fr-pass{max-width:330px;margin-inline:0;}
    .fr-side{display:none;}
    .fr-ask{row-gap:36px;grid-template-rows:none;}
    .fr-ask > .fr-form,.fr-ask > .fr-done{grid-column:1;grid-row:auto;}
    .fr-ask .fr-know{margin-top:20px;}
    .fr-hero .wrap.fr-cost-wrap{grid-template-columns:minmax(0,1fr);}
    .fr-four{grid-template-columns:repeat(2,minmax(0,1fr));}
    .fr-hour{grid-template-columns:minmax(0,1fr);}
    .fr-hour li{display:grid;grid-template-columns:112px minmax(0,1fr);gap:0 20px;}
    .fr-hour li > span,.fr-hour li:first-child > span,.fr-hour li:last-child > span{height:auto;justify-content:center;padding:0 8px;border:3px solid var(--ink);border-top-width:0;border-radius:0;font-size:22px;}
    .fr-hour li:first-child > span{border-top-width:3px;border-radius:var(--r) var(--r) 0 0;}
    .fr-hour li:last-child > span{border-radius:0 0 var(--r) var(--r);}
    .fr-hour li > div{padding:20px 0;}
    .fr-hour li:nth-child(2) > div{padding:34px 0;}
  }
  @media(max-width:640px){
    .fr-hero .wrap{padding-top:28px;gap:56px;}
    .fr-dek{margin-top:20px;}
    .fr-act{margin-top:28px;}
    .fr .fr-btn{width:100%;}
    .fr-act span{max-width:none;}
    .fr-hero .fr-pass,.fr-thx .fr-pass{max-width:300px;margin-inline:auto;left:-6px;}
    .fr-rows > div{grid-template-columns:minmax(0,1fr);padding:24px 0;}
    .fr-two{grid-template-columns:minmax(0,1fr);}
    .fr-qa p{padding-right:0;}
    .fr-steps li{grid-template-columns:minmax(0,1fr);}
    .fr-steps span{text-align:left;}
    .fr-terms > li{padding-left:40px;}
    .fr-four{grid-template-columns:minmax(0,1fr);gap:32px;}
    .fr-four li{display:grid;grid-template-columns:56px minmax(0,1fr);}
    .fr-four b{grid-row:1 / span 2;}
    .fr-four h3{margin-top:4px;}
    .fr-asks.is-ten{display:block;}
    .fr-cost{padding:22px 20px;box-shadow:7px 7px 0 var(--indigo);}
  }
  @media(max-width:350px){.fr-hero .fr-cost-wrap h1{font-size:37px;}}
`
