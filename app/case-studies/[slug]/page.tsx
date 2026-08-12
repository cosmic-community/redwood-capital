// app/case-studies/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudyBySlug, getCaseStudies, getMetafieldValue, getKeyResultStats } from '@/lib/cosmic'
import StatRow from '@/components/StatRow'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const caseStudy = await getCaseStudyBySlug(slug)

  if (!caseStudy) {
    return { title: 'Case Study Not Found — Redwood Capital' }
  }

  const headline = getMetafieldValue(caseStudy.metadata?.headline) || caseStudy.title

  return {
    title: `${headline} — Redwood Capital Case Studies`,
    description: getMetafieldValue(caseStudy.metadata?.summary),
  }
}

export async function generateStaticParams() {
  const caseStudies = await getCaseStudies()
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }))
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const caseStudy = await getCaseStudyBySlug(slug)

  if (!caseStudy) {
    notFound()
  }

  const headline = getMetafieldValue(caseStudy.metadata?.headline) || caseStudy.title
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const story = getMetafieldValue(caseStudy.metadata?.story)
  const image = caseStudy.metadata?.featured_image
  const company = caseStudy.metadata?.related_company
  const service = caseStudy.metadata?.service_provided
  const stats = getKeyResultStats(caseStudy.metadata?.key_results)

  const companyName = company ? getMetafieldValue(company.metadata?.company_name) || company.title : ''
  const serviceName =
    typeof service === 'string'
      ? getMetafieldValue(service)
      : service
      ? getMetafieldValue(service.metadata?.name) || service.title
      : ''

  return (
    <div>
      <section className="bg-white border-b border-redwood-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <Link href="/case-studies" className="text-redwood-500 text-sm mb-6 inline-block hover:text-redwood-800">
            ← Back to Case Studies
          </Link>
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {companyName && (
              <span className="text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-redwood-100 text-redwood-700">
                {companyName}
              </span>
            )}
            {serviceName && (
              <span className="text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-sand-100 text-sand-700">
                {serviceName}
              </span>
            )}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-redwood-900 mb-4">{headline}</h1>
          {summary && <p className="text-lg text-redwood-700/80 leading-relaxed max-w-2xl">{summary}</p>}
        </div>
      </section>

      {image && (
        <div className="max-w-5xl mx-auto px-6 lg:px-8 -mt-10 mb-10">
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={headline}
            className="w-full rounded-2xl shadow-lg object-cover"
          />
        </div>
      )}

      <section className="max-w-3xl mx-auto px-6 lg:px-8">
        <StatRow stats={stats} />
      </section>

      <section className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
        {story ? (
          <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: story }} />
        ) : (
          <p className="text-redwood-600">Full story coming soon.</p>
        )}
      </section>

      {company && (
        <section className="max-w-3xl mx-auto px-6 lg:px-8 pb-20">
          <Link
            href={`/portfolio/${company.slug}`}
            className="inline-flex items-center gap-2 text-redwood-700 font-semibold hover:text-redwood-900"
          >
            View {companyName} on Portfolio →
          </Link>
        </section>
      )}
    </div>
  )
}