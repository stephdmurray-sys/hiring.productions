import { ADMIN_CSS } from '@/app/admin/admin-css'
import { DemoDashboard } from '../demo'
import { LEADERS, previewOnly } from '../people'

export const metadata = { title: 'Dashboard preview', robots: { index: false, follow: false } }

export default function Page() {
  previewOnly()
  return (
    <main style={{ background: '#0F0F12', color: '#F2F0FF', minHeight: '100vh', padding: 'clamp(20px,4vw,48px)', fontFamily: "'Figtree',sans-serif" }}>
      <style>{ADMIN_CSS}</style>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p className="adm-sub" style={{ margin: '0 0 20px' }}>
          A preview with made-up people. Nothing here saves or sends.{' '}
          <a className="adm-link" href="/front-row/preview">
            Back to the steps
          </a>
        </p>
        <DemoDashboard leaders={LEADERS} />
      </div>
    </main>
  )
}
