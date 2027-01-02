import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { FRONT_ROW, SIGN_IN_PATH } from '@/lib/front-row-options'
import { MEMBER_COOKIE, memberFrom, toView } from '@/lib/front-row-member'
import { Shell } from '../shell'
import { MyPage } from './my-page'

export const metadata: Metadata = {
  title: `Your Page on ${FRONT_ROW}`,
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'

/** One person's own page. Only their own details are ever sent to it (toView). */
export default async function Page() {
  const me = await memberFrom((await cookies()).get(MEMBER_COOKIE)?.value)
  if (!me) redirect(SIGN_IN_PATH)
  return (
    <Shell>
      <MyPage me={toView(me)} />
    </Shell>
  )
}
