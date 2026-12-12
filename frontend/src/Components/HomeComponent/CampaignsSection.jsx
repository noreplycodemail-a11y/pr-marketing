import { useRef } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import {
  caseStudies,
  caseStudyFilters,
  pressRibbonBottom,
  pressRibbonTop,
} from '../../data/homeData'

const CampaignsSection = ({ activeSector, onSectorChange }) => {
  const trackRef = useRef(null)

  const visibleCases =
    activeSector === 'All'
      ? caseStudies
      : caseStudies.filter((item) => item.sector === activeSector)

  const scrollTrack = (direction) => {
    const el = trackRef.current
    if (!el) return
    const step = el.clientWidth + 28
    el.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  return (
    <section id="selected-work" className="relative overflow-x-clip bg-[#EFECE3] pt-20 pb-12 lg:pt-24 lg:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Underlined Sector Tabs (no pill badges) */}
        <div className="reveal-on-scroll flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Selected Work
            </p>
            <h2 className="mt-2.5 max-w-xl font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Campaigns shaped for{' '}
              <em className="italic text-brand">cultural impact.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div
              role="group"
              aria-label="Filter campaigns by sector"
              className="flex flex-wrap gap-5"
            >
              {caseStudyFilters.map((sector) => {
                const isSelected = activeSector === sector
                return (
                  <button
                    key={sector}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSectorChange(sector)}
                    className={`border-b-2 pb-1 text-xs font-semibold tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
                      isSelected
                        ? 'border-brand text-ink'
                        : 'border-transparent text-ink/55 hover:text-ink'
                    }`}
                  >
                    {sector}
                  </button>
                )
              })}
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Scroll campaigns left"
                onClick={() => scrollTrack(-1)}
                className="grid size-10 place-items-center rounded-full border border-ink/20 bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <FiArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll campaigns right"
                onClick={() => scrollTrack(1)}
                className="grid size-10 place-items-center rounded-full border border-ink/20 bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <FiArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Opposing Left & Right Scroll-Driven Minimal Typography Ribbons */}
        <div
          aria-hidden="true"
          className="mt-9 space-y-2.5 overflow-hidden border-y border-ink/10 py-3.5"
        >
          <div className="scroll-shift-right flex w-max items-center gap-8">
            {[...pressRibbonTop, ...pressRibbonTop].map((item, i) => (
              <span
                key={`top-${i}`}
                className="text-[11px] font-semibold tracking-[0.2em] whitespace-nowrap text-brand/85 uppercase"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="scroll-shift-left flex w-max items-center gap-8">
            {[...pressRibbonBottom, ...pressRibbonBottom].map((item, i) => (
              <span
                key={`bot-${i}`}
                className="text-[11px] font-medium tracking-[0.2em] whitespace-nowrap text-ink/50 uppercase"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Snap Gallery (2 full cards on desktop, 1 full card on mobile — no clipped edge cards) */}
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Campaign stories horizontal gallery"
          className="no-scrollbar flex snap-x snap-mandatory gap-7 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          {visibleCases.map((study) => (
            <article
              key={study.id}
              className="campaign-slide group flex w-full shrink-0 snap-start flex-col md:w-[calc((100%-1.75rem)/2)]"
            >
              <Link
                to="/work"
                className="block overflow-hidden rounded-2xl bg-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <img
                  src={study.image}
                  alt={study.alt}
                  loading="lazy"
                  width="1280"
                  height="720"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </Link>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-brand uppercase">
                    {study.client} · {study.metric}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl leading-snug tracking-tight text-ink sm:text-[1.75rem]">
                    {study.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                    {study.story}
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    <span>View Campaign</span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CampaignsSection
