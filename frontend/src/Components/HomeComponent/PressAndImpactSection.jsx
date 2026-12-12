import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import metricsBgImg from '../../assets/metrics-bg.jpg'
import { impactMetrics, pressLedger } from '../../data/homeData'

const PressAndImpactSection = () => {
  const metricsBandRef = useRef(null)
  const spotlightRef = useRef(null)
  const [counts, setCounts] = useState(() => impactMetrics.map((m) => m.target))
  const [activeIdx, setActiveIdx] = useState(0)
  const [autoPaused, setAutoPaused] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, active: false })
  const hasAnimatedRef = useRef(false)

  // Scroll-triggered count-up for metrics band
  useEffect(() => {
    const bandEl = metricsBandRef.current
    if (!bandEl || typeof window === 'undefined') return

    const allowsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    if (!allowsMotion) {
      return
    }

    let rafId = null

    const startCountUp = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      const duration = 1200
      const startTime = performance.now()

      const tick = (now) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / duration)
        const eased = 1 - Math.pow(1 - t, 3)

        setCounts(impactMetrics.map((m) => Math.round(m.target * eased)))

        if (t < 1) {
          rafId = requestAnimationFrame(tick)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCountUp()
            observer.disconnect()
          }
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(bandEl)

    return () => {
      observer.disconnect()
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  // Auto-cycle spotlight story when not paused & motion allowed
  useEffect(() => {
    if (autoPaused || typeof window === 'undefined') return
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % pressLedger.length)
    }, 5500)

    return () => window.clearInterval(timer)
  }, [autoPaused])

  const handlePointerMove = (event) => {
    if (typeof window === 'undefined') return
    if (
      !window.matchMedia('(hover: hover)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return
    }
    const rect = spotlightRef.current?.getBoundingClientRect()
    if (!rect) return
    setCursorPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    })
  }

  const activeStory = pressLedger[activeIdx]

  return (
    <section className="relative overflow-x-clip bg-paper">
      {/* 1. Full-Bleed Fixed-Background Animated & Scrollable Metrics Band */}
      <div
        ref={metricsBandRef}
        style={{ backgroundImage: `url(${metricsBgImg})` }}
        className="relative overflow-hidden bg-ink bg-cover bg-center bg-scroll py-20 text-paper md:bg-fixed lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink/70"
        />
        <div
          aria-hidden="true"
          className="bg-drift-slow pointer-events-none absolute -top-24 right-1/4 size-96 rounded-full bg-brand/30 blur-3xl"
        />

        <div className="scroll-float-depth relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {impactMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className="reveal-on-scroll group border-l border-mint/25 pl-6 first:border-l-0 first:pl-0 md:first:border-l md:first:pl-6"
              >
                <p className="font-serif text-5xl tracking-tight text-mint transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:text-6xl lg:text-[4.25rem]">
                  {counts[idx]}
                  {metric.suffix}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/80">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Full-Bleed Image Background Editorial Spotlight with Text Overlay */}
      <div
        ref={spotlightRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setCursorPos((prev) => ({ ...prev, active: false }))}
        className="group/stage relative min-h-[540px] overflow-hidden bg-ink py-16 text-paper lg:min-h-[620px] lg:py-24"
      >
        {/* Full-bleed background image for the active case story */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            key={activeStory.image}
            src={activeStory.image}
            alt=""
            loading="lazy"
            className="hero-enter size-full object-cover transition-transform duration-700 ease-out group-hover/stage:scale-[1.03] motion-reduce:transition-none"
          />
          {/* Rich directional forest scrim so left headline & bottom tabs read crisply */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/72 to-ink/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/55" />
        </div>

        {/* Cursor-following floating pill on desktop hover */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%) scale(${cursorPos.active ? 1 : 0.8})`,
            opacity: cursorPos.active ? 1 : 0,
          }}
          className="pointer-events-none absolute top-0 left-0 z-30 hidden rounded-full bg-paper px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-ink uppercase shadow-2xl transition-opacity duration-200 lg:block"
        >
          View Case Study
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 sm:px-8">
          {/* Top Header Meta Row */}
          <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-6">
            <p className="text-xs font-bold tracking-[0.2em] text-mint uppercase">
              VERIDIAN · {activeStory.publication}
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-paper/80 uppercase">
                {activeStory.sector} · {activeStory.year}
              </span>
              <button
                type="button"
                onClick={() => setAutoPaused((p) => !p)}
                aria-label={autoPaused ? 'Play spotlight rotation' : 'Pause spotlight rotation'}
                className="grid size-8 place-items-center rounded-full border border-paper/30 bg-ink/40 text-paper/90 backdrop-blur-sm transition-colors hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
              >
                {autoPaused ? (
                  <FiPlay aria-hidden="true" className="size-3.5" />
                ) : (
                  <FiPause aria-hidden="true" className="size-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Active Headline Overlaid on Full-Bleed Visual */}
          <Link
            to="/work"
            key={activeStory.headline}
            className="hero-enter group my-14 block max-w-3xl rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint lg:my-20"
          >
            <h2 className="font-sans text-3xl leading-[1.08] font-bold tracking-[-0.025em] text-paper drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.5rem]">
              {activeStory.headline}
            </h2>

            <div className="mt-8 flex max-w-xl items-center gap-5">
              <span className="font-serif text-xl italic text-mint sm:text-2xl">
                Here’s How.
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 origin-left bg-paper/45 transition-transform duration-500 group-hover:scale-x-105 group-hover:bg-mint motion-reduce:transition-none"
              />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-mint uppercase lg:hidden">
                <span>View</span>
                <FiArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </div>
          </Link>

          {/* Bottom 4-Story Interactive Switcher */}
          <div className="grid gap-3 border-t border-paper/20 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {pressLedger.map((entry, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={entry.publication}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveIdx(idx)
                    setAutoPaused(true)
                  }}
                  className={`group rounded-xl border px-4 py-3 text-left backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${
                    isActive
                      ? 'border-mint/60 bg-ink/75 text-paper'
                      : 'border-paper/15 bg-ink/40 text-paper/70 hover:border-paper/35 hover:text-paper'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
                      isActive ? 'text-mint' : 'text-paper/55 group-hover:text-mint/85'
                    }`}
                  >
                    0{idx + 1} · {entry.publication}
                  </p>
                  <p className="mt-1 line-clamp-1 text-xs font-medium">
                    {entry.sector}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PressAndImpactSection
