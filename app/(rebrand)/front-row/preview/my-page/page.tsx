import type { Stage } from '@/lib/front-row-member'
import { Shell } from '../../shell'
import { DemoMyPage } from '../demo'
import { VIEWS, previewOnly } from '../people'

export const metadata = { title: 'Member page preview', robots: { index: false, follow: false } }

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  previewOnly()
  const { step } = await searchParams
  return (
    <Shell>
      <DemoMyPage me={VIEWS[step as Stage] ?? VIEWS.review} />
    </Shell>
  )
}
