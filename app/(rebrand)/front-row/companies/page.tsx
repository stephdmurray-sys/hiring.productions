import type { Metadata } from 'next'
import { CompanyPage } from './company-page'
import { FRONT_ROW } from '@/lib/front-row-options'

/** /front-row/companies: where a company submits its tool (Stephanie, Dec 31, 2026: "where do companies submit their information for testing"). */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row/companies' },
  title: `Submit Your Hiring Tool to ${FRONT_ROW}`,
  description: `Know what talent leaders want before you spend thousands on development. Five of them demo your hiring tool and answer your 10 questions. Free to submit.`,
}

export default function Page() {
  return <CompanyPage />
}
