import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { agencyWings } from '../../data/homeData'
import { serviceWingDetails } from '../../data/pagesData'

const ServiceDetailView = ({ slug }) => {
  const wingIndex = agencyWings.findIndex((item) => item.slug === slug)
  const wing = wingIndex >= 0 ? agencyWings[wingIndex] : null
  const detail = wing ? serviceWingDetails[wing.slug] : null

  if (!wing || !detail) {
    return (
      <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
        <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
          Service Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Let&apos;s explore our six{' '}
          <em className="italic text-brand">core capabilities.</em>
        </h1>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition-colors hover:bg-brand"
        >
          <FiArrowLeft aria-hidden="true" className="size-4" />
          <span>Back to Services</span>
        </Link>
      </section>
    )
  }

  const prevWing = agencyWings[(wingIndex - 1 + agencyWings.length) % agencyWings.length]
  const nextWing = agencyWings[(wingIndex + 1) % agencyWings.length]

  return (
    <article key={wing.slug} className="relative overflow-x-clip bg-paper text-ink">
      {/* 1. Minimal Editorial Hero */}
      <section className="relative overflow-hidden bg-paper pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-grid-light absolute inset-0 opacity-65" />
          <div className="bg-drift-slow absolute -top-24 -right-24 size-96 rounded-full bg-mint/20 blur-3xl" />
          <div className="bg-drift-reverse absolute -bottom-24 -left-24 size-80 rounded-full bg-brand/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          {/* Top Breadcrumb + Sibling Quick Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-ink/75 uppercase transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <FiArrowLeft
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none"
              />
              <span>All 06 Services</span>
            </Link>

            <div className="flex flex-wrap items-center gap-1.5">
              {agencyWings.map((item) => {
                const isCurrent = item.slug === wing.slug
                return (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors ${
                      isCurrent
                        ? 'bg-brand text-white'
                        : 'border border-ink/12 bg-white text-ink/65 hover:border-brand/40 hover:text-brand'
                    }`}
                  >
                    {item.index}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-ink uppercase">
                  <span>{wing.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{wing.tag}</span>
                </span>
                <span className="text-[11px] font-bold tracking-[0.16em] text-brand uppercase">
                  {detail.cadence}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[4rem]">
                {wing.name}
              </h1>

              <p className="mt-4 max-w-2xl font-display text-xl leading-snug font-medium text-brand sm:text-2xl">
                {detail.headline}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-[1.75] text-ink/75 sm:text-base">
                {wing.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-paper uppercase transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span>Start This Scope</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span>View Related Work</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Clean Minimal Photography Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="group relative overflow-hidden rounded-3xl border border-ink/12 bg-ink shadow-[0_24px_54px_-22px_rgba(11,25,54,0.28)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={wing.image}
                    alt={wing.alt}
                    fetchPriority="high"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
                />
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-3xl leading-none font-bold text-mint sm:text-4xl">
                      {detail.heroStat}
                    </p>
                    <p className="mt-1.5 text-[11px] font-semibold tracking-[0.14em] text-paper/85 uppercase">
                      {detail.heroStatLabel}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-ink/50 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-paper uppercase backdrop-blur-sm">
                    Wing {wing.index}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Key Deliverables Matrix */}
      <section
        aria-labelledby="detail-deliverables-heading"
        className="border-y border-ink/10 bg-white py-20 text-ink lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-brand uppercase">
                What You Get
              </p>
              <h2
                id="detail-deliverables-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Core deliverables inside{' '}
                <em className="italic text-[#C85600]">{wing.name}.</em>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {detail.idealFor.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-paper px-3.5 py-1.5 text-[11px] font-semibold text-ink/80"
                >
                  <FiCheck aria-hidden="true" className="size-3 text-brand" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-3xl border border-ink/12 bg-ink/12 sm:grid-cols-2">
            {detail.deliverables.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-white p-7 transition-colors duration-300 hover:bg-paper/75 sm:p-9"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl font-light text-ink/30 transition-colors group-hover:text-mint">
                    0{idx + 1}
                  </span>
                  <span className="size-2 rounded-full bg-brand transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-brand">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{item.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Three-Step Execution + Proof Card */}
      <section className="relative overflow-hidden bg-ink py-20 text-paper lg:py-24">
        <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold tracking-[0.22em] text-mint uppercase">
                How We Run It
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three focused steps from brief to{' '}
                <em className="italic text-mint">momentum.</em>
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {detail.workflow.map((stage, idx) => (
                  <motion.article
                    key={stage.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-mint/60"
                  >
                    <p className="font-display text-2xl font-bold text-mint">{stage.step}</p>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-paper/75">{stage.summary}</p>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Proof Spotlight */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-mint p-7 text-ink lg:col-span-4 lg:p-8"
            >
              <p className="text-[11px] font-bold tracking-[0.18em] text-ink/75 uppercase">
                Verified Wing Outcome
              </p>
              <p className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">
                {detail.caseProof.metric}
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
                {detail.caseProof.client}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/85">
                {detail.caseProof.summary}
              </p>
              <Link
                to="/work"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-ink uppercase underline decoration-ink/40 underline-offset-4 transition-colors hover:text-brand"
              >
                <span>See Case Archive</span>
                <FiArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* 4. Prev / Next Wing Switcher */}
      <section aria-label="Adjacent services navigation" className="border-b border-ink/10 bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-ink/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Link
            to={`/services/${prevWing.slug}`}
            className="group flex items-center justify-between gap-4 px-5 py-8 transition-colors hover:bg-paper sm:px-8"
          >
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-ink/55 uppercase">
                ← Previous Wing ({prevWing.index})
              </p>
              <p className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-brand sm:text-2xl">
                {prevWing.name}
              </p>
            </div>
            <FiArrowLeft
              aria-hidden="true"
              className="size-5 shrink-0 text-ink/40 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-brand motion-reduce:transition-none"
            />
          </Link>

          <Link
            to={`/services/${nextWing.slug}`}
            className="group flex items-center justify-between gap-4 px-5 py-8 text-right transition-colors hover:bg-paper sm:px-8"
          >
            <FiArrowRight
              aria-hidden="true"
              className="size-5 shrink-0 text-ink/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand motion-reduce:transition-none"
            />
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-ink/55 uppercase">
                Next Wing ({nextWing.index}) →
              </p>
              <p className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-brand sm:text-2xl">
                {nextWing.name}
              </p>
            </div>
          </Link>
        </div>
      </section>
    </article>
  )
}

export default ServiceDetailView
