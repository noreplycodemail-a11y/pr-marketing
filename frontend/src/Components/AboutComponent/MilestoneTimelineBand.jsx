import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { aboutMilestones } from '../../data/pagesData'

const MilestoneTimelineBand = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = aboutMilestones[activeIndex]
  const progressRatio = activeIndex / Math.max(1, aboutMilestones.length - 1)

  return (
    <section
      aria-labelledby="about-timeline-heading"
      className="relative overflow-hidden bg-paper py-20 text-ink lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-drift-slow absolute -top-24 left-[8%] size-72 rounded-full bg-mint/25 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-24 right-[10%] size-80 rounded-full bg-brand/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
            Studio Evolution
          </p>
          <h2
            id="about-timeline-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Built step by step with{' '}
            <em className="italic text-[#C85600]">curiosity &amp; craft.</em>
          </h2>
        </motion.div>

        {/* Interactive Animated Year Progress Track */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute top-5 right-8 left-8 hidden h-[2px] bg-ink/12 sm:block"
          >
            <motion.div
              animate={{ scaleX: progressRatio }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              className="h-full origin-left bg-gradient-to-r from-brand to-mint"
            />
          </div>

          <div
            role="tablist"
            aria-label="Studio milestones"
            className="relative grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {aboutMilestones.map((item, idx) => {
              const isSelected = idx === activeIndex
              const isReached = idx <= activeIndex
              return (
                <button
                  key={item.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <motion.span
                    animate={{ scale: isSelected ? 1.08 : 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className={`relative grid h-10 min-w-20 place-items-center rounded-full border-2 font-display text-sm font-bold tracking-[0.1em] transition-colors duration-200 ${
                      isSelected
                        ? 'border-brand bg-brand text-white shadow-[0_10px_24px_-8px_rgba(29,78,216,0.55)]'
                        : isReached
                          ? 'border-ink bg-mint text-ink'
                          : 'border-ink/20 bg-white text-ink/70 group-hover:border-brand/50 group-hover:text-brand'
                    }`}
                  >
                    {item.year}
                  </motion.span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Milestone Editorial Spotlight Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.year}
            role="tabpanel"
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid items-center gap-6 rounded-3xl border-2 border-ink bg-white p-7 shadow-[8px_8px_0_#1D4ED8] sm:grid-cols-12 sm:p-10"
          >
            <div className="sm:col-span-5">
              <span className="inline-block rounded-full bg-mint px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                {current.metric}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {current.title}
              </h3>
            </div>

            <p className="border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink/75 sm:col-span-7 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8 sm:text-base">
              {current.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default MilestoneTimelineBand
