import type { Metadata } from 'next'
import { CompanyPage } from './company-page'
import { FRONT_ROW, FRONT_ROW_PRICE } from '@/lib/front-row-options'

/** /front-row/companies: where a company submits its tool (Stephanie, Dec 31, 2026: "where do companies submit their information for testing"). */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row/companies' },
  title: `Submit Your Hiring Tool to ${FRONT_ROW}`,
  description: `You write 10 questions about your hiring tool. Five talent leaders use it and answer every one, in private. ${FRONT_ROW_PRICE} flat.`,
}

export default function Page() {
  return <CompanyPage />
}
