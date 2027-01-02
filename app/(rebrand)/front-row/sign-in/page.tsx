import type { Metadata } from 'next'
import { FRONT_ROW } from '@/lib/front-row-options'
import { Shell } from '../shell'
import { SignIn } from './sign-in'

export const metadata: Metadata = {
  title: `Sign In to ${FRONT_ROW}`,
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <Shell>
      <SignIn />
    </Shell>
  )
}
