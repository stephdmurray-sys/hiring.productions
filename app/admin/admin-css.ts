/** Buttons on the dark dashboard: readable at rest, on hover and with keyboard focus. */
export const ADMIN_CSS = `
.adm-btn{padding:9px 16px;min-height:40px;border-radius:100px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.04);color:#E4E2F5;font:700 14px/1 'Figtree',sans-serif;cursor:pointer;transition:background .15s,border-color .15s}
.adm-btn:hover{background:rgba(255,255,255,0.10);border-color:rgba(255,255,255,0.32);color:#FFFFFF}
.adm-btn[aria-pressed="true"]{background:#6C47FF;border-color:#6C47FF;color:#FFFFFF}
.adm-btn[aria-pressed="true"]:hover{background:#5B38F0}
.adm-btn:disabled{opacity:.65;cursor:default}
.adm-btn:focus-visible,.adm-field:focus-visible,.adm-primary:focus-visible{outline:3px solid #FFD166;outline-offset:2px}
.adm-field{width:100%;box-sizing:border-box;padding:13px 14px;min-height:48px;background:#0F0F12;border:1px solid rgba(255,255,255,0.28);border-radius:10px;color:#F2F0FF;font:16px 'Figtree',sans-serif}
.adm-field::placeholder{color:#9897AE}
.adm-field:hover{border-color:rgba(255,255,255,0.45)}
.adm-primary{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 24px;border:none;border-radius:10px;background:#6C47FF;color:#FFFFFF;font:800 15px/1.2 'Figtree',sans-serif;cursor:pointer;transition:background .15s}
.adm-primary:hover{background:#5B38F0}
.adm-primary:disabled{background:#4B3A9E;color:#E4E2F5;cursor:default}
.adm-h2{font-weight:900;font-size:clamp(22px,3vw,28px);letter-spacing:-0.015em;line-height:1.2;color:#F2F0FF}
.adm-jump{display:flex;flex-wrap:wrap;gap:4px 24px;margin-bottom:24px}
.adm-jump a{display:inline-flex;align-items:center;min-height:44px;color:#C4B5FF;font-weight:700;font-size:15px;text-decoration:none;border-radius:6px}
.adm-jump a:hover{color:#FFFFFF;text-decoration:underline;text-underline-offset:4px}
.adm-box{background:#14141B;border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:clamp(20px,4vw,32px);scroll-margin-top:24px}
.adm-box p{margin:0;text-wrap:pretty}
.adm-head{display:flex;flex-wrap:wrap;gap:16px 24px;align-items:flex-start;justify-content:space-between;margin-bottom:20px}
.adm-head .adm-h2{margin:0 0 6px}
.adm-sub{color:#B9B8CC;font-size:15px;line-height:1.5}
.adm-actions{display:flex;flex-wrap:wrap;gap:8px}
.adm-list{list-style:none;margin:0;padding:0;border-top:1px solid rgba(255,255,255,0.10)}
.adm-list>li{border-bottom:1px solid rgba(255,255,255,0.10);padding:18px 0}
.adm-tool{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px 24px;align-items:center}
.adm-tool-name{font-weight:800;font-size:18px;line-height:1.3;color:#F2F0FF;overflow-wrap:anywhere}
.adm-link{color:#F2F0FF;text-decoration:underline;text-decoration-color:rgba(196,181,255,0.6);text-decoration-thickness:1px;text-underline-offset:4px;border-radius:4px}
.adm-link:hover{color:#C4B5FF;text-decoration-color:#C4B5FF}
.adm-box .adm-meta{display:flex;flex-wrap:wrap;gap:0 20px;color:#B9B8CC;font-size:14px;line-height:1.5;margin-top:4px}
.adm-box .adm-say{color:#E4E2F5;font-size:15px;line-height:1.5;margin-top:8px;max-width:68ch}
.adm-controls{display:flex;gap:8px;align-items:center}
.adm-controls .adm-btn{min-width:84px;min-height:44px;padding:9px 12px}
.adm-select{appearance:none;color-scheme:dark;min-height:44px;width:212px;padding:0 38px 0 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.28);background:#0F0F12 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23C9C8DA' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 14px center;color:#F2F0FF;font:700 14px 'Figtree',sans-serif;cursor:pointer}
.adm-select:hover{border-color:rgba(255,255,255,0.5)}
.adm-select option{background:#14141B;color:#F2F0FF}
.adm-select:disabled{opacity:.65;cursor:default}
.adm-more{margin-top:16px;padding:20px;border-radius:12px;background:#0F0F12;display:grid;gap:20px;overflow-wrap:anywhere}
.adm-more dl{margin:0;display:grid;gap:16px}
.adm-more dt,.adm-label{display:block;color:#B9B8CC;font-weight:700;font-size:14px;margin:0 0 6px}
.adm-more dd{margin:0;font-size:15px;line-height:1.6;color:#E4E2F5;max-width:72ch;white-space:pre-line;text-wrap:pretty}
.adm-more .adm-field{background-color:#14141B}
textarea.adm-field{line-height:1.5;resize:vertical;min-height:96px;display:block}
select.adm-field{appearance:none;color-scheme:dark;padding-right:38px;background:#14141B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23C9C8DA' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 14px center}
input[type="date"].adm-field{color-scheme:dark}
.adm-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.adm-form>.wide{grid-column:1/-1}
.adm-fold{margin-top:12px}
.adm-fold>summary{display:inline-flex;align-items:center;gap:10px;min-height:44px;cursor:pointer;color:#C4B5FF;font-weight:700;font-size:15px;list-style:none;border-radius:6px}
.adm-fold>summary::-webkit-details-marker{display:none}
.adm-fold>summary::before{content:"";width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;transform:rotate(-45deg);transition:transform .15s}
.adm-fold[open]>summary::before{transform:rotate(45deg)}
.adm-fold>summary:hover{color:#FFFFFF}
.adm-person{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) 116px;gap:4px 20px;align-items:baseline;font-size:15px;line-height:1.45}
.adm-list>li.adm-person{padding:13px 0}
.adm-person b{font-weight:700;color:#F2F0FF;overflow-wrap:anywhere}
.adm-person span{color:#B9B8CC;font-size:14px}
.adm-person span:last-child{text-align:right}
.adm-note{color:#B9B8CC;font-size:14px;line-height:1.55}
.adm-box .adm-note{margin-top:16px}
.adm-empty{padding:28px 0 8px;border-top:1px solid rgba(255,255,255,0.10);color:#E4E2F5;font-size:16px;line-height:1.5}
.adm-bad{color:#FFB3C0;font-size:15px;line-height:1.5}
.adm-status{min-height:0;color:#8FF0C2;font-size:14px;font-weight:700}
.adm-jump a:focus-visible,.adm-link:focus-visible,.adm-select:focus-visible,.adm-fold>summary:focus-visible{outline:3px solid #FFD166;outline-offset:2px}
@media (max-width:720px){
.adm-tool{grid-template-columns:minmax(0,1fr)}
.adm-controls{display:grid;grid-template-columns:minmax(0,1fr) auto}
.adm-controls .adm-select{padding-left:12px;padding-right:30px;background-position:right 11px center}
.adm-select{width:100%}
.adm-form{grid-template-columns:minmax(0,1fr)}
.adm-more{padding:16px}
.adm-person{grid-template-columns:minmax(0,1fr) auto}
.adm-person b{grid-column:1/-1}
}
@media (max-width:360px){
.adm-jump{gap:4px 16px}
.adm-jump a{font-size:14px}
.adm-controls{grid-template-columns:minmax(0,1fr)}
}
.adm-have{display:flex;flex-wrap:wrap;gap:4px 28px;padding:16px 0;border-top:1px solid rgba(255,255,255,0.10);color:#B9B8CC;font-size:15px;line-height:1.5}
.adm-have b{color:#F2F0FF;font-weight:800}
.adm-box .adm-why{color:#F2F0FF;font-size:17px;line-height:1.55;margin-top:14px;max-width:68ch;overflow-wrap:anywhere;white-space:pre-line}
.adm-box .adm-links{display:grid;gap:4px;justify-items:start;margin-top:12px;font-size:15px;line-height:1.5;overflow-wrap:anywhere}
.adm-box .adm-flag{color:#FFD9A0;font-size:15px;font-weight:700;line-height:1.45;margin-top:10px}
.adm-box .adm-meta .adm-wait{color:#FFD9A0;font-weight:700}
.adm-pairs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 32px;margin:0;overflow-wrap:anywhere}
.adm-pairs dt{color:#B9B8CC;font-weight:700;font-size:14px;margin:0 0 4px}
.adm-pairs dd{margin:0;font-size:15px;line-height:1.6;color:#E4E2F5;white-space:pre-line}
.adm-more .adm-pairs{grid-template-columns:repeat(2,minmax(0,1fr))}
.adm-btn.adm-yes{background:#6C47FF;border-color:#6C47FF;color:#FFFFFF}
.adm-btn.adm-yes:hover{background:#5B38F0;border-color:#5B38F0}
.adm-box .adm-letter-h{color:#F2F0FF;font-weight:800;font-size:18px;line-height:1.35}
.adm-box .adm-note.adm-need{color:#FFD9A0;font-weight:700}
.adm-letter{display:block;width:100%;border:0;border-radius:12px;background:#F5F5F8}
.adm-send{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;overflow-wrap:anywhere}
@media (max-width:720px){
.adm-controls.adm-two{grid-template-columns:repeat(auto-fit,minmax(110px,1fr))}
.adm-controls.adm-two:has(>:nth-child(3)){grid-template-columns:repeat(2,minmax(0,1fr))}
.adm-controls.adm-two:has(>:nth-child(3))>:first-child{grid-column:1/-1}
.adm-pairs,.adm-more .adm-pairs{grid-template-columns:minmax(0,1fr)}
.adm-more .adm-letter{width:calc(100% + 16px);margin:0 -8px}
.adm-send .adm-primary{width:100%}
}
@media (prefers-reduced-motion:reduce){.adm-fold>summary::before{transition:none}}
`
