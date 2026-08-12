import Link from 'next/link'
import type { Company } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CompanyCard({ company }: { company: Company }) {
  const name = getMetafieldValue(company.metadata?.company_name) || company.title
  const oneLiner = getMetafieldValue(company.metadata?.one_liner)
  const industry = getMetafieldValue(company.metadata?.industry)
  const stage = getMetafieldValue(company.metadata?.stage)
  const yearInvested = getMetafieldValue(company.metadata?.year_invested)
  const logo = company.metadata?.logo
  const isActive = Boolean(company.metadata?.active_investment)

  return (
    <Link
      href={`/portfolio/${company.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-redwood-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        {logo ? (
          <img
            src={`${logo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
            alt={name}
            width={56}
            height={56}
            className="w-14 h-14 rounded-xl object-cover bg-sand-100"
          />
        ) : (
          <div className="w-14 h-14 rounded-xl bg-redwood-100 flex items-center justify-center text-2xl">
            🌱
          </div>
        )}
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isActive ? 'bg-redwood-100 text-redwood-700' : 'bg-sand-200 text-sand-700'
          }`}
        >
          {isActive ? 'Active' : 'Exited'}
        </span>
      </div>

      <h3 className="font-serif text-xl text-redwood-900 mb-2 group-hover:text-redwood-600 transition-colors">
        {name}
      </h3>
      {oneLiner && <p className="text-redwood-700/80 text-sm leading-relaxed mb-4">{oneLiner}</p>}

      <div className="mt-auto flex items-center gap-3 text-xs text-redwood-600 flex-wrap">
        {industry && <span className="px-2 py-1 bg-sand-100 rounded-full">{industry}</span>}
        {stage && <span className="px-2 py-1 bg-sand-100 rounded-full">{stage}</span>}
        {yearInvested && <span className="px-2 py-1 bg-sand-100 rounded-full">{yearInvested}</span>}
      </div>
    </Link>
  )
}