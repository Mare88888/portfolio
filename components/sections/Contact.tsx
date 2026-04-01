'use client'

import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'
import { Github, Linkedin, Mail, Send, CheckCircle2, AlertCircle, MapPin, Clock } from 'lucide-react'

/* ─── Contact links ──────────────────────────────────────────────────── */
const contactLinks = [
  {
    label: 'Email',
    value: 'marko.lempl4@gmail.com', // Update with your actual email
    href: 'mailto:marko.lempl4@gmail.com',
    icon: Mail,
    color: '#22D3EE',
  },
  {
    label: 'GitHub',
    value: 'github.com/Mare88888', // Update with your actual GitHub
    href: 'https://github.com/Mare88888',
    icon: Github,
    color: '#E6EDF3',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/marko-lempl-067891ab', // Updated with your actual LinkedIn
    href: 'https://www.linkedin.com/in/marko-lempl-067891ab/',
    icon: Linkedin,
    color: '#0A66C2',
  },
]

/* ─── Form state type ────────────────────────────────────────────────── */
type FormState = 'idle' | 'submitting' | 'success' | 'error'

/* ─── Contact Section ────────────────────────────────────────────────── */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<typeof form>>({})
  const [formState, setFormState] = useState<FormState>('idle')

  /* Validation */
  const validate = () => {
    const newErrors: Partial<typeof form> = {}

    if (!form.name.trim()) newErrors.name = 'Name is required'
    else if (form.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters'

    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Please enter a valid email address'

    if (!form.message.trim()) newErrors.message = 'Message is required'
    else if (form.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /* Submit handler
   *
   * For production: replace the mailto fallback with a real endpoint.
   * Options: Formspree (https://formspree.io), Resend, or a Next.js API route.
   * The form is intentionally wired to open a mailto: link as a reliable
   * no-backend fallback — the user can upgrade this anytime.
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setFormState('submitting')

    try {
      // ── Simulated submission delay ──
      // Replace this block with your actual form submission logic:
      //
      //   const res = await fetch('/api/contact', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify(form),
      //   })
      //   if (!res.ok) throw new Error()
      //
      await new Promise((resolve) => setTimeout(resolve, 1200))

      // Open mailto as reliable fallback
      const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`)
      const body = encodeURIComponent(`Hi Marko,\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`)
      window.open(`mailto:marko.lempl4@gmail.com?subject=${subject}&body=${body}`, '_blank')

      setFormState('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setFormState('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear error on change
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <SectionHeader
            label="06 // Contact"
            title="Let's Work Together"
            subtitle="Open to international remote roles and relocation opportunities. If you have a project or position in mind — reach out."
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-12">

          {/* ── Left: Contact info ─────────────────────────────────── */}
          <AnimatedSection direction="left" className="space-y-5">

            {/* Location & timezone */}
            <div className="glass-card rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-slate-200 font-medium text-sm">Location</p>
                  <p className="text-slate-500 text-xs">Maribor area, Slovenia (CET / UTC+1)</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Clock size={14} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-slate-200 font-medium text-sm">Response Time</p>
                  <p className="text-slate-500 text-xs">Typically within 1–2 business days</p>
                </div>
              </div>
            </div>

            {/* Contact links */}
            <ul className="space-y-3" role="list" aria-label="Contact links">
              {contactLinks.map(({ label, value, href, icon: Icon, color }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="glass-card flex items-center gap-4 p-4 rounded-xl group"
                    aria-label={`${label}: ${value}`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110"
                      style={{
                        background: `${color}14`,
                        border: `1px solid ${color}20`,
                      }}
                    >
                      <Icon size={16} style={{ color }} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-600 mb-0.5">{label}</p>
                      <p className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors truncate">
                        {value}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {/* Availability banner */}
            <div
              className="rounded-xl p-4 border border-emerald-400/20"
              style={{ background: 'rgba(52,211,153,0.05)' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
                <p className="text-emerald-400 text-sm font-medium">
                  Currently available for new opportunities
                </p>
              </div>
              <p className="mt-1.5 ml-[18px] text-slate-500 text-xs leading-relaxed">
                Looking for international remote roles or relocation-friendly positions. Open to full-time, contract, and freelance work.
              </p>
            </div>
          </AnimatedSection>

          {/* ── Right: Contact form ─────────────────────────────────── */}
          <AnimatedSection direction="right" delay={0.1}>
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {/* ── Success state ──────────────────────────────── */}
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center mb-5">
                      <CheckCircle2 size={28} className="text-emerald-400" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-white text-xl mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-slate-400 text-sm max-w-xs leading-relaxed mb-6">
                      Your email client should have opened. I&apos;ll get back to you within 1–2 business days.
                    </p>
                    <button
                      onClick={() => setFormState('idle')}
                      className="text-sm text-accent hover:text-cyan-300 transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  /* ── Contact form ──────────────────────────────── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Contact form"
                    className="space-y-5"
                  >
                    {/* Error banner */}
                    <AnimatePresence>
                      {formState === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400 text-sm"
                          role="alert"
                        >
                          <AlertCircle size={15} aria-hidden="true" />
                          Something went wrong. Please try again or email directly.
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                      >
                        Name <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`form-input ${errors.name ? 'border-red-400/50 focus:border-red-400/70' : ''}`}
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                          role="alert"
                        >
                          <AlertCircle size={11} aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                      >
                        Email <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={`form-input ${errors.email ? 'border-red-400/50 focus:border-red-400/70' : ''}`}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                          role="alert"
                        >
                          <AlertCircle size={11} aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                      >
                        Message <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about the role or project you have in mind..."
                        className={`form-input resize-none ${errors.message ? 'border-red-400/50 focus:border-red-400/70' : ''}`}
                        aria-required="true"
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p
                          id="message-error"
                          className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                          role="alert"
                        >
                          <AlertCircle size={11} aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="w-full inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-accent text-dark-bg font-semibold text-sm hover:bg-cyan-300 active:scale-[0.98] transition-all duration-200 shadow-glow-sm hover:shadow-glow-md disabled:opacity-60 disabled:cursor-not-allowed btn-shimmer"
                      aria-live="polite"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <svg
                            className="animate-spin w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12" cy="12" r="10"
                              stroke="currentColor" strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={15} aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <p className="text-slate-700 text-xs text-center">
                      Your info is never stored or shared. Direct email:{' '}
                      <a
                        href="mailto:marko.lempl4@gmail.com"
                        className="text-slate-500 hover:text-accent transition-colors"
                      >
                        marko.lempl4@gmail.com
                      </a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
