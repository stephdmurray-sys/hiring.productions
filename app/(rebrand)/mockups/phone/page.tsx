/** Temporary: shows a page at phone widths while the Who to follow preview is checked. Removed before this goes live. */
export default async function Page({ searchParams }: { searchParams: Promise<{ p?: string; w?: string; h?: string }> }) {
  const { p = '/who-to-follow', w = '390,320', h = '900' } = await searchParams
  const path = p.startsWith('/') && !p.startsWith('//') ? p : '/'
  return (
    <div style={{ display: 'flex', gap: 24, padding: 16, background: '#bbb', alignItems: 'flex-start' }}>
      {w.split(',').map((x) => (
        <iframe key={x} title={x} src={path} width={(Number(x) || 390) + 15} height={Number(h) || 900} style={{ border: 0, background: '#fff', flex: '0 0 auto' }} />
      ))}
    </div>
  )
}
