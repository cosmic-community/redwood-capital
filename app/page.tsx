import Link from 'next/link'
import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import CompanyCard from '@/components/CompanyCard'
import ServiceCard from '@/components/ServiceCard'
import CaseStudyCard from '@/components/CaseStudyCard'
import TestimonialsSection from '@/components/TestimonialsSection'
import { getCompanies, getServices, getCaseStudies, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [companies, services, caseStudies, testimonials] = await Promise.all([
    getCompanies(),
    getServices(),
    getCaseStudies(),
    getTestimonials(),
  ])

  const activeCompanies = companies.filter((c) => Boolean(c.metadata?.active_investment))
  const displayCompanies = (activeCompanies.length > 0 ? activeCompanies : companies).slice(0, 6)
  const featuredCaseStudies = caseStudies.slice(0, 3)

  const sectors = ['Climate', 'AI Infrastructure', 'Health', 'Fintech', 'Agriculture', 'Consumer']

  return (
    <>
      <Hero />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Thesis"
            title="Investing where climate, technology, and human progress intersect."
            description="We back founders solving durable problems across six sectors we know deeply — and we stay in the trenches with them from seed to scale."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-sm font-medium text-redwood-700">
            {sectors.map((sector) => (
              <div
                key={sector}
                className="flex items-center justify-center text-center px-3 py-6 rounded-xl bg-sand-50 border border-redwood-100"
              >
                {sector}
              </div>
            ))}
          </div>
        </div>
      </section>

      {displayCompanies.length > 0 && (
        <section className="py-20 bg-sand-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
              <SectionHeading eyebrow="Portfolio" title="Companies we're proud to back" />
              <Link href="/portfolio" className="text-sm font-semibold text-redwood-600 hover:text-redwood-800">
                View all companies →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeading
              eyebrow="Services"
              title="More than a check"
              description="Our team works alongside founders with hands-on support across every stage of growth."
              align="center"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredCaseStudies.length > 0 && (
        <section className="py-20 bg-sand-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
              <SectionHeading eyebrow="Case Studies" title="Results, not just anecdotes" />
              <Link href="/case-studies" className="text-sm font-semibold text-redwood-600 hover:text-redwood-800">
                View all case studies →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {featuredCaseStudies.map((caseStudy) => (
                <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
              ))}
            </div>
          </div>
        </section>
      )}

      <TestimonialsSection testimonials={testimonials} />

      <section className="py-20 bg-redwood-900 text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl mb-6">
            Building something rooted in the future?
          </h2>
          <p className="text-sand-200 mb-10 leading-relaxed">
            We&apos;re always looking for founders with conviction and a plan. Tell us about your company.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 rounded-full bg-white text-redwood-900 font-semibold hover:bg-sand-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}