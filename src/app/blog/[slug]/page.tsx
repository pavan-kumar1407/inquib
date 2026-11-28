import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, Clock, ArrowLeft, ArrowRight, Tag } from 'lucide-react'
import BlogCard from '@/components/BlogCard'
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/data/blog'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 3)

  // Convert markdown-lite content to HTML paragraphs
  const sections = post.content.split('\n\n').map((block, i) => {
    if (block.startsWith('## ')) {
      return (
        <h2 key={i} className="text-2xl font-bold text-[#172033] mt-10 mb-4">
          {block.replace('## ', '')}
        </h2>
      )
    }
    if (block.startsWith('**') && block.endsWith('**')) {
      return (
        <p key={i} className="font-semibold text-[#172033] mt-6 mb-2">
          {block.replace(/\*\*/g, '')}
        </p>
      )
    }
    if (block.startsWith('- ')) {
      const items = block.split('\n').filter(l => l.startsWith('- '))
      return (
        <ul key={i} className="space-y-2 my-4 pl-5">
          {items.map((item, j) => (
            <li key={j} className="text-[#667085] leading-relaxed list-disc">
              {item.replace('- ', '')}
            </li>
          ))}
        </ul>
      )
    }
    // Handle inline bold
    const parts = block.split(/(\*\*[^*]+\*\*)/)
    return (
      <p key={i} className="text-[#667085] leading-relaxed mb-4">
        {parts.map((part, j) =>
          part.startsWith('**') ? (
            <strong key={j} className="font-semibold text-[#172033]">
              {part.replace(/\*\*/g, '')}
            </strong>
          ) : (
            part
          )
        )}
      </p>
    )
  })

  return (
    <>
      {/* ── BACK NAV ─────────────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E2E8F0] pt-24 pb-4">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#155EEF] transition-colors"
          >
            <ArrowLeft size={15} /> Back to Blog
          </Link>
        </div>
      </div>

      {/* ── ARTICLE HEADER ───────────────────────────────────────── */}
      <section className="bg-white pt-10 pb-0">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#155EEF] mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-[#667085] mb-8 pb-8 border-b border-[#E2E8F0]">
            <span className="flex items-center gap-2">
              <Calendar size={15} /> {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={15} /> {post.readTime}
            </span>
            <div className="flex flex-wrap gap-2 ml-auto">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-3 py-1 bg-[#F4F7FB] text-[#667085] text-xs rounded-full border border-[#E2E8F0]"
                >
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        {/* Featured image */}
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pb-0">
          <div className="relative aspect-video rounded-2xl overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        </div>
      </section>

      {/* ── ARTICLE CONTENT ──────────────────────────────────────── */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xl text-[#667085] leading-relaxed mb-8 font-medium border-l-4 border-[#155EEF] pl-5">
              {post.excerpt}
            </p>
            {sections}
          </div>

          {/* Share & nav */}
          <div className="mt-16 pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#155EEF] transition-colors"
            >
              <ArrowLeft size={15} /> Back to all articles
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#155EEF] text-white text-sm font-semibold rounded-lg hover:bg-[#0B1F3A] transition-colors"
            >
              Start a Project <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── RELATED ARTICLES ─────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#172033] mb-8">Related Articles</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map(p => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
