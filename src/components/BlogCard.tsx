import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  image: string
}

interface BlogCardProps {
  post: BlogPost
  featured?: boolean
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  if (featured) {
    return (
      <article className="group relative bg-white rounded-2xl overflow-hidden border border-[#EBEBEB] hover:shadow-xl hover:shadow-[#0B1F3A]/07 transition-all duration-300 md:flex">
        <div className="relative md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/40 to-transparent" />
        </div>
        <div className="flex flex-col justify-center p-8 md:w-1/2">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FF6B35] mb-3">
            {post.category}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B1F3A] leading-tight mb-4 group-hover:text-[#FF6B35] transition-colors duration-200">
            {post.title}
          </h2>
          <p className="text-[#667085] leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-[#667085] mb-6">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} /> {post.readTime}
            </span>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B35] hover:text-[#e85a26] transition-colors duration-200"
          >
            Read article <ArrowRight size={15} />
          </Link>
        </div>
      </article>
    )
  }

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-[#EBEBEB] hover:shadow-xl hover:shadow-[#0B1F3A]/07 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-[#FF6B35] rounded-full">
            {post.category}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-base font-bold text-[#0B1F3A] leading-snug mb-3 group-hover:text-[#FF6B35] transition-colors duration-200">
          {post.title}
        </h3>
        <p className="text-sm text-[#667085] leading-relaxed flex-1 mb-4">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-[#EBEBEB]">
          <div className="flex items-center gap-3 text-xs text-[#667085]">
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {post.readTime}
            </span>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="text-xs font-bold text-[#FF6B35] hover:text-[#e85a26] transition-colors inline-flex items-center gap-1"
          >
            Read <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  )
}
