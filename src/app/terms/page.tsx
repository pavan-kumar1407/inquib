import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for INQUIB.',
}

export default function TermsPage() {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <span className="text-xs font-bold tracking-widest uppercase text-[#155EEF]">Legal</span>
        <h1 className="text-4xl font-bold text-[#172033] mt-3 mb-8">Terms &amp; Conditions</h1>
        <div className="space-y-6 text-[#667085] leading-relaxed">
          <p>
            By accessing and using the INQUIB website, you accept and agree to be bound by the following terms and conditions.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Use of This Website</h2>
          <p>
            This website is provided for general information about INQUIB and its services. The content is subject to change without notice.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Intellectual Property</h2>
          <p>
            All content on this website, including text, images, and design, is the property of INQUIB and may not be reproduced without permission.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Limitation of Liability</h2>
          <p>
            INQUIB will not be liable for any damages arising from the use of, or inability to use, this website or its content.
          </p>
          <h2 className="text-xl font-bold text-[#172033] mt-8 mb-3">Contact</h2>
          <p>
            For any questions, please{' '}
            <Link href="/contact" className="text-[#155EEF] hover:underline">contact us</Link>.
          </p>
          <p className="text-sm text-[#9CA3AF] mt-10">
            This is a placeholder — replace with a legally reviewed document before launch.
          </p>
        </div>
      </div>
    </div>
  )
}
