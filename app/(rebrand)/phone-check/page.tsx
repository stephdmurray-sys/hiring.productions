/* TEMPORARY: pages at phone widths, for checking a preview. Removed before this branch is done. */
export const metadata = { robots: { index: false } }
export default async function Page({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const p = (await searchParams).p ?? '/'
  return (
    <div style={{ display: 'flex', gap: 20, padding: 10, background: '#999' }}>
      <style>{`body > .ask-rec{display:none !important;}`}</style>
      {[320, 375, 414, 680, 720].map((w) => (
        <iframe key={w} title={`w${w}`} src={p} style={{ width: w, height: 740, border: 0, background: '#fff', flex: 'none' }} />
      ))}
    </div>
  )
}
