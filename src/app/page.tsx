import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Globe, Code2, Zap, TrendingUp, Layers,
  ArrowRight, CheckCircle2, ChevronRight,
} from 'lucide-react'
import Button from '@/components/Button'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import CTASection from '@/components/CTASection'
import BlogCard from '@/components/BlogCard'
import { blogPosts } from '@/data/blog'

export const metadata: Metadata = {
  title: 'INQUIB — Innovation Without Boundaries',
  description:
    'INQUIB helps businesses transform their ideas into practical digital solutions — websites, custom software, digital transformation, and business automation.',
}

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description:
      'Professional, responsive websites that establish your digital presence and help customers discover your services.',
    href: '/services#website',
  },
  {
    icon: Code2,
    title: 'Custom Software',
    description:
      'Bespoke software built around your specific business requirements — not generic tools adapted to fit.',
    href: '/services#software',
    accent: true,
  },
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    description:
      'Move from manual, disconnected processes to organised, efficient digital workflows.',
    href: '/services#transformation',
  },
  {
    icon: Zap,
    title: 'Business Automation',
    description:
      'Reduce repetitive work through practical technology, freeing your team to focus on what creates value.',
    href: '/services#automation',
  },
  {
    icon: Layers,
    title: 'Digital Business Solutions',
    description:
      'Practical digital solutions designed around your specific challenges and business objectives.',
    href: '/services#solutions',
  },
]

const challenges = [
  { problem: 'Limited digital presence', solution: 'Professional websites and digital platforms that make your business discoverable and credible.' },
  { problem: 'Manual, time-consuming processes', solution: 'Automation and workflow tools that eliminate repetitive tasks and reduce administrative burden.' },
  { problem: 'Difficult information management', solution: 'Custom systems that organise data and make the right information accessible at the right time.' },
  { problem: 'Inefficient internal workflows', solution: 'Digital workflow solutions that streamline how work moves through your organisation.' },
  { problem: 'Disconnected business systems', solution: 'Integration solutions that connect your tools so data flows where it needs to go.' },
  { problem: 'Difficulty reaching customers online', solution: 'Digital strategies and platforms that help you connect with the right audience effectively.' },
]

const steps = [
  { num: '01', title: 'Understand', desc: 'We begin by listening carefully to understand your business, your challenges, and what success looks like for you.' },
  { num: '02', title: 'Explore', desc: 'We analyse your requirements and identify the most effective technological approaches to meet your goals.' },
  { num: '03', title: 'Design', desc: 'We design a solution that fits your context — practical, purposeful, and built for real use.' },
  { num: '04', title: 'Develop', desc: 'We build the solution with clean, maintainable technology, keeping you informed throughout.' },
  { num: '05', title: 'Deliver', desc: 'We deliver a tested, working solution and ensure your team is fully equipped to use it.' },
  { num: '06', title: 'Improve', desc: 'We stay engaged to refine, expand, and improve as your business evolves.' },
]

