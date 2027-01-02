'use client'
/* TEMPORARY: the dashboard list with made-up comments. Removed before this branch is done. */
import { useEffect, useState } from 'react'
import { ADMIN_CSS } from '@/app/admin/admin-css'
import { VisitorComments } from '@/app/admin/comments'
export default function Page() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const real = window.fetch
    window.fetch = (async (u: RequestInfo | URL, i?: RequestInit) =>
      String(u).startsWith('/api/admin/comments')
        ? new Response(JSON.stringify({ comments: [
            { id: 'a', page: '/guides/best-resume-tools', text: 'I clicked the score and nothing happened. Is it a link?', at: '2027-01-02T10:00:00Z' },
            { id: 'b', page: '/', text: 'Where do I start if I’m hiring and looking for a job at the same time? I read the whole page and still wasn’t sure which door was mine.', at: '2026-12-30T10:00:00Z' },
          ] }))
        : real(u, i)) as typeof fetch
    setOk(true)
  }, [])
  return (
    <main style={{ background: '#0F0F12', minHeight: '100vh', padding: 20, fontFamily: 'Figtree, sans-serif' }}>
      <style>{ADMIN_CSS}</style>
      {ok && <VisitorComments />}
    </main>
  )
}
