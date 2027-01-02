import { ADMIN_CSS } from '@/app/admin/admin-css'
import { previewOnly } from '../people'
import { Project } from './project-view'

export const metadata = { title: 'Questions and picks preview', robots: { index: false, follow: false } }

const css = `
.pj-q{display:grid;gap:10px}
.pj-q .adm-field{background:#0F0F12;font-weight:600;min-height:56px;resize:none;field-sizing:content}
.pj-q .adm-btn{min-height:44px;line-height:1.35;text-align:left;border-radius:10px}
@supports not (field-sizing:content){.pj-q .adm-field{min-height:80px}}
.pj-list{list-style:decimal;text-wrap:balance;margin:0;padding:0 0 0 30px;color:#E4E2F5;font-size:16px;line-height:1.5}
.pj-list li{padding:5px 0 5px 6px}
.pj-list li::marker{color:#C4B5FF;font-weight:800}
.pj-p{display:grid;grid-template-columns:28px minmax(0,1fr) minmax(0,1fr);gap:2px 16px;align-items:center;min-height:68px;padding:12px 14px;margin:0 -14px;border-radius:10px;cursor:pointer}
.pj-p:hover{background:rgba(255,255,255,0.05)}
.pj-p input{width:24px;height:24px;margin:0;accent-color:#8A6BFF;cursor:pointer}
.pj-p input:disabled{cursor:default;opacity:.45}
.pj-p input:focus-visible{outline:3px solid #FFD166;outline-offset:3px}
.pj-p b{display:block;color:#F2F0FF;font-weight:800;font-size:18px;line-height:1.3}
.pj-p span{color:#B9B8CC;font-size:15px;line-height:1.45}
.pj-list-p{list-style:none;margin:0;padding:0;border-top:1px solid rgba(255,255,255,0.10)}
.pj-list-p>li{border-bottom:1px solid rgba(255,255,255,0.10)}
.pj-count{display:inline-block;min-width:112px;color:#F2F0FF;font-weight:800;font-size:17px}
@media(max-width:720px){.pj-p{grid-template-columns:28px minmax(0,1fr)}.pj-p>span:last-child{grid-column:2}.pj-send{display:grid;gap:12px}.pj-send .adm-primary{width:100%}}
`

export default function Page() {
  previewOnly()
  return (
    <main style={{ background: '#0F0F12', color: '#F2F0FF', minHeight: '100vh', padding: 'clamp(20px,4vw,48px)', fontFamily: "'Figtree',sans-serif" }}>
      <style>{ADMIN_CSS + css}</style>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <p className="adm-sub" style={{ margin: '0 0 20px' }}>
          A preview with made-up people. Nothing here saves or sends.{' '}
          <a className="adm-link" href="/front-row/preview">
            Back to the steps
          </a>
        </p>
        <Project />
      </div>
    </main>
  )
}
