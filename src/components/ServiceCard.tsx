import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
  accent?: boolean
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  accent = false,
}: ServiceCardProps) {
  return (
    <div
      className={`group relative flex flex-col p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
        accent
          ? 'bg-[#155EEF] border-[#155EEF] text-white shadow-lg shadow-[#155EEF]/20'
          : 'bg-white border-[#E2E8F0] hover:border-[#155EEF]/30 hover:shadow-[0_8px_40px_0_rgba(21,94,239,0.10)]'
      }`}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-200 ${
          accent
            ? 'bg-white/20'
            : 'bg-[#F4F7FB] group-hover:bg-[#155EEF]/10'
        }`}
      >
        <Icon
          size={22}
          className={accent ? 'text-white' : 'text-[#155EEF]'}
        />
      </div>

      {/* Content */}
      <h3
        className={`text-lg font-bold mb-2 ${
          accent ? 'text-white' : 'text-[#172033]'
        }`}
      >
        {title}
      </h3>
      <p
        className={`text-sm leading-relaxed flex-1 ${
          accent ? 'text-white/80' : 'text-[#667085]'
        }`}
      >
        {description}
      </p>

      {/* Link */}
      <Link
        href={href}
        className={`inline-flex items-center gap-1.5 mt-5 text-sm font-semibold transition-all duration-200 group/link ${
          accent
            ? 'text-white/90 hover:text-white'
            : 'text-[#155EEF] hover:text-[#0B1F3A]'
        }`}
      >
        Explore service
        <ArrowRight
          size={15}
          className="transition-transform duration-200 group-hover/link:translate-x-0.5"
        />
      </Link>
    </div>
  )
}