export default function HomePage() {
  const recentPosts = blogPosts.slice(0, 3)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center bg-[#0B1F3A] overflow-hidden pt-18">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#155EEF]/15 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#00A6FF]/10 rounded-full blur-[100px]" />
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#155EEF]/20 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-[#00A6FF] animate-pulse" />
              <span className="text-[#00A6FF] text-xs font-semibold tracking-widest uppercase">
                Innovation Without Boundaries
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Transforming Ideas Into{' '}
              <span className="text-[#00A6FF]">Meaningful Digital</span>{' '}
              Solutions.
            </h1>

            <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl">
              INQUIB helps businesses establish their digital presence, simplify operations, and unlock new opportunities through innovative technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button href="/services" variant="primary" size="lg">
                Explore Our Services
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Start a Project
              </Button>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-6 text-sm text-white/50">
              {['Website Development', 'Custom Software', 'Digital Transformation'].map(s => (
                <span key={s} className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#00A6FF]" /> {s}
                </span>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-white/10 animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute inset-8 rounded-full border border-[#155EEF]/20 animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />

              {/* Centre card */}
              <div className="absolute inset-16 bg-[#155EEF]/10 backdrop-blur-sm rounded-3xl border border-[#155EEF]/30 flex flex-col items-center justify-center gap-4 p-8">
                <div className="w-16 h-16 rounded-2xl bg-[#155EEF] flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">IQ</span>
                </div>
                <p className="text-white/80 text-center text-sm font-medium">
                  Every business has a vision. We help turn that vision into a digital reality.
                </p>
              </div>

              {/* Floating icons */}
              {[
                { icon: Globe, label: 'Websites', pos: 'top-4 left-8' },
                { icon: Code2, label: 'Software', pos: 'top-8 right-4' },
                { icon: Zap, label: 'Automation', pos: 'bottom-8 left-4' },
                { icon: TrendingUp, label: 'Growth', pos: 'bottom-4 right-8' },
              ].map(({ icon: Icon, label, pos }) => (
                <div
                  key={label}
                  className={`absolute ${pos} flex flex-col items-center gap-1`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <Icon size={18} className="text-[#00A6FF]" />
                  </div>
                  <span className="text-white/60 text-xs">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPANY INTRO ────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#155EEF] mb-4">
              About INQUIB
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#172033] leading-tight mb-6">
              Technology That Moves Businesses Forward.
            </h2>
            <p className="text-[#667085] leading-relaxed mb-5">
              Every business has unique challenges, goals, and opportunities. At INQUIB, we believe technology should make business simpler, smarter, and more efficient.
            </p>
            <p className="text-[#667085] leading-relaxed mb-5">
              We work closely with businesses to understand their requirements and develop digital solutions that support their growth.
            </p>
            <p className="text-[#667085] leading-relaxed mb-8">
              Our approach combines thoughtful planning, modern technology, and practical implementation to create solutions that deliver meaningful value.
            </p>
            <Button href="/about" variant="primary">
              Discover INQUIB <ArrowRight size={16} />
            </Button>
          </div>

          {/* Stats / visual */}
          <div className="grid grid-cols-2 gap-5">
            {[
              { value: '5+', label: 'Core Services' },
              { value: '100%', label: 'Client-Focused' },
              { value: '6-Step', label: 'Proven Process' },
              { value: '∞', label: 'Innovation' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="bg-[#F4F7FB] rounded-2xl p-7 flex flex-col gap-2 border border-[#E2E8F0]"
              >
                <span className="text-4xl font-bold text-[#155EEF]">{value}</span>
                <span className="text-sm text-[#667085] font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="What We Do"
              title="Digital Solutions Built Around Your Business"
              description="Practical services designed to help businesses establish their presence, improve operations, and move forward with confidence."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} accent={i === 1} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/services" variant="secondary">
              View All Services <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* ── CHALLENGES ───────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Business Challenges"
              title="Every Challenge Is an Opportunity."
              description="Common business challenges can be addressed with the right technology. Here is how INQUIB helps."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map(({ problem, solution }) => (
              <div
                key={problem}
                className="group relative p-6 rounded-2xl border border-[#E2E8F0] bg-[#F4F7FB] hover:border-[#155EEF]/30 hover:shadow-[0_4px_24px_0_rgba(21,94,239,0.08)] transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-6 h-6 rounded-full bg-[#155EEF]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#155EEF]" />
                  </div>
                  <h3 className="font-semibold text-[#172033] text-sm">{problem}</h3>
                </div>
                <p className="text-xs text-[#667085] leading-relaxed pl-9">
                  {solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH ─────────────────────────────────────────────── */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Our Process"
              title="From Understanding to Innovation."
              description="Six clear steps from your first conversation to a delivered, evolving digital solution."
              light
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map(({ num, title, desc }) => (
              <div
                key={num}
                className="relative p-7 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#155EEF]/40 transition-all duration-300"
              >
                <span className="text-5xl font-bold text-[#155EEF]/30 leading-none block mb-4">
                  {num}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECT SHOWCASE ─────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Our Work"
              title="Turning Ideas Into Reality."
              description="A selection of digital solutions built to help businesses move forward."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Business Management Platform',
                category: 'Custom Software',
                desc: 'A centralised platform enabling a services business to manage client records, project tracking, and invoicing in a single system.',
                tech: ['Next.js', 'TypeScript', 'PostgreSQL'],
                image: '/Top Custom Web Application Development Company in India for Scalable Solutions.jpg',
              },
              {
                name: 'Corporate Website Redesign',
                category: 'Website Development',
                desc: 'A full website redesign for a professional services firm, improving user experience, mobile performance, and search visibility.',
                tech: ['Next.js', 'Tailwind CSS', 'SEO'],
                image: '/Top 5 Key Factors to Consider for a Successful Website Design.jpg',
              },
              {
                name: 'Workflow Automation System',
                category: 'Business Automation',
                desc: 'Automated internal workflows for a small business, reducing manual administrative time and improving process consistency.',
                tech: ['Node.js', 'REST APIs', 'React'],
                image: '/Essential IoT Protocols Every Professional Must Know.jpg',
              },
            ].map(({ name, category, desc, tech, image }) => (
              <div
                key={name}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:shadow-[0_8px_40px_0_rgba(21,94,239,0.10)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#155EEF] text-white text-xs font-bold rounded-full">
                    {category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#172033] mb-2">{name}</h3>
                  <p className="text-sm text-[#667085] leading-relaxed mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-[#F4F7FB] text-[#667085] text-xs rounded-md border border-[#E2E8F0]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION ───────────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#155EEF] mb-4">
            Our Vision
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#172033] leading-tight mb-6">
            A Vision Beyond Today.
          </h2>
          <p className="text-[#667085] text-lg leading-relaxed mb-5">
            Our vision is to create a future where every business can use technology to operate smarter, grow confidently, and unlock new opportunities.
          </p>
          <p className="text-[#667085] leading-relaxed mb-5">
            We aspire to become a trusted technology partner for businesses seeking digital transformation.
          </p>
          <p className="text-[#667085] leading-relaxed">
            INQUIB believes technology should not create unnecessary complexity. It should empower people, simplify processes, and open new possibilities.
          </p>
        </div>
      </section>

      {/* ── BLOG PREVIEW ─────────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeading
              eyebrow="Insights"
              title="From the INQUIB Blog"
              align="left"
            />
            <Button href="/blog" variant="ghost">
              View all articles <ArrowRight size={16} />
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────── */}
      <CTASection
        eyebrow="Ready to Begin?"
        title="Let's Turn Your Ideas Into Reality."
        description="Have an idea, a business challenge, or a digital project in mind? Let's discuss how technology can help you move forward."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Contact INQUIB"
        secondaryHref="/contact"
      />
    </>
  )
}
