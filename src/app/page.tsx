import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Globe, Code2, Zap, TrendingUp, Layers,
  ArrowRight, CheckCircle2, ChevronRight, MoveRight,
} from 'lucide-react'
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
    description: 'Professional, responsive websites that establish your digital presence and help customers find your services.',
    href: '/services#website',
  },
  {
    icon: Code2,
    title: 'Custom Software',
    description: 'Bespoke software built around your exact business requirements — not generic tools forced to fit.',
    href: '/services#software',
  },
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    description: 'Move from manual, fragmented processes to efficient, organised digital workflows.',
    href: '/services#transformation',
  },
  {
    icon: Zap,
    title: 'Business Automation',
    description: 'Cut repetitive work with practical automation so your team focuses on what creates real value.',
    href: '/services#automation',
  },
  {
    icon: Layers,
    title: 'Digital Solutions',
    description: 'Practical digital solutions designed around your specific business challenges and goals.',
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
  { num: '01', title: 'Understand', desc: 'We listen first — to understand your business, goals, and challenges before anything else.' },
  { num: '02', title: 'Explore', desc: 'We analyse requirements and identify the most effective approaches to meet your needs.' },
  { num: '03', title: 'Design', desc: 'We design a practical solution — purposeful and built for real-world use.' },
  { num: '04', title: 'Develop', desc: 'We build with clean, maintainable technology, keeping you informed throughout.' },
  { num: '05', title: 'Deliver', desc: 'We hand over a tested, working solution and ensure your team is fully equipped.' },
  { num: '06', title: 'Improve', desc: 'We stay engaged to refine and expand as your business evolves.' },
]

