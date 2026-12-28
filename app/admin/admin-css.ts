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
`
