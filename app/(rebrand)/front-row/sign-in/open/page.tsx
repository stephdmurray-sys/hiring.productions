import type { Metadata } from 'next'
import { FRONT_ROW } from '@/lib/front-row-options'
import { Shell } from '../../shell'
import { Open } from './open'

export const metadata: Metadata = {
  title: `Open Your Page on ${FRONT_ROW}`,
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function Page() {
  return (
    <Shell>
      <Open />
    </Shell>
  )
}
