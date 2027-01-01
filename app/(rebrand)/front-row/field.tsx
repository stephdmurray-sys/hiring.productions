'use client'

import type { ReactNode } from 'react'

/** One question: its label, a hint, the box and what's wrong with it. */
export function Field({ id, label, hint, error, children }: { id: string; label: ReactNode; hint?: ReactNode; error?: ReactNode; children: ReactNode }) {
  return (
    <div className={`fr-f${error ? ' is-bad' : ''}`}>
      <label htmlFor={id}>
        {label}
        {hint && <span className="fr-hint">{hint}</span>}
      </label>
      {children}
      {error && (
        <p className="fr-err" id={`${id}-e`}>
          {error}
        </p>
      )}
    </div>
  )
}

/** What a box needs so a screen reader hears its error. */
export const errorProps = (id: string, bad: boolean) => (bad ? { 'aria-invalid': true as const, 'aria-describedby': `${id}-e` } : {})

/** Sends a form. Returns what went wrong, or an empty string when it's in. */
export async function sendForm(path: string, data: unknown): Promise<string> {
  const again = 'That didn’t go through. Check your connection and try again.'
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (res.ok) return ''
    const json = (await res.json().catch(() => null)) as { error?: string } | null
    return json?.error ?? again
  } catch {
    return again
  }
}
