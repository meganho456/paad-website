'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react'

const carriers = [
  'Delta Dental',
  'Cigna',
  'Aetna',
  'MetLife',
  'Guardian',
  'UnitedHealthcare',
  'Principal',
  'Humana',
]

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function PpoDentistPage() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    carrier: '',
    preferredDay: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    try {
      const res = await fetch('https://formspree.io/f/xaqvkyro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          'Campaign': 'PPO Mountain View Palo Alto transition',
          'Name': form.name,
          'Phone': form.phone,
          'Email': form.email,
          'PPO Carrier': form.carrier,
          'Preferred Day': form.preferredDay,
          'Message': form.message,
        }),
      })
      setFormState(res.ok ? 'success' : 'error')
    } catch {
      setFormState('error')
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream-50 text-navy-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all'
  const labelClass =
    'block text-xs font-semibold text-navy-800 uppercase tracking-wider mb-1.5'

  return (
    <>
      <section className="relative pt-40 pb-28 overflow-hidden hero-grid" style={{ background: '#083B3E' }}>
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #2B6AA3, transparent)' }}
        />
        <div className="max-w-5xl mx-auto px-6 text-center relative">
          <p className="section-label mb-5">Now Welcoming New PPO Patients</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Looking for a New PPO Dentist
            <br />
            <span className="gold-text italic">Near San Antonio Center?</span>
          </h1>
          <p className="text-white/70 text-xl leading-relaxed max-w-3xl mx-auto mb-6">
            Palo Alto Advanced Dentists is on El Camino Real at the Palo Alto /
            Mountain View border — established doctors, PPO coverage verified
            before treatment, and appointments Monday through Saturday.
          </p>
          <p className="text-white font-semibold mb-10">
            PPO insurance accepted: Delta Dental, Cigna, MetLife, Aetna,
            Guardian &amp; more
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#insurance-check" className="btn-gold inline-flex items-center gap-2">
              Check My PPO Coverage <ArrowRight className="w-4 h-4" />
            </a>
            <a href="tel:6503244900" className="btn-ghost-white inline-flex items-center gap-2">
              <Phone className="w-4 h-4" /> (650) 324-4900
            </a>
          </div>
          <p className="text-white/55 text-sm mt-6">
            Prefer to text? Text us at (650) 334-0799
          </p>
        </div>
      </section>

      <section className="bg-cream-50 section-py">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: ShieldCheck,
                title: 'PPO benefits verified first',
                body: 'Tell us your PPO carrier and our team will verify your benefits before your appointment, with a clear breakdown of estimated costs.',
              },
              {
                icon: CalendarCheck,
                title: 'Saturday appointments',
                body: 'We are open Monday–Saturday, 9:00 am–6:00 pm, so a first visit does not have to wait for a weekday opening.',
              },
              {
                icon: FileCheck2,
                title: 'Easy records transfer',
                body: 'Switching from another Mountain View or Palo Alto office? We help request your X-rays and charts so your care continues without starting over.',
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-white rounded-3xl border border-cream-300 shadow-sm p-8">
                <Icon className="w-8 h-8 text-brand-500 mb-4" />
                <h2 className="font-serif text-2xl font-bold text-navy-900 mb-3">{title}</h2>
                <p className="text-navy-700/65 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                Switching Dentists?
              </p>
              <h2 className="section-heading text-navy-900 mb-5">
                Continuity of Care,
                <br />
                <span className="gold-text italic">Without Starting Over</span>
              </h2>
              <p className="text-navy-700/65 leading-relaxed mb-8">
                If your dental office has closed, moved, or changed hands, you
                do not have to guess who you will see next. Meet our doctors,
                check your PPO coverage, and let us handle the records request.
              </p>
              <ol className="space-y-5 mb-10">
                {[
                  ['1. Book', 'Request an appointment online, call (650) 324-4900, or text (650) 334-0799.'],
                  ['2. Authorize', 'Sign a short records-release form for your previous office.'],
                  ['3. We request your records', 'Our front desk requests your X-rays and charts for your first visit.'],
                ].map(([title, body]) => (
                  <li key={title} className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-900">{title}</p>
                      <p className="text-navy-700/65">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="bg-white rounded-3xl border border-cream-300 shadow-sm p-8 space-y-4">
                <p className="flex gap-3 text-navy-900">
                  <MapPin className="w-5 h-5 text-brand-500 shrink-0" />
                  4191 El Camino Real, Palo Alto, CA 94306
                </p>
                <p className="flex gap-3 text-navy-900">
                  <Clock className="w-5 h-5 text-brand-500 shrink-0" />
                  Monday–Saturday, 9:00 am–6:00 pm
                </p>
                <Link href="/doctors" className="inline-flex items-center gap-2 text-brand-600 font-semibold">
                  Meet our doctors <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div id="insurance-check" className="bg-white rounded-3xl border border-cream-300 shadow-sm p-8 md:p-10 scroll-mt-32">
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-2">
                Check My PPO Coverage
              </h2>
              <p className="text-navy-700/60 text-sm mb-8">
                Tell us your carrier and preferred day. We will confirm your
                coverage and appointment options before treatment.
              </p>

              {formState === 'success' ? (
                <div className="text-center py-14">
                  <CheckCircle2 className="w-14 h-14 text-brand-500 mx-auto mb-5" />
                  <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">
                    Request Received
                  </h3>
                  <p className="text-navy-700/65">
                    Thank you. Our team will contact you to verify your PPO
                    coverage and confirm an appointment.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className={labelClass}>Name *</label>
                    <input name="name" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Jane Smith" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Phone *</label>
                      <input name="phone" type="tel" required value={form.phone} onChange={handleChange} className={inputClass} placeholder="(650) 555-0100" />
                    </div>
                    <div>
                      <label className={labelClass}>Email *</label>
                      <input name="email" type="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="jane@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>PPO Carrier *</label>
                    <select name="carrier" required value={form.carrier} onChange={handleChange} className={inputClass}>
                      <option value="">Select your PPO carrier…</option>
                      {carriers.map((carrier) => (
                        <option key={carrier} value={carrier}>{carrier}</option>
                      ))}
                      <option value="Other PPO">Other PPO</option>
                      <option value="Not sure">Not sure — please help me check</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Day</label>
                    <select name="preferredDay" value={form.preferredDay} onChange={handleChange} className={inputClass}>
                      <option value="">Any day works</option>
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                        <option key={day} value={day}>{day}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Anything we should know?</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                      placeholder="For example: switching from a Mountain View office and need my X-rays transferred."
                    />
                  </div>
                  <p className="text-navy-700/45 text-xs">
                    Please do not include your member ID or other sensitive
                    information in this form. We will collect what is needed
                    securely when we contact you.
                  </p>
                  {formState === 'error' && (
                    <p className="text-red-600 text-sm text-center">
                      Something went wrong. Please call us at (650) 324-4900.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="btn-gold w-full text-base py-4 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {formState === 'submitting' ? 'Sending…' : 'Verify My PPO Coverage'}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-16 bg-white rounded-3xl border border-cream-300 shadow-sm p-8 md:p-10">
            <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4">
              PPO Plans We Work With
            </h2>
            <div className="flex flex-wrap gap-3 mb-6">
              {carriers.map((carrier) => (
                <span key={carrier} className="px-4 py-2 rounded-full bg-cream-50 border border-cream-300 text-navy-900 font-medium">
                  {carrier}
                </span>
              ))}
            </div>
            <p className="text-navy-700/60 text-sm leading-relaxed">
              Coverage and network status vary by specific plan. Our team
              verifies your exact benefits and estimated costs before
              treatment, so there are no surprises about what your plan covers.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
