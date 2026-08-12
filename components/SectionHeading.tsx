interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment} mb-12`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-redwood-500 mb-3">{eyebrow}</p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl text-redwood-900 mb-4">{title}</h2>
      {description && <p className="text-redwood-700/80 leading-relaxed">{description}</p>}
    </div>
  )
}