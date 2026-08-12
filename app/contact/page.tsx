import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'

export const metadata: Metadata = {
  title: 'Contact — Redwood Capital',
  description: 'Get in touch with Redwood Capital to discuss your company or partnership.',
}

export default function ContactPage() {
  return (
    <div className="py-20 max-w-5xl mx-auto px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk about what you're building"
        description="Whether you're raising a round or just want to connect, we'd love to hear from you."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
        <div className="p-6 rounded-2xl bg-sand-50 border border-redwood-100">
          <p className="text-2xl mb-3" aria-hidden="true">📍</p>
          <h3 className="font-semibold text-redwood-900 mb-1">Office</h3>
          <p className="text-sm text-redwood-700/80">San Francisco, California</p>
        </div>
        <div className="p-6 rounded-2xl bg-sand-50 border border-redwood-100">
          <p className="text-2xl mb-3" aria-hidden="true">✉️</p>
          <h3 className="font-semibold text-redwood-900 mb-1">Email</h3>
          <a href="mailto:hello@redwoodcapital.vc" className="text-sm text-redwood-600 hover:text-redwood-900">
            hello@redwoodcapital.vc
          </a>
        </div>
        <div className="p-6 rounded-2xl bg-sand-50 border border-redwood-100">
          <p className="text-2xl mb-3" aria-hidden="true">🌲</p>
          <h3 className="font-semibold text-redwood-900 mb-1">Founders</h3>
          <p className="text-sm text-redwood-700/80">Pitch us via email — we read every note.</p>
        </div>
      </div>

      <div className="rounded-2xl bg-redwood-900 text-white p-10 sm:p-14 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl mb-4">Ready to build with us?</h2>
        <p className="text-sand-200 mb-8 max-w-xl mx-auto leading-relaxed">
          Send us a short note about your company, traction, and what you&apos;re raising. We&apos;ll
          get back to you within a few business days.
        </p>
        <a
          href="mailto:hello@redwoodcapital.vc?subject=Pitch%20for%20Redwood%20Capital"
          className="inline-block px-8 py-3 rounded-full bg-white text-redwood-900 font-semibold hover:bg-sand-100 transition-colors"
        >
          Email Our Team
        </a>
      </div>
    </div>
  )
}