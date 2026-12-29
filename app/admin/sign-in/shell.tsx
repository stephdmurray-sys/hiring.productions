import type { ReactNode } from 'react'
import { ADMIN_CSS } from '../admin-css'

/** The dark card the two sign-in screens share. */
export function SignInShell({ children }: { children: ReactNode }) {
  return (
    <main
      style={{
        background: '#0F0F12',
        color: '#F2F0FF',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        fontFamily: "'Figtree', sans-serif",
        boxSizing: 'border-box',
      }}
    >
      <style>{ADMIN_CSS}</style>
      <div
        style={{
          width: '100%',
          maxWidth: 440,
          background: '#14141B',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 16,
          padding: 'clamp(24px, 6vw, 36px)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            fontWeight: 800,
            fontSize: 12,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#B9A4FF',
            marginBottom: 10,
          }}
        >
          hiring.productions dashboard
        </div>
        {children}
      </div>
    </main>
  )
}

export const titleStyle = {
  fontWeight: 900,
  fontSize: 'clamp(24px, 6vw, 30px)',
  letterSpacing: '-0.015em',
  lineHeight: 1.2,
  margin: '0 0 12px',
} as const

export const bodyStyle = { fontSize: 15, lineHeight: 1.55, color: '#C9C8DA', margin: '0 0 24px' } as const
