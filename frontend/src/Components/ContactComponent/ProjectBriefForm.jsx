import { useRef, useState } from 'react'
import { FiAlertCircle, FiCheckCircle, FiSend } from 'react-icons/fi'
import { contactEngagementScopes, contactServiceOptions } from '../../data/pagesData'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialForm = {
  fullName: '',
  email: '',
  company: '',
  scope: contactEngagementScopes[0].id,
  services: ['svc-pr'],
  brief: '',
}

const ProjectBriefForm = () => {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submittedBrief, setSubmittedBrief] = useState(null)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const briefRef = useRef(null)

  const validateField = (field, value) => {
    const trimmed = String(value ?? '').trim()
    if (field === 'fullName' && trimmed.length < 2) {
      return 'Please enter your full name (at least 2 characters).'
    }
    if (field === 'email' && !EMAIL_PATTERN.test(trimmed)) {
      return 'Please enter a valid work email address (e.g. name@company.com).'
    }
    if (field === 'brief' && trimmed.length < 12) {
      return 'Please share a brief overview of at least 12 characters.'
    }
    return ''
  }

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      const nextErr = validateField(field, value)
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev }
          delete copy[field]
          return copy
        })
      }
    }
  }

  const handleFieldBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const err = validateField(field, formData[field])
    setErrors((prev) => {
      if (!err) {
        const copy = { ...prev }
        delete copy[field]
        return copy
      }
      return { ...prev, [field]: err }
    })
  }

  const toggleService = (serviceId) => {
    setFormData((prev) => {
      const exists = prev.services.includes(serviceId)
      return {
        ...prev,
        services: exists
          ? prev.services.filter((id) => id !== serviceId)
          : [...prev.services, serviceId],
      }
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    for (const field of ['fullName', 'email', 'brief']) {
      const msg = validateField(field, formData[field])
      if (msg) nextErrors[field] = msg
    }

    setErrors(nextErrors)
    setTouched({ fullName: true, email: true, brief: true })

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.brief) briefRef.current?.focus()
      return
    }

    const scopeLabel =
      contactEngagementScopes.find((s) => s.id === formData.scope)?.label ?? formData.scope

    setSubmittedBrief({
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      scope: scopeLabel,
    })
    setFormData(initialForm)
    setTouched({})
  }

  return (
    <section
      id="project-brief-form"
      className="relative overflow-x-clip bg-paper py-16 text-ink lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div className="reveal-from-left rounded-3xl border border-ink/10 bg-white p-7 shadow-sm sm:p-8">
            <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
              Direct Desks
            </p>
            <h2
              id="brief-form-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Tell us what you are building next.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Whether you are planning a category-defining product launch, scaling creator PR, or
              refreshing brand positioning, our leads will tailor the exact team pod for your goals.
            </p>

            <dl className="mt-7 space-y-4 border-t border-ink/10 pt-6 text-sm">
              <div>
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink/55 uppercase">
                  New Business &amp; PR Briefs
                </dt>
                <dd className="mt-1">
                  <a
                    href="mailto:hello@ccwsacademy.com"
                    className="font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    hello@ccwsacademy.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink/55 uppercase">
                  Press &amp; Media Room
                </dt>
                <dd className="mt-1">
                  <a
                    href="mailto:press@ccwsacademy.com"
                    className="font-semibold text-ink underline-offset-4 hover:text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    press@ccwsacademy.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="reveal-from-left rounded-3xl border-2 border-ink bg-mint p-7 text-ink shadow-[8px_8px_0_#0B1936]">
            <p className="text-[11px] font-bold tracking-[0.18em] text-ink/75 uppercase">
              What Happens Next
            </p>
            <ol className="mt-4 space-y-3">
              <li className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white/65 p-3 text-sm font-medium leading-relaxed">
                <span className="font-display font-bold text-brand">01</span>
                <span>Senior strategist reviews your brief within 24 hours.</span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white/65 p-3 text-sm font-medium leading-relaxed">
                <span className="font-display font-bold text-brand">02</span>
                <span>30-minute discovery call to align press &amp; brand scope.</span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white/65 p-3 text-sm font-medium leading-relaxed">
                <span className="font-display font-bold text-brand">03</span>
                <span>Tailored 90-day sprint roadmap &amp; timeline delivered.</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Right: Accessible Brief Form */}
        <div className="reveal-from-right lg:col-span-7">
          <div className="rounded-3xl border border-ink/10 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(11,25,54,0.16)] sm:p-10">
            {submittedBrief && (
              <div
                role="status"
                aria-live="polite"
                className="mb-8 flex items-start gap-3 rounded-2xl border border-brand/30 bg-brand/8 p-5 text-ink"
              >
                <FiCheckCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
                <div className="text-sm leading-relaxed">
                  <p className="font-bold text-ink">
                    Thanks, {submittedBrief.name}! Your brief is ready with our studio desk.
                  </p>
                  <p className="mt-1 text-ink/75">
                    We recorded your <span className="font-semibold">{submittedBrief.scope}</span>{' '}
                    inquiry and will reply at <span className="font-semibold">{submittedBrief.email}</span>.
                  </p>
                </div>
              </div>
            )}

            <form
              aria-labelledby="brief-form-heading"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="brief-full-name"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Full name <span aria-hidden="true" className="text-brand">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="brief-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={formData.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  onBlur={() => handleFieldBlur('fullName')}
                  aria-invalid={Boolean(touched.fullName && errors.fullName)}
                  aria-describedby={errors.fullName ? 'brief-name-error' : undefined}
                  className="min-h-12 w-full rounded-xl border border-ink/25 bg-paper/50 px-4 py-3 text-base text-ink transition-colors focus:border-brand focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                {touched.fullName && errors.fullName && (
                  <p
                    id="brief-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <FiAlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Work Email */}
              <div>
                <label
                  htmlFor="brief-email"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Work email <span aria-hidden="true" className="text-brand">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="brief-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  onBlur={() => handleFieldBlur('email')}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={
                    errors.email ? 'brief-email-help brief-email-error' : 'brief-email-help'
                  }
                  className="min-h-12 w-full rounded-xl border border-ink/25 bg-paper/50 px-4 py-3 text-base text-ink transition-colors focus:border-brand focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                <p id="brief-email-help" className="mt-1 text-xs text-ink/60">
                  Used strictly to send your scope outline.
                </p>
                {touched.email && errors.email && (
                  <p
                    id="brief-email-error"
                    className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <FiAlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Organization */}
              <div>
                <label
                  htmlFor="brief-company"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Brand or organization
                </label>
                <input
                  id="brief-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  enterKeyHint="next"
                  value={formData.company}
                  onChange={(e) => handleFieldChange('company', e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-ink/25 bg-paper/50 px-4 py-3 text-base text-ink transition-colors focus:border-brand focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
              </div>

              {/* 4 Mutually Exclusive Radio Options */}
              <fieldset className="space-y-3">
                <legend className="text-sm font-semibold text-ink">
                  Engagement type
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {contactEngagementScopes.map((scope) => (
                    <div
                      key={scope.id}
                      className="flex min-h-12 items-center gap-3 rounded-xl border border-ink/15 bg-paper/45 px-4 py-2.5"
                    >
                      <input
                        id={`scope-${scope.id}`}
                        name="scope"
                        type="radio"
                        value={scope.id}
                        checked={formData.scope === scope.id}
                        onChange={(e) => handleFieldChange('scope', e.target.value)}
                        className="size-4 accent-brand"
                      />
                      <label
                        htmlFor={`scope-${scope.id}`}
                        className="cursor-pointer text-sm font-medium text-ink"
                      >
                        {scope.label}
                      </label>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Multi-Select Service Interests */}
              <fieldset className="space-y-3">
                <legend className="text-sm font-semibold text-ink">
                  Capabilities needed
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {contactServiceOptions.map((svc) => (
                    <div
                      key={svc.id}
                      className="flex min-h-12 items-center gap-3 rounded-xl border border-ink/15 bg-paper/45 px-4 py-2.5"
                    >
                      <input
                        id={svc.id}
                        name="services"
                        type="checkbox"
                        value={svc.id}
                        checked={formData.services.includes(svc.id)}
                        onChange={() => toggleService(svc.id)}
                        className="size-4 accent-brand"
                      />
                      <label
                        htmlFor={svc.id}
                        className="cursor-pointer text-sm font-medium text-ink"
                      >
                        {svc.label}
                      </label>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Project Overview */}
              <div>
                <label
                  htmlFor="brief-message"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Campaign goals &amp; timeline <span aria-hidden="true" className="text-brand">*</span>
                </label>
                <textarea
                  ref={briefRef}
                  id="brief-message"
                  name="brief"
                  rows={4}
                  required
                  enterKeyHint="send"
                  value={formData.brief}
                  onChange={(e) => handleFieldChange('brief', e.target.value)}
                  onBlur={() => handleFieldBlur('brief')}
                  aria-invalid={Boolean(touched.brief && errors.brief)}
                  aria-describedby={
                    errors.brief ? 'brief-message-help brief-message-error' : 'brief-message-help'
                  }
                  className="w-full rounded-xl border border-ink/25 bg-paper/50 px-4 py-3 text-base text-ink transition-colors focus:border-brand focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                <p id="brief-message-help" className="mt-1 text-xs text-ink/60">
                  Minimum 12 characters. Share target launch window or key markets.
                </p>
                {touched.brief && errors.brief && (
                  <p
                    id="brief-message-error"
                    className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <FiAlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                    <span>{errors.brief}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-3.5 text-sm font-bold tracking-[0.06em] text-paper uppercase transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:w-auto"
              >
                <span>Send Campaign Brief</span>
                <FiSend
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectBriefForm
