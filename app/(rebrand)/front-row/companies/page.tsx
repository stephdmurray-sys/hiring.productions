import type { Metadata } from 'next'
import { CompanyPage } from './company-page'
import { FRONT_ROW, FRONT_ROW_PRICE } from '@/lib/front-row-options'

/** /front-row/companies: where a company submits its tool (Stephanie, Dec 31, 2026: "where do companies submit their information for testing"). */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row/companies' },
  title: `Submit Your Hiring Tool to ${FRONT_ROW}`,
  description: `Get feedback on your hiring tool from five experienced talent leaders. Each one spends about an hour demoing it and answers your 10 questions. ${FRONT_ROW_PRICE} for all five.`,
}

export default function Page() {
  return <CompanyPage />
}
