import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-redwood-900 text-sand-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-serif text-2xl text-white mb-4">
              <span aria-hidden="true">🌲</span>
              Redwood Capital
            </div>
            <p className="text-sand-200 max-w-md leading-relaxed">
              Backing bold founders building the future of climate, AI infrastructure, health,
              fintech, agriculture, and consumer. Rooted in California.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-sand-300 mb-4">Explore</h3>
            <ul className="space-y-2 text-sand-200">
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white transition-colors">
                  Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-sand-300 mb-4">Connect</h3>
            <ul className="space-y-2 text-sand-200">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>San Francisco, California</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-redwood-800 text-sm text-sand-400">
          © {year} Redwood Capital. All rights reserved.
        </div>
      </div>
    </footer>
  )
}