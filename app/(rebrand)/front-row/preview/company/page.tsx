import { CompanyPage } from '../../companies/company-page'
import { previewOnly } from '../people'

export const metadata = { title: 'Company page preview', robots: { index: false, follow: false } }

export default function Page() {
  previewOnly()
  return <CompanyPage demo />
}
