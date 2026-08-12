import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Services — Redwood Capital',
  description: 'Hands-on support for founders, from fundraising strategy to talent, growth, and operations.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
      <SectionHeading
        eyebrow="Services"
        title="How we support our founders"
        description="Capital is just the beginning. Our team brings deep operating experience to every partnership."
      />
      {services.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <p className="text-redwood-600">No services available yet.</p>
      )}
    </div>
  )
}