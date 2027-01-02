'use client'

import { FrontRow, type FrontRowApi } from '@/app/admin/front-row'
import type { MemberView } from '@/lib/front-row-member'
import { MyPage } from '../my-page/my-page'
import { SignIn } from '../sign-in/sign-in'
import type { Leader } from '@/lib/front-row-options'

/** The real screens with nothing behind them: every press waits a moment and says it worked. */
const pretend = () => new Promise<string>((done) => setTimeout(() => done(''), 400))

export const DemoSignIn = () => <SignIn send={pretend} />

export const DemoMyPage = ({ me }: { me: MemberView }) => (
  <MyPage
    me={me}
    agree={pretend}
    signOut={async () => window.location.assign('/front-row/preview')}
  />
)

let people: Leader[] = []
const api: FrontRowApi = {
  load: async () => ({ leaders: people, companies: [], callUrl: '' }),
  async change(body, method = 'PATCH') {
    await pretend()
    const invited = people.find((p) => p.id === body.id)?.callSentAt
    return method === 'POST' ? { ok: true, sentAt: new Date().toISOString() } : { ok: true, decision: body.decision === 'new' && invited ? 'call' : body.decision }
  },
}

export function DemoDashboard({ leaders }: { leaders: Leader[] }) {
  people = leaders
  return <FrontRow api={api} />
}
