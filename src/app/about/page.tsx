import type { Metadata } from 'next'
import { CheckCircle2, Lightbulb, Shield, Users, Eye, TrendingUp } from 'lucide-react'
import Button from '@/components/Button'
import SectionHeading from '@/components/SectionHeading'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'About INQUIB — Built on Ideas, Driven by Innovation',
  description:
    'Learn about INQUIB — our mission, vision, values, and the team behind the technology. We help businesses transform ideas into practical digital solutions.',
  openGraph: {
    title: 'About INQUIB — Built on Ideas, Driven by Innovation',
    description: 'Discover the vision, purpose, and values behind INQUIB.',
  },
}

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'We continuously explore new ideas and technologies to create better solutions for the businesses we work with.',
  },
  {
    icon: Shield,
    title: 'Quality',
    desc: 'We focus on building reliable, maintainable, and meaningful digital products that stand up to real-world use.',
  },
  {
    icon: Users,
    title: 'Understanding',
    desc: 'Every successful solution begins with genuinely understanding the customer\'s actual requirements — not assumptions.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    desc: 'We value clear communication, honest expectations, and collaborative relationships throughout every project.',
  },
  {
    icon: TrendingUp,
    title: 'Progress',
    desc: 'We believe in continuous improvement, learning, and moving forward with purpose — for our clients and ourselves.',
  },
]

const steps = [
  { num: '01', title: 'Understand', desc: 'We begin by listening carefully to understand your business, your challenges, and what success looks like for you.' },
  { num: '02', title: 'Explore', desc: 'We analyse your requirements and identify the most effective technological approaches to meet your goals.' },
  { num: '03', title: 'Design', desc: 'We design a solution that fits your context — practical, purposeful, and built for real use.' },
  { num: '04', title: 'Develop', desc: 'We build the solution with clean, maintainable technology, keeping you informed throughout.' },
  { num: '05', title: 'Deliver', desc: 'We deliver a tested, working solution and ensure your team is fully equipped to use it.' },
  { num: '06', title: 'Improve', desc: 'We stay engaged to refine, expand, and improve as your business evolves.' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#0B1F3A] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#155EEF]/15 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#00A6FF]/10 rounded-full blur-[80px]" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-about" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-about)" />
          </svg>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#155EEF]/20 rounded-full mb-6">
            <span className="text-[#00A6FF] text-xs font-semibold tracking-widest uppercase">Our Story</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Built on Ideas.<br />
            <span className="text-[#00A6FF]">Driven by Innovation.</span>
          </h1>
          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            Discover the vision, purpose, and values behind INQUIB — a technology company built to help businesses move forward.
          </p>
        </div>
      </section>

      {/* ── ABOUT INQUIB ─────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#155EEF] mb-4">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#172033] leading-tight mb-6">
              A Technology Company Built for Real Business Challenges.
            </h2>
            <p className="text-[#667085] leading-relaxed mb-5">
              INQUIB is a technology-driven company focused on helping businesses transform their ideas, challenges, and goals into practical digital solutions.
            </p>
            <p className="text-[#667085] leading-relaxed mb-5">
              We work with businesses, entrepreneurs, startups, and organisations that want to improve the way they operate, connect with customers, and grow in the digital world.
            </p>
            <p className="text-[#667085] leading-relaxed mb-5">
              From building professional websites to developing customised software and digital business systems, INQUIB helps organisations establish a stronger digital presence and move towards smarter ways of working.
            </p>
            <div className="mt-8 p-6 bg-[#F4F7FB] rounded-2xl border border-[#E2E8F0]">
              <p className="text-[#172033] font-medium italic text-lg leading-relaxed">
                &ldquo;Every business has a vision. We help turn that vision into a digital reality.&rdquo;
              </p>
            </div>
          </div>

          {/* Values preview */}
          <div className="space-y-4">
            {[
              'Technology that solves real business problems',
              'Deep understanding before development begins',
              'Practical solutions that work in the real world',
              'Long-term partnerships, not one-off transactions',
              'Quality and reliability in everything we build',
            ].map(item => (
              <div key={item} className="flex items-start gap-3 p-4 bg-[#F4F7FB] rounded-xl border border-[#E2E8F0]">
                <CheckCircle2 size={18} className="text-[#155EEF] shrink-0 mt-0.5" />
                <span className="text-[#172033] text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ──────────────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          {/* Mission card */}
          <div className="relative bg-[#155EEF] rounded-3xl p-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#00A6FF] mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl font-bold text-white leading-tight mb-6">
              Simplify Business Challenges Through Meaningful Technology.
            </h2>
            <p className="text-white/80 leading-relaxed mb-5">
              Our mission is to simplify business challenges through meaningful technology and practical digital solutions.
            </p>
            <p className="text-white/80 leading-relaxed mb-5">
              We aim to understand the unique needs of every business and transform those needs into reliable, efficient, and scalable digital experiences.
            </p>
            <p className="text-white/80 leading-relaxed">
              Through innovation, thoughtful development, and a commitment to quality, INQUIB strives to make technology more accessible and valuable for businesses of every size.
            </p>
          </div>

          {/* Vision card */}
          <div className="relative bg-[#0B1F3A] rounded-3xl p-10 overflow-hidden">
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00A6FF]/10 rounded-full blur-2xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#00A6FF] mb-4">
              Our Vision
            </span>
            <h2 className="text-3xl font-bold text-white leading-tight mb-6">
              A Future Where Every Business Can Use Technology Confidently.
            </h2>
            <p className="text-white/70 leading-relaxed mb-5">
              Our vision is to create a future where every business can use technology to operate smarter, grow confidently, and unlock new opportunities.
            </p>
            <p className="text-white/70 leading-relaxed mb-5">
              We aspire to become a trusted technology partner for businesses seeking digital transformation.
            </p>
            <p className="text-white/70 leading-relaxed">
              We believe technology should empower people, simplify processes, and open new possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ──────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Core Values"
              title="What We Stand For"
              description="The principles that guide every decision we make and every solution we build."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`group p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  i === 0
                    ? 'bg-[#155EEF] border-[#155EEF] text-white shadow-lg shadow-[#155EEF]/20'
                    : 'bg-[#F4F7FB] border-[#E2E8F0] hover:border-[#155EEF]/30 hover:shadow-[0_8px_40px_0_rgba(21,94,239,0.08)]'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                  i === 0 ? 'bg-white/20' : 'bg-white group-hover:bg-[#155EEF]/10'
                }`}>
                  <Icon size={22} className={i === 0 ? 'text-white' : 'text-[#155EEF]'} />
                </div>
                <h3 className={`text-lg font-bold mb-2 ${i === 0 ? 'text-white' : 'text-[#172033]'}`}>
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed ${i === 0 ? 'text-white/80' : 'text-[#667085]'}`}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR APPROACH ─────────────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="How We Work"
              title="From Understanding to Innovation."
              description="A clear, proven six-step process that takes every project from first conversation to lasting digital solution."
            />
          </div>
          <div className="relative">
            {/* Connecting line — desktop */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-[#E2E8F0] z-0" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
              {steps.map(({ num, title, desc }) => (
                <div key={num} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-[#155EEF] flex items-center justify-center mb-4 shadow-sm">
                    <span className="text-[#155EEF] font-bold text-sm">{num}</span>
                  </div>
                  <h3 className="font-bold text-[#172033] mb-2">{title}</h3>
                  <p className="text-xs text-[#667085] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <CTASection
        eyebrow="Work With Us"
        title="Let's Create Something Meaningful."
        description="Have an idea, a business challenge, or a digital project in mind? Let's discuss how INQUIB can help you move forward."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  )
}
