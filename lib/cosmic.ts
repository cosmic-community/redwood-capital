import { createBucketClient } from '@cosmicjs/sdk'
import type { Company, Service, TeamMember, CaseStudy, Testimonial, KeyResultStat } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
  apiEnvironment: 'staging'
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getKeyResultStats(keyResults: unknown): KeyResultStat[] {
  if (!keyResults) return []

  if (Array.isArray(keyResults)) {
    return keyResults
      .filter(
        (item): item is { label: unknown; value: unknown } =>
          typeof item === 'object' && item !== null && 'label' in item && 'value' in item
      )
      .map((item) => ({ label: String(item.label), value: String(item.value) }))
  }

  if (typeof keyResults === 'object' && keyResults !== null) {
    const obj = keyResults as Record<string, unknown>
    if (Array.isArray(obj.stats)) {
      return getKeyResultStats(obj.stats)
    }
    return Object.entries(obj)
      .filter(([, v]) => v !== null && v !== undefined)
      .map(([key, value]) => ({ label: key, value: String(value) }))
  }

  return []
}

export async function getCompanies(): Promise<Company[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'companies' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Company[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch companies')
  }
}

export async function getCompanyBySlug(slug: string): Promise<Company | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'companies', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return (response.object as Company) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch company')
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Service[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch services')
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'services', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return (response.object as Service) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch service')
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'team-members' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as TeamMember[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch team members')
  }
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'case-studies' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as CaseStudy[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch case studies')
  }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'case-studies', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return (response.object as CaseStudy) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch case study')
  }
}

export async function getCaseStudiesByCompanyId(companyId: string): Promise<CaseStudy[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'case-studies', 'metadata.related_company': companyId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as CaseStudy[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch related case studies')
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'testimonials' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Testimonial[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch testimonials')
  }
}

export async function getTestimonialsByCompanyId(companyId: string): Promise<Testimonial[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'testimonials', 'metadata.related_company': companyId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Testimonial[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch related testimonials')
  }
}