import type { Metadata } from 'next'
import { CheckCircle2, Lightbulb, Shield, Users, Eye, TrendingUp } from 'lucide-react'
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
  { icon: Lightbulb, title: 'Innovation', desc: 'We continuously explore new ideas and technologies to create better solutions for the businesses we work with.' },
  { icon: Shield, title: 'Quality', desc: 'We focus on building reliable, maintainable, and meaningful digital products that stand up to real-world use.' },
  { icon: Users, title: 'Understanding', desc: "Every successful solution begins with genuinely understanding the customer's actual requirements — not assumptions." },
  { icon: Eye, title: 'Transparency', desc: 'We value clear communication, honest expectations, and collaborative relationships throughout every project.' },
  { icon: TrendingUp, title: 'Progress', desc: 'We believe in continuous improvement, learning, and moving forward with purpose — for our clients and ourselves.' },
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
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#FF6B35]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#FF6B35]/5 rounded-full blur-[80px]" />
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
          <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-5">
            Our Story
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Built on Ideas.<br />
            <span className="text-[#FF6B35]">Driven by Innovation.</span>
          </h1>
          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            Discover the vision, purpose, and values behind INQUIB — a technology company built to help businesses move forward.
          </p>
        </div>
      </section>

      {/* ── ABOUT INQUIB ─────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-4">
              Who We Are
            </span>
            <h2 className="text-4xl font-extrabold text-[#0B1F3A] leading-tight mb-6">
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
            <div className="mt-8 p-6 bg-[#F5F5F7] rounded-2xl border-l-4 border-[#FF6B35]">
              <p className="text-[#0B1F3A] font-medium italic text-lg leading-relaxed">
                &ldquo;Every business has a vision. We help turn that vision into a digital reality.&rdquo;
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              'Technology that solves real business problems',
              'Deep understanding before development begins',
              'Practical solutions that work in the real world',
              'Long-term partnerships, not one-off transactions',
              'Quality and reliability in everything we build',
            ].map(item => (
              <div key={item} className="flex items-start gap-3 p-4 bg-[#F5F5F7] rounded-xl border border-[#EBEBEB]">
                <CheckCircle2 size={18} className="text-[#FF6B35] shrink-0 mt-0.5" />
                <span className="text-[#0B1F3A] text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION + VISION ─────────────────────────────────────── */}
      <section className="bg-[#F5F5F7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="relative bg-[#FF6B35] rounded-3xl p-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-white/70 mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl font-extrabold text-white leading-tight mb-6">
              Simplify Business Challenges Through Meaningful Technology.
            </h2>
            <p className="text-white/85 leading-relaxed mb-4">
              Our mission is to simplify business challenges through meaningful technology and practical digital solutions.
            </p>
            <p className="text-white/85 leading-relaxed mb-4">
              We aim to understand the unique needs of every business and transform those needs into reliable, efficient, and scalable digital experiences.
            </p>
            <p className="text-white/85 leading-relaxed">
              Through innovation, thoughtful development, and a commitment to quality, INQUIB strives to make technology more accessible and valuable for businesses of every size.
            </p>
          </div>

          {/* Vision */}
          <div className="relative bg-[#0B1F3A] rounded-3xl p-10 overflow-hidden">
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF6B35]/10 rounded-full blur-2xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF6B35] mb-4">
              Our Vision
            </span>
            <h2 className="text-3xl font-extrabold text-white leading-tight mb-6">
              A Future Where Every Business Can Use Technology Confidently.
            </h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Our vision is to create a future where every business can use technology to operate smarter, grow confidently, and unlock new opportunities.
            </p>
            <p className="text-white/70 leading-relaxed mb-4">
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
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">Core Values</span>
            <h2 className="text-4xl font-extrabold text-[#0B1F3A] leading-tight">What We Stand For</h2>
            <p className="text-[#667085] mt-4 leading-relaxed">The principles that guide every decision we make and every solution we build.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`group p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  i === 0
                    ? 'bg-[#FF6B35] border-[#FF6B35] shadow-lg shadow-[#FF6B35]/20'
                    : 'bg-[#F5F5F7] border-[#EBEBEB] hover:border-[#FF6B35]/30 hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${i === 0 ? 'bg-white/20' : 'bg-white group-hover:bg-[#FF6B35]/10'}`}>
                  <Icon size={22} className={i === 0 ? 'text-white' : 'text-[#FF6B35]'} />
                </div>
                <h3 className={`text-lg font-bold mb-2 ${i === 0 ? 'text-white' : 'text-[#0B1F3A]'}`}>{title}</h3>
                <p className={`text-sm leading-relaxed ${i === 0 ? 'text-white/85' : 'text-[#667085]'}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR APPROACH ─────────────────────────────────────────── */}
      <section className="bg-[#F5F5F7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">How We Work</span>
            <h2 className="text-4xl font-extrabold text-[#0B1F3A] leading-tight">From Understanding to Innovation.</h2>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-[#EBEBEB] z-0" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
              {steps.map(({ num, title, desc }) => (
                <div key={num} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-[#FF6B35] flex items-center justify-center mb-4 shadow-sm">
                    <span className="text-[#FF6B35] font-bold text-sm">{num}</span>
                  </div>
                  <h3 className="font-bold text-[#0B1F3A] mb-2">{title}</h3>
                  <p className="text-xs text-[#667085] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work With Us"
        title="Let's Create Something Meaningful."
        description="Have an idea, a business challenge, or a digital project in mind? Let's discuss how INQUIB can help you move forward."
        primaryLabel="Start a Project"
        primaryHref="/contact"
      />
    </>
  )
}
