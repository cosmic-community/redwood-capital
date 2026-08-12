import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand-50">
      <div
        className="absolute inset-0 bg-gradient-to-br from-redwood-50 via-sand-50 to-sand-100"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-redwood-600 mb-6">
            <span aria-hidden="true">🌲</span> Rooted in California, growing worldwide
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-redwood-900 leading-tight mb-6">
            Capital and conviction for builders shaping what&apos;s next.
          </h1>
          <p className="text-lg text-redwood-700/90 leading-relaxed mb-10 max-w-2xl">
            Redwood Capital partners with founders in climate, AI infrastructure, health, fintech,
            agriculture, and consumer — providing patient capital, deep operating support, and a
            network built over decades.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/portfolio"
              className="px-6 py-3 rounded-full bg-redwood-700 text-white font-medium hover:bg-redwood-800 transition-colors"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full border border-redwood-300 text-redwood-800 font-medium hover:bg-white transition-colors"
            >
              Pitch Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}