import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiArrowUpRight, FiCheck } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { serviceDisciplines } from '../../data/pagesData'

const DisciplineShowcase = () => {
  const [activeId, setActiveId] = useState(serviceDisciplines[0].id)
  const current =
    serviceDisciplines.find((item) => item.id === activeId) ?? serviceDisciplines[0]

  return (
    <section
      aria-labelledby="services-matrix-heading"
      className="relative overflow-x-clip bg-white py-20 text-ink lg:py-24"
    >
      <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl border-b border-ink/10 pb-8"
        >
          <p className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
            Practice Matrix
          </p>
          <h2
            id="services-matrix-heading"
            className="mt-2 font-display text-3xl leading-[1.1] font-bold tracking-tight text-ink sm:text-4xl"
          >
            Select a discipline to inspect{' '}
            <em className="italic text-[#C85600]">deliverables &amp; speed.</em>
          </h2>
        </motion.div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className="grid gap-3 lg:col-span-5 lg:grid-rows-4"
            role="tablist"
            aria-label="Service disciplines"
          >
            {serviceDisciplines.map((item) => {
              const isSelected = item.id === activeId
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: isSelected ? 0 : 4 }}
                  whileTap={{ scale: 0.99 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    opacity: { duration: 0.35, delay: Number(item.index) * 0.07 },
                    x: { type: 'spring', stiffness: 320, damping: 28 },
                  }}
                  className={`group relative flex h-full w-full cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-2xl border-2 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isSelected
                      ? 'border-ink text-white shadow-[5px_5px_0_#FFA646]'
                      : 'border-ink/10 bg-paper/75 text-ink hover:border-brand/50'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-tab-active-bg"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-brand"
                    />
                  )}

                  <div className="relative z-10 flex min-w-0 items-center gap-4">
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-xl font-display text-xl font-bold transition-colors ${
                        isSelected ? 'text-mint' : 'text-ink/30 group-hover:text-brand'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold tracking-tight">
                        {item.shortLabel}
                      </p>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          isSelected ? 'text-white/85' : 'text-ink/60'
                        }`}
                      >
                        {item.cadence}
                      </p>
                    </div>
                  </div>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className={`relative z-10 size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none ${
                      isSelected ? 'text-mint' : 'text-ink/40'
                    }`}
                  />
                </motion.button>
              )
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                layout
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[8px_8px_0_#FFA646] lg:min-h-[36rem]"
              >
                <div className="relative h-64 shrink-0 overflow-hidden bg-forest sm:h-72">
                  <img
                    src={current.image}
                    alt={current.alt}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent"
                  />
                  <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-end justify-between gap-3">
                    <span className="rounded-full bg-mint px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-ink uppercase">
                      {current.metric}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.14em] text-paper/85 uppercase">
                      {current.cadence}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/72 sm:text-base">
                    {current.summary}
                  </p>

                  <ul className="mt-6 grid gap-3 border-t border-ink/10 pt-6 sm:grid-cols-2">
                    {current.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                          <FiCheck aria-hidden="true" className="size-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Link
                      to="/contact"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-bold tracking-[0.14em] text-paper uppercase transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    >
                      <span>Book {current.shortLabel} Sprint</span>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DisciplineShowcase
