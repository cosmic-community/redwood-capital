import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import CompanyFilter from '@/components/CompanyFilter'
import { getCompanies } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Portfolio — Redwood Capital',
  description:
    'Explore the companies Redwood Capital has invested in across climate, AI infrastructure, health, fintech, agriculture, and consumer.',
}

export default async function PortfolioPage() {
  const companies = await getCompanies()

  return (
    <div className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
      <SectionHeading
        eyebrow="Portfolio"
        title="Companies we've backed"
        description="From first check to follow-on, we invest in founders building durable businesses across six core sectors."
      />
      <CompanyFilter companies={companies} />
    </div>
  )
}