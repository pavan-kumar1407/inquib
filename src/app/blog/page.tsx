import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import BlogCard from '@/components/BlogCard'
import CTASection from '@/components/CTASection'
import { blogPosts } from '@/data/blog'

export const metadata: Metadata = {
  title: 'Blog — Insights That Move Ideas Forward',
  description:
    'Explore thoughts, insights, and practical perspectives on technology, digital transformation, business growth, and innovation from INQUIB.',
  openGraph: {
    title: 'Blog — Insights That Move Ideas Forward | INQUIB',
    description: 'Practical perspectives on technology, digital transformation, and business growth.',
  },
}

const categories = [
  'All',
  'Technology',
  'Business',
  'Digital Transformation',
  'Website Development',
  'Software Development',
  'Innovation',
]

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#0B1F3A] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#155EEF]/15 rounded-full blur-[120px]" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-blog" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-blog)" />
          </svg>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#155EEF]/20 rounded-full mb-6">
            <span className="text-[#00A6FF] text-xs font-semibold tracking-widest uppercase">INQUIB Blog</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Insights That Move{' '}
            <span className="text-[#00A6FF]">Ideas Forward.</span>
          </h1>
          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            Explore thoughts, insights, and practical perspectives on technology, digital transformation, business growth, and innovation.
          </p>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#E2E8F0] py-5 sticky top-18 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat, i) => (
              <span
                key={cat}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium cursor-default transition-colors ${
                  i === 0
                    ? 'bg-[#155EEF] text-white'
                    : 'bg-[#F4F7FB] text-[#667085] hover:text-[#172033]'
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ARTICLE ─────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-8">
            <SectionHeading eyebrow="Featured Article" title="" align="left" />
            <p className="text-xs font-bold tracking-widest uppercase text-[#155EEF]">Featured</p>
          </div>
          <BlogCard post={featured} featured />
        </div>
      </section>

      {/* ── ALL ARTICLES ─────────────────────────────────────────── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Latest Articles"
              title="More From the Blog"
              align="left"
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <CTASection
        eyebrow="Have a Project in Mind?"
        title="Let's Start a Conversation."
        description="Have an idea, a business challenge, or a digital project you're exploring? We'd love to understand what you're working on."
        primaryLabel="Contact INQUIB"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  )
}
