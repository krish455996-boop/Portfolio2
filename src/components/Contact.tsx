import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { CONTACT_CONFIG, PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Scroll3DSection } from './Scroll3DSection'
import { SectionHeading } from './SectionHeading'
import { Tilt3DCard } from './Tilt3DCard'

interface FormFields {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedNotice, setSubmittedNotice] = useState<'pending' | 'error' | null>(
    null
  )
  const [copied, setCopied] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!fields.name.trim()) {
      next.name = 'Please enter your name.'
    } else if (fields.name.trim().length < 2) {
      next.name = 'Name must be at least 2 characters.'
    }

    if (!fields.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }

    if (!fields.message.trim()) {
      next.message = 'Please enter a short message.'
    } else if (fields.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.'
    }

    return next
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${fields.name.trim() || 'a Visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\nMessage:\n${fields.message.trim()}`
    )
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedNotice(null)
      return
    }

    // No backend endpoint is configured — be completely transparent instead of faking success.
    if (!CONTACT_CONFIG.formEndpoint) {
      setSubmittedNotice('pending')
      return
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Scroll3DSection id="contact" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect and build something meaningful."
          description="Have a question, project idea, or collaboration in mind? Reach out directly via email or draft your message below."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Primary Email Card */}
            <Tilt3DCard maxTilt={8} className="rounded-3xl">
              <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 dark:text-blue-400">
                <Mail className="h-5 w-5" />
              </div>
              <p className="mt-4 font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1.5 block break-all font-display text-base font-semibold text-slate-900 transition-colors hover:text-blue-600 sm:text-lg dark:text-white dark:hover:text-blue-400"
              >
                {PROFILE.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  id="contact-direct-email-btn"
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Email App</span>
                </a>

                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              </div>
            </Tilt3DCard>

            {/* Location & Social Status Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                <MapPin className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <p className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-col gap-2.5 text-sm">
                  {PROFILE.githubUrl ? (
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-2.5 text-slate-500 dark:text-slate-500">
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub — Profile URL not added yet</span>
                    </div>
                  )}

                  {PROFILE.linkedinUrl ? (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-2.5 text-slate-500 dark:text-slate-500">
                      <LinkedinIcon className="h-4 w-4" />
                      <span>LinkedIn — Profile URL not added yet</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(e) => {
                    setFields((prev) => ({ ...prev, name: e.target.value }))
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                    if (submittedNotice) setSubmittedNotice(null)
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`mt-2 w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 ${
                    errors.name
                      ? 'border-rose-500/70'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => {
                    setFields((prev) => ({ ...prev, email: e.target.value }))
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                    if (submittedNotice) setSubmittedNotice(null)
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`mt-2 w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 ${
                    errors.email
                      ? 'border-rose-500/70'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={(e) => {
                    setFields((prev) => ({ ...prev, message: e.target.value }))
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                    if (submittedNotice) setSubmittedNotice(null)
                  }}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`mt-2 w-full resize-y rounded-xl border bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 ${
                    errors.message
                      ? 'border-rose-500/70'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Transparent pending-backend feedback (NO fake success message!) */}
              {submittedNotice === 'pending' && (
                <div
                  role="status"
                  className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div className="space-y-3">
                      <p className="leading-relaxed">
                        <strong>Inputs validated — backend integration is pending.</strong>{' '}
                        Your message has not been sent automatically yet because no email
                        backend service is configured. You can send it right away using your
                        email app:
                      </p>
                      <a
                        id="contact-mailto-fallback-btn"
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-500">
                  Direct form backend pending · mailto fallback ready.
                </p>
                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/35"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </Scroll3DSection>
  )
}
