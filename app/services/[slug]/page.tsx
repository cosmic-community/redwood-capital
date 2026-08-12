// app/services/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getServiceBySlug, getServices, getMetafieldValue } from '@/lib/cosmic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    return { title: 'Service Not Found — Redwood Capital' }
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title

  return {
    title: `${name} — Redwood Capital Services`,
    description: getMetafieldValue(service.metadata?.short_description),
  }
}

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({ slug: service.slug }))
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const description = getMetafieldValue(service.metadata?.short_description)
  const details = getMetafieldValue(service.metadata?.details)
  const emoji = getMetafieldValue(service.metadata?.icon_emoji) || '🌲'
  const accentColorRaw = getMetafieldValue(service.metadata?.accent_color)
  const accentColor = accentColorRaw.startsWith('#') ? accentColorRaw : '#2a4d33'
  const tintColor = `${accentColor}1A`
  const image = service.metadata?.service_image

  return (
    <div>
      <section className="bg-white border-b border-redwood-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <Link href="/services" className="text-redwood-500 text-sm mb-6 inline-block hover:text-redwood-800">
            ← Back to Services
          </Link>
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6"
            style={{ backgroundColor: tintColor }}
          >
            <span aria-hidden="true">{emoji}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-redwood-900 mb-4">{name}</h1>
          {description && (
            <p className="text-lg text-redwood-700/80 leading-relaxed max-w-2xl">{description}</p>
          )}
        </div>
      </section>

      {image && (
        <div className="max-w-5xl mx-auto px-6 lg:px-8 -mt-10 mb-10">
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full rounded-2xl shadow-lg object-cover"
          />
        </div>
      )}

      <section className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
        {details ? (
          <div
            className="prose prose-lg max-w-none"
            style={{ borderLeft: `4px solid ${accentColor}`, paddingLeft: '1.5rem' }}
            dangerouslySetInnerHTML={{ __html: details }}
          />
        ) : (
          <p className="text-redwood-600">More details coming soon.</p>
        )}
      </section>
    </div>
  )
}