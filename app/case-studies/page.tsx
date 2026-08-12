import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import CaseStudyCard from '@/components/CaseStudyCard'
import { getCaseStudies } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Case Studies — Redwood Capital',
  description:
    'Real outcomes from our partnerships with founders across climate, AI infrastructure, health, fintech, agriculture, and consumer.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <div className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
      <SectionHeading
        eyebrow="Case Studies"
        title="Proof in the outcomes"
        description="A closer look at how we partner with founders to drive measurable results."
      />
      {caseStudies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
          ))}
        </div>
      ) : (
        <p className="text-redwood-600">No case studies published yet.</p>
      )}
    </div>
  )
}