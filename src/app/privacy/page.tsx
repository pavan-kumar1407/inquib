import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for INQUIB — how we handle your information.',
}

export default function PrivacyPage() {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <span className="text-xs font-bold tracking-widest uppercase text-[#155EEF]">Legal</span>
        <h1 className="text-4xl font-bold text-[#172033] mt-3 mb-8">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none space-y-6 text-[#667085] leading-relaxed">
          <p>
            This Privacy Policy explains how INQUIB collects, uses, and protects any information you provide when using this website.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Information We Collect</h2>
          <p>
            We collect information you voluntarily submit through our contact form, including your name, email address, phone number, business name, and project description.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">How We Use Your Information</h2>
          <p>
            Information submitted through our contact form is used solely to respond to your enquiry. We do not sell, trade, or share your personal information with third parties except as necessary to operate our services.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Cookies</h2>
          <p>
            This website may use essential cookies to ensure it functions correctly. We do not use tracking or advertising cookies.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Contact</h2>
          <p>
            For any questions about this Privacy Policy, please{' '}
            <Link href="/contact" className="text-[#155EEF] hover:underline">contact us</Link>.
          </p>
          <p className="text-sm text-[#9CA3AF] mt-10">
            This policy was last updated in November 2026. It is a placeholder — replace it with a legally reviewed policy before launch.
          </p>
        </div>
      </div>
    </div>
  )
}
