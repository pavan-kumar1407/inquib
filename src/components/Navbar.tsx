'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="INQUIB Home">
          <div className="w-9 h-9 rounded-lg bg-[#155EEF] flex items-center justify-center group-hover:bg-[#0B1F3A] transition-colors duration-200">
            <span className="text-white font-bold text-sm tracking-tight">IQ</span>
          </div>
          <span
            className={`text-xl font-bold tracking-tight transition-colors duration-200 ${
              scrolled ? 'text-[#0B1F3A]' : 'text-[#0B1F3A]'
            }`}
          >
            INQUIB
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'text-[#155EEF]'
                      : 'text-[#172033] hover:text-[#155EEF]'
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-[#155EEF] rounded-full" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-[#155EEF] text-white text-sm font-semibold rounded-lg hover:bg-[#0B1F3A] transition-colors duration-200 shadow-sm"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-[#172033] hover:bg-[#F4F7FB] transition-colors"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-white border-b border-[#E2E8F0]`}
      >
        <ul className="px-6 py-4 flex flex-col gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#F4F7FB] text-[#155EEF]'
                      : 'text-[#172033] hover:bg-[#F4F7FB] hover:text-[#155EEF]'
                  }`}
                >
                  {label}
                </Link>
              </li>
            )
          })}
          <li className="pt-2">
            <Link
              href="/contact"
              className="block w-full text-center px-5 py-3 bg-[#155EEF] text-white text-sm font-semibold rounded-lg hover:bg-[#0B1F3A] transition-colors"
            >
              Let&apos;s Talk
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
