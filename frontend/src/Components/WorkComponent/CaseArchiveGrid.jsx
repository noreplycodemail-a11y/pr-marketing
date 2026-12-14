import { useMemo, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/homeData'

const CaseArchiveGrid = () => {
  const sectors = useMemo(
    () => ['All', ...new Set(caseStudies.map((study) => study.sector))],
    [],
  )
  const [selectedSector, setSelectedSector] = useState('All')

  const visibleStudies =
    selectedSector === 'All'
      ? caseStudies
      : caseStudies.filter((study) => study.sector === selectedSector)

  return (
    <section
      aria-labelledby="work-archive-heading"
      className="relative overflow-x-clip bg-white py-20 text-ink lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Filter Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Filter By Sector
            </p>
            <h2
              id="work-archive-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {visibleStudies.length}{' '}
              {visibleStudies.length === 1 ? 'Featured Case' : 'Featured Cases'}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter case studies by sector"
            className="flex flex-wrap gap-2"
          >
            {sectors.map((sector) => {
              const isActive = selectedSector === sector
              return (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedSector(sector)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isActive
                      ? 'border-brand bg-brand text-white shadow-sm'
                      : 'border-ink/15 bg-paper text-ink/80 hover:border-brand/50 hover:text-brand'
                  }`}
                >
                  {sector}
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Bento Case Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleStudies.map((study, idx) => {
            const isLeadCard = selectedSector === 'All' && idx === 0
            return (
              <article
                key={study.id}
                className={`hero-enter group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper/75 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:bg-white hover:shadow-[0_24px_54px_-24px_rgba(29,78,216,0.28)] motion-reduce:transition-none ${
                  isLeadCard ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-ink ${
                    isLeadCard ? 'h-72 sm:h-88' : 'h-60 sm:h-64'
                  }`}
                >
                  <img
                    src={study.image}
                    alt={study.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"
                  />
                  <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-mint px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-ink uppercase">
                      {study.metric}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                      {study.sector}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
                      {study.client}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/72">
                      {study.story}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                    <span className="text-xs font-semibold tracking-[0.1em] text-ink/55 uppercase">
                      0{idx + 1} · Verified Outcome
                    </span>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-brand uppercase transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    >
                      <span>Similar Brief</span>
                      <FiArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CaseArchiveGrid
