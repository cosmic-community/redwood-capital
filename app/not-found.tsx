import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl mb-6" aria-hidden="true">🌲</p>
      <h1 className="font-serif text-3xl text-redwood-900 mb-4">Page not found</h1>
      <p className="text-redwood-700/80 mb-8 max-w-md">
        The page you&apos;re looking for may have been moved or doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-redwood-700 text-white font-medium hover:bg-redwood-800 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}