export default function HomePage() {
  const recentPosts = blogPosts.slice(0, 3)

  return (
    <div className="bg-white">

      {/* ═══════════════════════════════════════════════════════════
          HERO — light background, text left, circular image right
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F5F7] min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">

          {/* LEFT — copy */}
          <div className="max-w-xl">
            {/* Eyebrow */}
            <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-5">
              Technology &amp; Digital Solutions
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0B1F3A] leading-[1.08] mb-6">
              Transforming Ideas Into Digital Solutions.
            </h1>

            <p className="text-lg text-[#667085] leading-relaxed mb-10">
              INQUIB helps businesses establish their digital presence, simplify operations, and unlock new opportunities through innovative technology.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#FF6B35] text-white text-sm font-bold rounded-full hover:bg-[#e85a26] transition-colors duration-200 shadow-md shadow-[#FF6B35]/30"
              >
                Explore Our Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white text-[#0B1F3A] text-sm font-bold rounded-full border border-[#E2E8F0] hover:border-[#0B1F3A] transition-colors duration-200"
              >
                Start a Project <MoveRight size={16} />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-5 mt-10 pt-10 border-t border-[#E2E8F0]">
              {['Website Development', 'Custom Software', 'Digital Transformation'].map(s => (
                <span key={s} className="flex items-center gap-2 text-sm text-[#667085]">
                  <span className="w-5 h-5 rounded-full bg-[#FF6B35]/15 flex items-center justify-center">
                    <CheckCircle2 size={12} className="text-[#FF6B35]" />
                  </span>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT — circular image */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* Decorative ring */}
            <div className="absolute w-[480px] h-[480px] rounded-full border-2 border-dashed border-[#FF6B35]/20" />
            <div className="absolute w-[380px] h-[380px] rounded-full bg-[#FF6B35]/5" />

            {/* Main circle image */}
            <div className="relative w-[420px] h-[420px] rounded-full overflow-hidden border-4 border-white shadow-2xl shadow-[#0B1F3A]/10">
              <Image
                src="/Top Custom Web Application Development Company in India for Scalable Solutions.jpg"
                alt="INQUIB — digital solutions team"
                fill
                className="object-cover"
                priority
                sizes="420px"
              />
            </div>

            {/* Floating badge — top-left */}
            <div className="absolute top-8 left-0 bg-white rounded-2xl px-4 py-3 shadow-lg border border-[#F0F0F0] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FF6B35] flex items-center justify-center shrink-0">
                <Globe size={15} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0B1F3A]">Web Development</p>
                <p className="text-xs text-[#667085]">Responsive &amp; Modern</p>
              </div>
            </div>

            {/* Floating badge — bottom-right */}
            <div className="absolute bottom-10 right-0 bg-white rounded-2xl px-4 py-3 shadow-lg border border-[#F0F0F0] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0B1F3A] flex items-center justify-center shrink-0">
                <Code2 size={15} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0B1F3A]">Custom Software</p>
                <p className="text-xs text-[#667085]">Built for your business</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          COMPANY INTRO — white bg, 2-col text + stats
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <Image
                src="/Top 5 Key Factors to Consider for a Successful Website Design.jpg"
                alt="INQUIB technology approach"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Orange accent block */}
            <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-[#FF6B35] rounded-2xl flex flex-col items-center justify-center shadow-lg">
              <span className="text-3xl font-black text-white leading-none">6</span>
              <span className="text-xs text-white/80 font-medium text-center leading-tight mt-1">Step<br/>Process</span>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-4">
              About INQUIB
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1F3A] leading-tight mb-6">
              Technology That Moves Businesses Forward.
            </h2>
            <p className="text-[#667085] leading-relaxed mb-5">
              Every business has unique challenges, goals, and opportunities. At INQUIB, we believe technology should make business simpler, smarter, and more efficient.
            </p>
            <p className="text-[#667085] leading-relaxed mb-8">
              We work closely with businesses to understand their actual requirements and develop digital solutions that support real growth — not just impressive demos.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { value: '5+', label: 'Core Services' },
                { value: '100%', label: 'Client-Focused' },
              ].map(({ value, label }) => (
                <div key={label} className="p-5 bg-[#F5F5F7] rounded-2xl">
                  <span className="text-3xl font-black text-[#FF6B35]">{value}</span>
                  <p className="text-sm text-[#667085] mt-1 font-medium">{label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B1F3A] text-white text-sm font-bold rounded-full hover:bg-[#1a3250] transition-colors duration-200"
            >
              Discover INQUIB <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SERVICES — light grey bg, clean card grid
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F5F7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
                What We Do
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1F3A] leading-tight">
                Digital Solutions Built Around Your Business
              </h2>
            </div>
            <Link
              href="/services"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#FF6B35] transition-colors"
            >
              View all services <ChevronRight size={16} />
            </Link>
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc, i) => {
              const Icon = svc.icon
              const isAccent = i === 1
              return (
                <div
                  key={svc.title}
                  className={`group flex flex-col p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
                    isAccent
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-white border border-[#EBEBEB] hover:shadow-lg hover:shadow-[#0B1F3A]/05'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                    isAccent ? 'bg-[#FF6B35]' : 'bg-[#FFF0EA]'
                  }`}>
                    <Icon size={22} className={isAccent ? 'text-white' : 'text-[#FF6B35]'} />
                  </div>
                  <h3 className={`text-lg font-bold mb-2 ${isAccent ? 'text-white' : 'text-[#0B1F3A]'}`}>
                    {svc.title}
                  </h3>
                  <p className={`text-sm leading-relaxed flex-1 ${isAccent ? 'text-white/70' : 'text-[#667085]'}`}>
                    {svc.description}
                  </p>
                  <Link
                    href={svc.href}
                    className={`inline-flex items-center gap-1.5 mt-5 text-sm font-semibold transition-colors group/link ${
                      isAccent ? 'text-[#FF6B35] hover:text-orange-300' : 'text-[#FF6B35] hover:text-[#e85a26]'
                    }`}
                  >
                    Explore service
                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHALLENGES — white bg, two-col layout
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left heading */}
            <div className="lg:sticky lg:top-28">
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-4">
                Business Challenges
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1F3A] leading-tight mb-6">
                Every Challenge Is an Opportunity.
              </h2>
              <p className="text-[#667085] leading-relaxed mb-8">
                Common business problems can be addressed with the right technology. Here is how INQUIB turns each one into a growth opportunity.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FF6B35] text-white text-sm font-bold rounded-full hover:bg-[#e85a26] transition-colors shadow-md shadow-[#FF6B35]/25"
              >
                Discuss Your Challenge
              </Link>
            </div>

            {/* Right list */}
            <div className="space-y-4">
              {challenges.map(({ problem, solution }) => (
                <div
                  key={problem}
                  className="group p-5 rounded-2xl border border-[#EBEBEB] bg-white hover:border-[#FF6B35]/30 hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-7 h-7 rounded-lg bg-[#FFF0EA] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FF6B35] transition-colors">
                      <div className="w-2 h-2 rounded-full bg-[#FF6B35] group-hover:bg-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0B1F3A] text-sm mb-1">{problem}</h3>
                      <p className="text-xs text-[#667085] leading-relaxed">{solution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          APPROACH — dark navy bg (single dark section)
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
              Our Process
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              From Understanding to Innovation.
            </h2>
          </div>

          {/* Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map(({ num, title, desc }) => (
              <div
                key={num}
                className="group relative p-7 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-[#FF6B35]/40 transition-all duration-300"
              >
                <span className="text-6xl font-black text-white/8 leading-none block mb-5 group-hover:text-[#FF6B35]/20 transition-colors">
                  {num}
                </span>
                <div className="w-8 h-1 bg-[#FF6B35] rounded-full mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PROJECT SHOWCASE — light grey bg
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F5F7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
                Our Work
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1F3A] leading-tight">
                Turning Ideas Into Reality.
              </h2>
            </div>
            <Link
              href="/services"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#FF6B35] transition-colors"
            >
              All services <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: 'Business Management Platform',
                category: 'Custom Software',
                desc: 'A centralised platform enabling a services business to manage client records, project tracking, and invoicing in one system.',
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
                className="group bg-white rounded-2xl overflow-hidden border border-[#EBEBEB] hover:shadow-xl hover:shadow-[#0B1F3A]/07 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/50 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
                    {category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#0B1F3A] mb-2">{name}</h3>
                  <p className="text-sm text-[#667085] leading-relaxed mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-[#F5F5F7] text-[#667085] text-xs rounded-md border border-[#EBEBEB]"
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

      {/* ═══════════════════════════════════════════════════════════
          VISION — white, centred, clean
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-4">
            Our Vision
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1F3A] leading-tight mb-8">
            A Vision Beyond Today.
          </h2>
          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-16 bg-[#EBEBEB]" />
            <div className="w-2 h-2 rounded-full bg-[#FF6B35]" />
            <div className="h-px w-16 bg-[#EBEBEB]" />
          </div>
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

      {/* ═══════════════════════════════════════════════════════════
          BLOG PREVIEW — light grey bg
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-[#F5F5F7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
                Insights
              </span>
              <h2 className="text-4xl font-extrabold text-[#0B1F3A]">From the INQUIB Blog</h2>
            </div>
            <Link
              href="/blog"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#FF6B35] transition-colors"
            >
              View all articles <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentPosts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FINAL CTA — orange accent, clean & punchy
      ════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="bg-[#0B1F3A] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
            {/* Decorative shape */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-[#FF6B35]/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />

            <div className="relative max-w-xl">
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
                Ready to Begin?
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
                Let&apos;s Turn Your Ideas Into Reality.
              </h2>
              <p className="text-white/65 leading-relaxed">
                Have an idea, a business challenge, or a digital project in mind? Let&apos;s discuss how technology can help you move forward.
              </p>
            </div>

            <div className="relative flex flex-col sm:flex-row gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF6B35] text-white text-sm font-bold rounded-full hover:bg-[#e85a26] transition-colors shadow-lg shadow-[#FF6B35]/30"
              >
                Start a Project
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white text-sm font-bold rounded-full border border-white/20 hover:bg-white/15 transition-colors"
              >
                Contact INQUIB
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
