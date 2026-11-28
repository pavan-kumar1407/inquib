import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://inquib.com'),
  title: {
    default: 'INQUIB — Innovation Without Boundaries',
    template: '%s | INQUIB',
  },
  description:
    'INQUIB helps businesses transform their ideas, challenges, and goals into practical digital solutions — from websites to custom software and digital transformation.',
  keywords: [
    'INQUIB',
    'digital solutions',
    'website development',
    'custom software',
    'digital transformation',
    'business automation',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://inquib.com',
    siteName: 'INQUIB',
    title: 'INQUIB — Innovation Without Boundaries',
    description:
      'Transforming ideas into meaningful digital solutions through innovation, technology, and practical business thinking.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'INQUIB' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INQUIB — Innovation Without Boundaries',
    description: 'Transforming ideas into meaningful digital solutions.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
