import { Shell } from '../../shell'
import { ThanksView } from '../../thanks/thanks'
import { MAYA, previewOnly } from '../people'

export const metadata = { title: 'Thank-you page preview', robots: { index: false, follow: false } }

export default function Page() {
  previewOnly()
  return (
    <Shell>
      <ThanksView name={MAYA.name} level={MAYA.level} email={MAYA.email} signIn="/front-row/preview/sign-in" />
    </Shell>
  )
}
