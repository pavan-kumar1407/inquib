'use client'

import { useState } from 'react'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  fullName: string
  businessName: string
  email: string
  phone: string
  service: string
  description: string
}

interface FormErrors {
  fullName?: string
  email?: string
  service?: string
  description?: string
}

const serviceOptions = [
  { value: '', label: 'Select a service...' },
  { value: 'website', label: 'Website Development' },
  { value: 'software', label: 'Custom Software Development' },
  { value: 'transformation', label: 'Digital Transformation' },
  { value: 'automation', label: 'Business Automation' },
  { value: 'solutions', label: 'Digital Business Solutions' },
  { value: 'other', label: 'Other / Not Sure Yet' },
]

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!data.service) errors.service = 'Please select a service.'
  if (!data.description.trim()) {
    errors.description = 'Please provide a brief description of your project.'
  } else if (data.description.trim().length < 20) {
    errors.description = 'Please provide a little more detail (at least 20 characters).'
  }
  return errors
}

const inputBase =
  'w-full px-4 py-3 rounded-xl border text-sm text-[#172033] placeholder-[#9CA3AF] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF]/30 focus:border-[#155EEF]'
const inputNormal = 'border-[#E2E8F0] bg-[#F4F7FB]'
const inputError = 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-400'

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    service: '',
    description: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [state, setState] = useState<FormState>('idle')

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (touched[name]) {
      // Re-validate this field
      const updated = { ...form, [name]: value }
      const newErrors = validate(updated)
      setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }))
    }
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const newErrors = validate(form)
    setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Mark all fields as touched
    setTouched({ fullName: true, email: true, service: true, description: true })
    const newErrors = validate(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setState('loading')

    // Simulate API call — replace with actual email service integration
    // e.g. POST to /api/contact or a service like Resend / EmailJS
    try {
      await new Promise(res => setTimeout(res, 1500))
      // In production, replace the above with:
      // const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form), headers: { 'Content-Type': 'application/json' } })
      // if (!res.ok) throw new Error()
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle2 size={32} className="text-green-500" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#172033] mb-2">Message Sent</h3>
          <p className="text-[#667085] text-sm leading-relaxed max-w-sm">
            Thank you for getting in touch. We aim to respond within one business day.
          </p>
        </div>
        <button
          onClick={() => {
            setState('idle')
            setForm({ fullName: '', businessName: '', email: '', phone: '', service: '', description: '' })
            setTouched({})
            setErrors({})
          }}
          className="text-sm text-[#155EEF] hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Row 1: name + business */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5" htmlFor="fullName">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            value={form.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`${inputBase} ${errors.fullName && touched.fullName ? inputError : inputNormal}`}
          />
          {errors.fullName && touched.fullName && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle size={11} /> {errors.fullName}
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5" htmlFor="businessName">
            Business Name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Acme Ltd (optional)"
            value={form.businessName}
            onChange={handleChange}
            className={`${inputBase} ${inputNormal}`}
          />
        </div>
      </div>

      {/* Row 2: email + phone */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5" htmlFor="email">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@example.com"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`${inputBase} ${errors.email && touched.email ? inputError : inputNormal}`}
          />
          {errors.email && touched.email && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle size={11} /> {errors.email}
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#172033] mb-1.5" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+44 7700 000000 (optional)"
            value={form.phone}
            onChange={handleChange}
            className={`${inputBase} ${inputNormal}`}
          />
        </div>
      </div>

      {/* Service */}
      <div>
        <label className="block text-xs font-semibold text-[#172033] mb-1.5" htmlFor="service">
          Service Required <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`${inputBase} ${errors.service && touched.service ? inputError : inputNormal}`}
        >
          {serviceOptions.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        {errors.service && touched.service && (
          <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle size={11} /> {errors.service}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-semibold text-[#172033] mb-1.5" htmlFor="description">
          Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          placeholder="Tell us about your project, challenge, or idea. The more context you can share, the better we can understand how to help."
          value={form.description}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`${inputBase} resize-none ${errors.description && touched.description ? inputError : inputNormal}`}
        />
        <div className="flex items-start justify-between mt-1.5">
          {errors.description && touched.description ? (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle size={11} /> {errors.description}
            </p>
          ) : (
            <span />
          )}
          <span className="text-xs text-[#9CA3AF] ml-auto">
            {form.description.length} chars
          </span>
        </div>
      </div>

      {/* Error banner */}
      {state === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
          <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-700">Something went wrong</p>
            <p className="text-xs text-red-500 mt-0.5">
              We couldn&apos;t send your message. Please try again or email us directly.
            </p>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={state === 'loading'}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#155EEF] text-white text-sm font-semibold rounded-xl hover:bg-[#0B1F3A] transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
      >
        {state === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          'Send Message'
        )}
      </button>

      <p className="text-xs text-[#9CA3AF] text-center">
        Fields marked <span className="text-red-500">*</span> are required. We will never share your information.
      </p>
    </form>
  )
}
