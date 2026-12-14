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
      className="relative overflow-x-clip bg-paper py-20 text-ink lg:py-28"
    >
      <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            Practice Matrix
          </p>
          <h2
            id="services-matrix-heading"
            className="mt-2 font-display text-3xl leading-[1.1] font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Select a discipline to inspect{' '}
            <em className="italic text-brand">deliverables &amp; speed.</em>
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 01-04 Selector Rail */}
          <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="Service disciplines">
            {serviceDisciplines.map((item) => {
              const isSelected = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none ${
                    isSelected
                      ? 'border-brand bg-brand text-white shadow-[0_18px_40px_-20px_rgba(29,78,216,0.55)]'
                      : 'border-ink/10 bg-white text-ink hover:border-brand/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-display text-2xl font-bold ${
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
                        className={`text-xs font-medium ${
                          isSelected ? 'text-white/80' : 'text-ink/60'
                        }`}
                      >
                        {item.cadence}
                      </p>
                    </div>
                  </div>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className={`size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none ${
                      isSelected ? 'text-mint' : 'text-ink/40'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right: Live Animated Detail Stage */}
          <div
            key={current.id}
            role="tabpanel"
            className="hero-enter overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_24px_60px_-28px_rgba(11,25,54,0.22)] lg:col-span-7"
          >
            <div className="relative h-64 overflow-hidden bg-forest sm:h-72">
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

            <div className="p-7 sm:p-9">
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

              <div className="mt-8">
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
          </div>
        </div>
      </div>
    </section>
  )
}

export default DisciplineShowcase
