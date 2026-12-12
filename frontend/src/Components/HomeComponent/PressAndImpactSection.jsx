import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import earnedPressImg from '../../assets/earned-press.jpg'
import metricsBgImg from '../../assets/metrics-bg.jpg'
import { impactMetrics, pressLedger } from '../../data/homeData'

const PressAndImpactSection = () => {
  const metricsBandRef = useRef(null)
  const [counts, setCounts] = useState(() => impactMetrics.map((m) => m.target))
  const hasAnimatedRef = useRef(false)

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
        // Ease-out cubic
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

  return (
    <section className="relative overflow-x-clip bg-paper">
      {/* Full-Bleed Fixed-Background Animated & Scrollable Metrics Band */}
      <div
        ref={metricsBandRef}
        style={{ backgroundImage: `url(${metricsBgImg})` }}
        className="relative overflow-hidden bg-ink bg-cover bg-center bg-scroll py-20 text-paper md:bg-fixed lg:py-28"
      >
        {/* Dark forest scrim + drifting ambient emerald wash */}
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

      {/* Editorial Press & Recognition Ledger */}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="reveal-from-left flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                Earned Authority
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-tight text-ink sm:text-4xl">
                Stories placed where{' '}
                <em className="italic text-brand">decision-makers read.</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Recent press highlights and sector features shaped by our editorial desk.
              </p>
            </div>

            <div className="reveal-clip-up overflow-hidden rounded-2xl bg-forest">
              <img
                src={earnedPressImg}
                alt="Editorial newsprint broadsheets and forest-green hardcover monograph on travertine stone"
                loading="lazy"
                width="1200"
                height="900"
                className="parallax-media aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
          </div>

          <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-8">
            {pressLedger.map((entry) => (
              <Link
                key={entry.headline}
                to="/work"
                className="reveal-from-right group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-ink/[0.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-8 sm:px-3"
              >
                <span className="text-xs font-medium tracking-[0.14em] text-ink/45">
                  {entry.year}
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                    {entry.publication} · {entry.sector}
                  </p>
                  <h3 className="mt-1 font-serif text-xl leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:text-2xl">
                    {entry.headline}
                  </h3>
                </div>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-ink/45 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand motion-reduce:transition-none"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PressAndImpactSection
