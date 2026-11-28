import Link from 'next/link'

interface CTASectionProps {
  eyebrow?: string
  title: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
}

export default function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
}: CTASectionProps) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="bg-[#0B1F3A] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div className="absolute right-0 top-0 w-80 h-80 bg-[#FF6B35]/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          <div className="relative max-w-xl">
            {eyebrow && (
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
                {eyebrow}
              </span>
            )}
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
              {title}
            </h2>
            <p className="text-white/65 leading-relaxed">{description}</p>
          </div>
          <div className="relative shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF6B35] text-white text-sm font-bold rounded-full hover:bg-[#e85a26] transition-colors shadow-lg shadow-[#FF6B35]/30"
            >
              {primaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
