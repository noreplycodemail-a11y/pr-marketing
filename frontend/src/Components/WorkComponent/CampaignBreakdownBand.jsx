import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { workCampaignBreakdowns } from '../../data/pagesData'

const CampaignBreakdownBand = () => {
  const [selectedId, setSelectedId] = useState(workCampaignBreakdowns[0].id)
  const activeItem =
    workCampaignBreakdowns.find((item) => item.id === selectedId) || workCampaignBreakdowns[0]

  return (
    <section
      aria-labelledby="campaign-breakdown-heading"
      className="relative overflow-hidden border-b border-ink/10 bg-paper py-20 text-ink lg:py-28"
    >
      <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-brand uppercase">
              Anatomy of a Win
            </p>
            <h2
              id="campaign-breakdown-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Inside the strategy behind{' '}
              <em className="italic text-[#C85600]">our flagship launches.</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select campaign breakdown"
            className="flex flex-wrap gap-2"
          >
            {workCampaignBreakdowns.map((item) => {
              const isSelected = item.id === activeItem.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative cursor-pointer rounded-full border px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isSelected
                      ? 'border-ink text-paper'
                      : 'border-ink/15 bg-white text-ink/75 hover:border-brand/50 hover:text-brand'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-breakdown-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{item.client}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-stretch gap-8 lg:grid-cols-12"
          >
            {/* Left Visual Card */}
            <div className="group relative min-h-[20rem] overflow-hidden rounded-3xl border border-ink/10 bg-ink lg:col-span-5">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent"
              />
              <div className="absolute top-5 right-5 left-5 flex items-center justify-between gap-2">
                <span className="rounded-full bg-paper/95 px-3.5 py-1 text-[10px] font-bold tracking-[0.15em] text-ink uppercase">
                  {activeItem.timeframe}
                </span>
                <span className="rounded-full bg-mint px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] text-ink uppercase">
                  {activeItem.metric}
                </span>
              </div>
              <div className="absolute right-6 bottom-6 left-6">
                <p className="text-[11px] font-bold tracking-[0.18em] text-mint uppercase">
                  {activeItem.tag}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeItem.client}
                </h3>
              </div>
            </div>

            {/* Right 3-Step Narrative Breakdown */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="grid gap-4">
                <article className="rounded-2xl border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-ink/25">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-ink/55 uppercase">
                    01 · The Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-ink sm:text-base">
                    {activeItem.challenge}
                  </p>
                </article>

                <article className="rounded-2xl border border-brand/20 bg-brand p-6 text-white">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#FFE0BA] uppercase">
                    02 · Creative &amp; PR Move
                  </p>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-white/95 sm:text-base">
                    {activeItem.strategy}
                  </p>
                </article>

                <article className="rounded-2xl border border-ink/15 bg-mint p-6 text-ink">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-ink/75 uppercase">
                    03 · Verified Outcome
                  </p>
                  <p className="mt-2 font-display text-base leading-snug font-bold text-ink sm:text-lg">
                    {activeItem.outcome}
                  </p>
                </article>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs font-semibold tracking-[0.1em] text-ink/55 uppercase">
                  Audited PR, Creator &amp; Search Lift
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-brand uppercase transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span>Request Full Deck</span>
                  <FiArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default CampaignBreakdownBand
