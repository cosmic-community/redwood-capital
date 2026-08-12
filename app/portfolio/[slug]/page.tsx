// app/portfolio/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getCompanyBySlug,
  getCompanies,
  getCaseStudiesByCompanyId,
  getTestimonialsByCompanyId,
  getMetafieldValue,
} from '@/lib/cosmic'
import CaseStudyCard from '@/components/CaseStudyCard'
import TestimonialsSection from '@/components/TestimonialsSection'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const company = await getCompanyBySlug(slug)

  if (!company) {
    return { title: 'Company Not Found — Redwood Capital' }
  }

  const name = getMetafieldValue(company.metadata?.company_name) || company.title

  return {
    title: `${name} — Redwood Capital Portfolio`,
    description:
      getMetafieldValue(company.metadata?.one_liner) || `${name} is a portfolio company of Redwood Capital.`,
  }
}

export async function generateStaticParams() {
  const companies = await getCompanies()
  return companies.map((company) => ({ slug: company.slug }))
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const company = await getCompanyBySlug(slug)

  if (!company) {
    notFound()
  }

  const [caseStudies, testimonials] = await Promise.all([
    getCaseStudiesByCompanyId(company.id),
    getTestimonialsByCompanyId(company.id),
  ])

  const name = getMetafieldValue(company.metadata?.company_name) || company.title
  const oneLiner = getMetafieldValue(company.metadata?.one_liner)
  const websiteRaw = getMetafieldValue(company.metadata?.website)
  const website = websiteRaw ? (websiteRaw.startsWith('http') ? websiteRaw : `https://${websiteRaw}`) : ''
  const industry = getMetafieldValue(company.metadata?.industry)
  const stage = getMetafieldValue(company.metadata?.stage)
  const yearInvested = getMetafieldValue(company.metadata?.year_invested)
  const isActive = Boolean(company.metadata?.active_investment)
  const heroImage = company.metadata?.hero_image
  const logo = company.metadata?.logo

  return (
    <div>
      <section className="relative bg-redwood-900 text-white overflow-hidden">
        {heroImage && (
          <img
            src={`${heroImage.imgix_url}?w=2000&h=900&fit=crop&auto=format,compress`}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-24">
          <Link href="/portfolio" className="text-sand-200 text-sm mb-6 inline-block hover:text-white">
            ← Back to Portfolio
          </Link>
          <div className="flex items-center gap-4 mb-6">
            {logo ? (
              <img
                src={`${logo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                alt={name}
                width={64}
                height={64}
                className="w-16 h-16 rounded-2xl object-cover bg-white"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-3xl">
                🌱
              </div>
            )}
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                isActive ? 'bg-white text-redwood-800' : 'bg-sand-700 text-white'
              }`}
            >
              {isActive ? 'Active Investment' : 'Exited'}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl mb-4">{name}</h1>
          {oneLiner && <p className="text-lg text-sand-100 max-w-2xl leading-relaxed">{oneLiner}</p>}
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-16">
          {industry && (
            <div className="text-center p-4 rounded-xl bg-sand-50 border border-redwood-100">
              <p className="text-xs uppercase tracking-wide text-redwood-500 mb-1">Industry</p>
              <p className="font-semibold text-redwood-900">{industry}</p>
            </div>
          )}
          {stage && (
            <div className="text-center p-4 rounded-xl bg-sand-50 border border-redwood-100">
              <p className="text-xs uppercase tracking-wide text-redwood-500 mb-1">Stage</p>
              <p className="font-semibold text-redwood-900">{stage}</p>
            </div>
          )}
          {yearInvested && (
            <div className="text-center p-4 rounded-xl bg-sand-50 border border-redwood-100">
              <p className="text-xs uppercase tracking-wide text-redwood-500 mb-1">Year Invested</p>
              <p className="font-semibold text-redwood-900">{yearInvested}</p>
            </div>
          )}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center p-4 rounded-xl bg-redwood-700 text-white hover:bg-redwood-800 transition-colors flex flex-col items-center justify-center"
            >
              <p className="text-xs uppercase tracking-wide text-sand-100 mb-1">Website</p>
              <p className="font-semibold">Visit Site →</p>
            </a>
          )}
        </div>

        {caseStudies.length > 0 && (
          <div className="mb-16">
            <h2 className="font-serif text-2xl text-redwood-900 mb-6">Case Studies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {caseStudies.map((caseStudy) => (
                <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
              ))}
            </div>
          </div>
        )}
      </section>

      {testimonials.length > 0 && (
        <TestimonialsSection
          testimonials={testimonials}
          title={`What ${name} says`}
          description="Hear directly from the founders we partner with."
        />
      )}
    </div>
  )
}