/**
 * Tells Bing (and the other IndexNow engines: Yandex, Naver, Seznam, Yep)
 * that pages changed, so they re-read them in minutes instead of weeks.
 * ChatGPT search and Microsoft Copilot lean on Bing, so this is how a
 * monthly refresh reaches them fast. Google does not use IndexNow; it reads
 * the sitemap.
 *
 * Run after a production deploy:  pnpm indexnow
 * Only some pages:                pnpm indexnow /applicant-tracking-system-cost /reviews/teal
 *
 * The key is public on purpose: it proves we own the site, nothing more.
 * Its file lives at public/<key>.txt and must stay there.
 */
const HOST = 'hiring.productions'
const KEY = 'ddd36dbbbc728092688bfe802556298e'
const BASE = `https://${HOST}`

async function sitemapUrls() {
  const res = await fetch(`${BASE}/sitemap.xml`)
  if (!res.ok) throw new Error(`Sitemap returned ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

const paths = process.argv.slice(2)
const urlList = paths.length ? paths.map((p) => `${BASE}${p.startsWith('/') ? p : `/${p}`}`) : await sitemapUrls()

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
})
// 200 and 202 both mean accepted. 403 means the key file isn't live yet.
console.log(`IndexNow: ${res.status} for ${urlList.length} pages`)
if (res.status >= 300) process.exit(1)
