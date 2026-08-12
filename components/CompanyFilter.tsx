'use client'

import { useMemo, useState } from 'react'
import type { Company } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import CompanyCard from '@/components/CompanyCard'

type StatusFilter = 'all' | 'active' | 'exited'

export default function CompanyFilter({ companies }: { companies: Company[] }) {
  const [status, setStatus] = useState<StatusFilter>('all')
  const [industry, setIndustry] = useState<string>('all')

  const industries = useMemo(() => {
    const unique = new Set<string>()
    companies.forEach((company) => {
      const value = getMetafieldValue(company.metadata?.industry)
      if (value) unique.add(value)
    })
    return Array.from(unique).sort()
  }, [companies])

  const filtered = useMemo(() => {
    return companies.filter((company) => {
      const isActive = Boolean(company.metadata?.active_investment)
      const companyIndustry = getMetafieldValue(company.metadata?.industry)

      const statusMatch =
        status === 'all' || (status === 'active' && isActive) || (status === 'exited' && !isActive)
      const industryMatch = industry === 'all' || companyIndustry === industry

      return statusMatch && industryMatch
    })
  }, [companies, status, industry])

  const statusOptions: StatusFilter[] = ['all', 'active', 'exited']

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-10">
        <div className="flex gap-2">
          {statusOptions.map((option) => (
            <button
              key={option}
              onClick={() => setStatus(option)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                status === option
                  ? 'bg-redwood-700 text-white'
                  : 'bg-white text-redwood-700 border border-redwood-200 hover:bg-redwood-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {industries.length > 0 && (
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-redwood-200 text-redwood-700 focus:outline-none focus:ring-2 focus:ring-redwood-400"
          >
            <option value="all">All Industries</option>
            {industries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-redwood-600">No companies match these filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      )}
    </div>
  )
}