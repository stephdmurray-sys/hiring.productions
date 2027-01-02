import { Shell } from '../../shell'
import { DemoSignIn } from '../demo'
import { previewOnly } from '../people'

export const metadata = { title: 'Sign-in preview', robots: { index: false, follow: false } }

export default function Page() {
  previewOnly()
  return (
    <Shell>
      <DemoSignIn />
    </Shell>
  )
}
