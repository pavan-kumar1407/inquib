import Link from 'next/link'
import { Globe, Send, Link2, Mail } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

const serviceLinks = [
  { href: '/services#website', label: 'Website Development' },
  { href: '/services#software', label: 'Custom Software' },
  { href: '/services#transformation', label: 'Digital Transformation' },
  { href: '/services#automation', label: 'Business Automation' },
  { href: '/services#solutions', label: 'Digital Solutions' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#155EEF] flex items-center justify-center">
                <span className="text-white font-bold text-sm">IQ</span>
              </div>
              <span className="text-xl font-bold tracking-tight">INQUIB</span>
            </Link>
            <p className="text-[#00A6FF] text-sm font-medium mb-3">
              Innovation Without Boundaries.
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Transforming ideas into meaningful digital solutions through innovation, technology, and practical business thinking.
            </p>
            {/* Social icons — placeholders; replace href with actual URLs */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Globe, label: 'Website', href: '#' },
                { icon: Send, label: 'Social', href: '#' },
                { icon: Link2, label: 'Portfolio', href: '#' },
                { icon: Mail, label: 'Email', href: '/contact' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#155EEF] transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">
              Get In Touch
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Have a project in mind? Let&apos;s start a conversation about how technology can help your business move forward.
            </p>
            <Link
              href="/contact"
              className="inline-block px-5 py-2.5 bg-[#155EEF] text-white text-sm font-semibold rounded-lg hover:bg-[#00A6FF] transition-colors duration-200"
            >
              Start a Project
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© 2026 INQUIB. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
