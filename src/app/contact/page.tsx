import type { Metadata } from 'next'
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: "Contact INQUIB — Let's Start a Conversation",
  description:
    "Have an idea, a business challenge, or a digital project in mind? Contact INQUIB and let's explore how technology can help you move forward.",
  openGraph: {
    title: "Contact INQUIB — Let's Start a Conversation",
    description: 'Get in touch with INQUIB to discuss your digital project or business challenge.',
  },
}

const contactDetails = [
  {
    icon: Mail, label: 'Email', value: 'hello@inquib.com',
    note: 'Replace with your actual email address', href: 'mailto:hello@inquib.com',
  },
  {
    icon: Phone, label: 'Phone', value: '+44 000 000 0000',
    note: 'Replace with your actual phone number', href: 'tel:+440000000000',
  },
  {
    icon: MapPin, label: 'Location', value: 'United Kingdom',
    note: 'Replace with your actual address', href: null,
  },
]

export default function ContactPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#0B1F3A] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#FF6B35]/10 rounded-full blur-[120px]" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-contact" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-contact)" />
          </svg>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
            <MessageSquare size={14} className="text-[#FF6B35]" />
            <span className="text-[#FF6B35] text-xs font-semibold tracking-widest uppercase">
              Get In Touch
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Let&apos;s Start a{' '}
            <span className="text-[#FF6B35]">Conversation.</span>
          </h1>
          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            Have an idea, a business challenge, or a digital project in mind? We&apos;d love to understand what you&apos;re working on.
          </p>
        </div>
      </section>

      {/* ── CONTACT SECTION ──────────────────────────────────────── */}
      <section className="bg-[#F5F5F7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="inline-block text-sm font-semibold text-[#FF6B35] tracking-wide mb-3">
                Contact Information
              </span>
              <h2 className="text-3xl font-extrabold text-[#0B1F3A] leading-tight mb-4">
                Your Next Idea Could Start Here.
              </h2>
              <p className="text-[#667085] leading-relaxed">
                Tell us what you want to build. Let&apos;s explore how technology can help bring it to life.
              </p>
            </div>

            <div className="space-y-3">
              {contactDetails.map(({ icon: Icon, label, value, note, href }) => (
                <div key={label} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-[#EBEBEB]">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0EA] flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#FF6B35]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#667085] uppercase tracking-wider mb-1">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-medium text-[#0B1F3A] hover:text-[#FF6B35] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-[#0B1F3A]">{value}</p>
                    )}
                    <p className="text-xs text-[#667085] mt-0.5 italic">{note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-[#FF6B35]/5 rounded-2xl border border-[#FF6B35]/20">
              <p className="text-sm text-[#0B1F3A] font-semibold mb-1">Response Time</p>
              <p className="text-sm text-[#667085]">
                We aim to respond to all enquiries within one business day.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-[#EBEBEB] p-8 md:p-10 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0B1F3A] mb-2">Send a Message</h3>
              <p className="text-sm text-[#667085] mb-8">
                Fill in the form below and we&apos;ll be in touch to discuss your requirements.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
