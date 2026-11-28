import type { Metadata } from 'next'
import { Globe, Code2, TrendingUp, Zap, Layers, CheckCircle2, ArrowRight } from 'lucide-react'
import Button from '@/components/Button'
import SectionHeading from '@/components/SectionHeading'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Services — Technology Designed Around Your Business',
  description:
    'Explore INQUIB\'s services: website development, custom software, digital transformation, business automation, and digital business solutions.',
  openGraph: {
    title: 'Services — Technology Designed Around Your Business | INQUIB',
    description: 'Practical digital solutions that help businesses establish their presence, improve operations, and move forward with confidence.',
  },
}

const services = [
  {
    id: 'website',
    icon: Globe,
    title: 'Website Development',
    description:
      'INQUIB develops professional websites that help businesses establish their online presence. Our website development services focus on creating responsive, modern, and user-friendly digital experiences that represent businesses professionally and help customers discover their services.',
    includes: [
      'Business websites',
      'Corporate websites',
      'Portfolio websites',
      'E-commerce websites',
      'Landing pages',
      'Website redesign',
      'Responsive development',
    ],
    cta: 'Discuss Your Website',
    ctaHref: '/contact?service=website',
    accent: false,
  },
  {
    id: 'software',
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Every business has different operational requirements. INQUIB develops customised software solutions based on specific business needs. Our goal is to create software that simplifies processes, improves organisation, and supports better business operations.',
    includes: [
      'Business management systems',
      'Billing and invoicing applications',
      'Inventory management systems',
      'Customer management systems',
      'Internal workflow applications',
      'Custom web applications',
    ],
    cta: 'Discuss Your Software',
    ctaHref: '/contact?service=software',
    accent: true,
  },
  {
    id: 'transformation',
    icon: TrendingUp,
    title: 'Digital Transformation',
    description:
      'INQUIB helps businesses move from traditional or inefficient processes towards more organised digital workflows. We identify opportunities where technology can improve business operations, information management, and productivity.',
    includes: [
      'Digital process improvement',
      'Business information management',
      'Workflow modernisation',
      'System integration',
      'Digital business infrastructure',
    ],
    cta: 'Explore Digital Transformation',
    ctaHref: '/contact?service=transformation',
    accent: false,
  },
  {
    id: 'automation',
    icon: Zap,
    title: 'Business Automation',
    description:
      'INQUIB explores opportunities to reduce repetitive work through practical technology and automation. We identify the processes that consume time and attention, and build solutions that handle them reliably — freeing your team to focus on higher-value work.',
    includes: [
      'Repetitive task automation',
      'Workflow automation',
      'Process optimisation',
      'Information handling improvements',
      'Productivity-focused solutions',
    ],
    cta: 'Explore Automation',
    ctaHref: '/contact?service=automation',
    accent: false,
  },
  {
    id: 'solutions',
    icon: Layers,
    title: 'Digital Business Solutions',
    description:
      'INQUIB develops practical digital solutions that address specific business challenges. We begin by understanding the problem, identifying the right technology, and building a solution that supports the business\'s objectives — without unnecessary complexity.',
    includes: [
      'Tailored to specific business challenges',
      'Problem-first approach',
      'Right-sized technology choices',
      'Scalable from day one',
      'Ongoing support and improvement',
    ],
    cta: 'Discuss Your Requirements',
    ctaHref: '/contact?service=solutions',
    accent: false,
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#0B1F3A] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-[#155EEF]/15 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#00A6FF]/10 rounded-full blur-[80px]" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-services" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-services)" />
          </svg>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#155EEF]/20 rounded-full mb-6">
            <span className="text-[#00A6FF] text-xs font-semibold tracking-widest uppercase">What We Do</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Technology Designed Around{' '}
            <span className="text-[#00A6FF]">Your Business.</span>
          </h1>
          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            Explore practical digital solutions that help businesses establish their presence, improve operations, and move forward with confidence.
          </p>
        </div>
      </section>

      {/* ── SERVICE OVERVIEW GRID ────────────────────────────────── */}
      <section className="bg-[#F4F7FB] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {services.map(({ id, icon: Icon, title }) => (
              <a
                key={id}
                href={`#${id}`}
                className="group flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#155EEF]/30 hover:shadow-sm transition-all duration-200 text-center"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F4F7FB] group-hover:bg-[#155EEF]/10 flex items-center justify-center transition-colors">
                  <Icon size={20} className="text-[#155EEF]" />
                </div>
                <span className="text-xs font-semibold text-[#172033] leading-tight">{title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDIVIDUAL SERVICES ──────────────────────────────────── */}
      <div className="bg-white">
        {services.map(({ id, icon: Icon, title, description, includes, cta, ctaHref, accent }, idx) => (
          <section
            key={id}
            id={id}
            className={`py-20 lg:py-28 ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F7FB]'}`}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${idx % 2 !== 0 ? 'lg:grid-flow-dense' : ''}`}>
                {/* Text side */}
                <div className={idx % 2 !== 0 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#155EEF] flex items-center justify-center">
                      <Icon size={22} className="text-white" />
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-[#155EEF]">
                      Service {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#172033] leading-tight mb-6">
                    {title}
                  </h2>
                  <p className="text-[#667085] leading-relaxed mb-8">{description}</p>
                  <Button href={ctaHref} variant={accent ? 'primary' : 'primary'}>
                    {cta} <ArrowRight size={16} />
                  </Button>
                </div>

                {/* Features side */}
                <div className={idx % 2 !== 0 ? 'lg:col-start-1' : ''}>
                  <div className={`rounded-2xl p-8 ${accent ? 'bg-[#155EEF]' : 'bg-[#F4F7FB] border border-[#E2E8F0]'}`}>
                    <h3 className={`text-sm font-bold uppercase tracking-widest mb-6 ${accent ? 'text-white/60' : 'text-[#667085]'}`}>
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3">
                      {includes.map(item => (
                        <li key={item} className="flex items-center gap-3">
                          <CheckCircle2
                            size={16}
                            className={`shrink-0 ${accent ? 'text-white/80' : 'text-[#155EEF]'}`}
                          />
                          <span className={`text-sm font-medium ${accent ? 'text-white' : 'text-[#172033]'}`}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── WHY INQUIB ───────────────────────────────────────────── */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Why INQUIB"
              title="How We Approach Every Project"
              description="Our process ensures the solution we build actually solves the right problem."
              light
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Understanding First', desc: 'We spend time understanding your business before recommending any technology.' },
              { title: 'Right-Sized Solutions', desc: 'We build what you need — not the most complex or expensive option available.' },
              { title: 'Quality Throughout', desc: 'Clean, maintainable code and thoughtful design in everything we deliver.' },
              { title: 'Long-Term Thinking', desc: 'Solutions built to grow with your business, not just solve today\'s problem.' },
            ].map(({ title, desc }) => (
              <div key={title} className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <div className="w-2 h-2 rounded-full bg-[#00A6FF] mb-4" />
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <CTASection
        eyebrow="Start a Conversation"
        title="Have a Business Challenge in Mind?"
        description="Let's understand your requirements and explore the right digital solution. No obligation — just an honest conversation."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
        secondaryLabel="Learn About INQUIB"
        secondaryHref="/about"
      />
    </>
  )
}
