import { useEffect, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { trendingEditions } from '../../data/homeData'

const StarburstAccent = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18 0L21.6 12.2L33.4 7.6L24.8 17.4L36 22L23.5 23.8L26.5 36L18 26.6L9.5 36L12.5 23.8L0 22L11.2 17.4L2.6 7.6L14.4 12.2L18 0Z" />
  </svg>
)

const TrendingPosterVisual = ({ item }) => {
  const isSunburst = item.cardVariant === 'sunburst-nutshell'
  const isCobalt = item.cardVariant === 'cobalt-editorial'

  const backdropStyle = isSunburst
    ? {
        background:
          'repeating-conic-gradient(from 0deg, #ff9914 0deg 14deg, #ffa938 14deg 28deg)',
      }
    : isCobalt
      ? {
          background:
            'repeating-conic-gradient(from 0deg, #1d4ed8 0deg 14deg, #2563eb 14deg 28deg)',
        }
      : {
          background:
            'repeating-conic-gradient(from 0deg, #0b1936 0deg 14deg, #142d5c 14deg 28deg)',
        }

  return (
    <Link
      to={item.to}
      aria-label={`${item.titleLine1} ${item.titleLine2} — ${item.ctaLabel}`}
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-[0_24px_54px_-22px_rgba(11,25,54,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {/* Graphic Sunburst Background */}
      <div
        aria-hidden="true"
        style={backdropStyle}
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />

      {/* Subtle Halftone Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial from-transparent via-transparent to-ink/20"
      />

      {/* Tilted Editorial Poster Card */}
      <div className="relative flex size-full items-center justify-center p-6 sm:p-8">
        <div
          className={`relative flex w-full max-w-[90%] -rotate-1 flex-col justify-center overflow-hidden rounded-sm px-6 py-7 shadow-[0_18px_40px_-14px_rgba(11,25,54,0.38)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.02] motion-reduce:transition-none sm:px-9 sm:py-9 ${
            isSunburst
              ? 'bg-[#EBF452] text-ink'
              : isCobalt
                ? 'bg-paper text-ink'
                : 'bg-mint text-ink'
          }`}
        >
          {/* Optional Photo Strip Accent for Playbook / Outlook Cards */}
          {item.image && (
            <img
              src={item.image}
              alt=""
              loading="lazy"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/5 object-cover opacity-22 mix-blend-multiply"
            />
          )}

          {/* Top-Left & Bottom-Right Starburst Accents */}
          <StarburstAccent className="starburst-spin pointer-events-none absolute top-3 left-3 size-6 text-brand sm:size-7" />
          <StarburstAccent className="starburst-spin pointer-events-none absolute right-3 bottom-3 size-5 text-brand sm:size-6" />

          {/* Graphic Display Typography + Stamp */}
          <div className="relative pl-5 sm:pl-6">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-2xl leading-[0.95] font-black tracking-[-0.04em] uppercase sm:text-4xl lg:text-[2.45rem]">
                {item.posterTitleTop}
              </p>
              <span
                className={`-rotate-3 px-2.5 py-0.5 text-[11px] font-semibold italic shadow-xs sm:text-xs ${
                  isSunburst
                    ? 'bg-[#EC4899] text-white'
                    : isCobalt
                      ? 'bg-mint text-ink'
                      : 'bg-brand text-white'
                }`}
              >
                {item.stamp}
              </span>
            </div>

            <div className="mt-1 flex items-center gap-3">
              {/* Cute Illustrated Walnut / Megaphone Badge for First Edition */}
              {isSunburst && (
                <svg
                  viewBox="0 0 48 44"
                  fill="none"
                  aria-hidden="true"
                  className="-ml-2 size-9 shrink-0 drop-shadow-[2px_3px_0_rgba(11,25,54,0.22)] sm:size-11"
                >
                  <ellipse cx="24" cy="24" rx="18" ry="15" fill="#B46936" stroke="#0B1936" strokeWidth="2.5" />
                  <path d="M9 22C17 17 31 17 39 22" stroke="#0B1936" strokeWidth="2.2" />
                  <path d="M24 9V39" stroke="#783F1B" strokeWidth="2" />
                  <circle cx="17" cy="18" r="2.2" fill="#FDE68A" opacity="0.65" />
                </svg>
              )}
              <p className="font-display text-2xl leading-[0.95] font-black tracking-[-0.04em] uppercase sm:text-4xl lg:text-[2.45rem]">
                {item.posterTitleBottom}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

const StudioFootprintSection = () => {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || typeof window === 'undefined') return
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % trendingEditions.length)
    }, 5200)

    return () => window.clearInterval(timer)
  }, [paused])

  const stepEdition = (delta) => {
    setPaused(true)
    setActiveIdx((prev) => (prev + delta + trendingEditions.length) % trendingEditions.length)
  }

  const current = trendingEditions[activeIdx]

  return (
    <section
      aria-labelledby="trending-now-heading"
      className="relative overflow-x-clip border-t border-ink/8 bg-white py-20 text-ink lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Row: Bold "Trending now" Heading + Playback / Prev-Next Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="trending-now-heading"
            className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl"
          >
            Trending now
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepEdition(-1)}
              aria-label="Previous trending story"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiArrowLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => stepEdition(1)}
              aria-label="Next trending story"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiArrowRight aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play trending carousel' : 'Pause trending carousel'}
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {paused ? (
                <FiPlay aria-hidden="true" className="size-3.5" />
              ) : (
                <FiPause aria-hidden="true" className="size-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Main 2-Column Editorial Spotlight */}
        <div className="mt-10 grid items-center gap-10 border-b border-ink/10 pb-14 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Tag Pill, Bold Edition Headline & Dark Pill CTA */}
          <div key={current.id} className="hero-enter lg:col-span-5">
            <span className="inline-block rounded-full border border-ink/25 px-4 py-1 text-xs font-medium tracking-[0.04em] text-ink">
              {current.tag}
            </span>

            <h3 className="mt-6 font-display text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.65rem]">
              <span className="block">{current.titleLine1}</span>
              <span className="block">{current.titleLine2}</span>
            </h3>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to={current.to}
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <span>{current.ctaLabel}</span>
                <FiArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>

              {/* Compact Slide Indicator Dots */}
              <div className="flex items-center gap-2" role="group" aria-label="Trending stories">
                {trendingEditions.map((edition, idx) => {
                  const isActive = idx === activeIdx
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      onClick={() => {
                        setPaused(true)
                        setActiveIdx(idx)
                      }}
                      aria-label={`Show ${edition.titleLine1} ${edition.titleLine2}`}
                      aria-pressed={isActive}
                      className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                        isActive ? 'w-7 bg-brand' : 'w-2.5 bg-ink/20 hover:bg-ink/45'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Bold Graphic Poster Visual */}
          <div key={`${current.id}-poster`} className="hero-enter lg:col-span-7">
            <TrendingPosterVisual item={current} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudioFootprintSection
