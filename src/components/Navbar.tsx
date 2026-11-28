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

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-sm border-b border-[#EBEBEB]'
          : 'bg-white/90 backdrop-blur-md'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group" aria-label="INQUIB Home">
          <div className="w-9 h-9 rounded-lg bg-[#0B1F3A] flex items-center justify-center group-hover:bg-[#FF6B35] transition-colors duration-200">
            <span className="text-white font-bold text-sm tracking-tight">IQ</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#0B1F3A]">
            INQUIB
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'text-[#FF6B35]'
                      : 'text-[#0B1F3A] hover:text-[#FF6B35]'
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-[#FF6B35] rounded-full" />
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
            className="px-5 py-2.5 bg-[#FF6B35] text-white text-sm font-bold rounded-full hover:bg-[#e85a26] transition-colors duration-200 shadow-sm shadow-[#FF6B35]/30"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-[#0B1F3A] hover:bg-[#F5F5F7] transition-colors"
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
        } bg-white border-b border-[#EBEBEB]`}
      >
        <ul className="px-6 py-4 flex flex-col gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#FFF0EA] text-[#FF6B35]'
                      : 'text-[#0B1F3A] hover:bg-[#F5F5F7] hover:text-[#FF6B35]'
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
              className="block w-full text-center px-5 py-3 bg-[#FF6B35] text-white text-sm font-bold rounded-full hover:bg-[#e85a26] transition-colors"
            >
              Let&apos;s Talk
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
