import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { agencyWings } from '../../data/homeData'

const clamp = (val, min, max) => Math.min(max, Math.max(min, val))

const WingColumnCard = ({ wing, desktop = false }) => (
  <Link
    to={wing.to}
    className={`group flex flex-col justify-between bg-white text-ink transition-colors duration-300 hover:bg-paper/70 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand ${
      desktop ? 'w-[28vw] min-w-[310px] max-w-[390px] shrink-0 pb-8' : 'w-[82vw] shrink-0 pb-8 sm:w-[46vw]'
    }`}
  >
    <div>
      {/* Top Staggered Monochrome-to-Color Photography Tile */}
      <div className={`relative w-full overflow-hidden bg-ink ${wing.imageHeight}`}>
        <img
          src={wing.image}
          alt={wing.alt}
          loading="lazy"
          className="size-full object-cover grayscale transition-[filter,transform] duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0 motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent"
        />
        <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-[0.2em] text-paper/90 uppercase">
            {wing.tag}
          </span>
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-mint transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none"
          />
        </div>
      </div>

      {/* Index Numeral, Title & Concise Summary */}
      <div className="px-6 pt-6 sm:px-7">
        <p className="font-display text-4xl leading-none font-light tracking-tight text-ink/25 transition-colors duration-300 group-hover:text-mint sm:text-5xl">
          {wing.index}
        </p>

        <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-brand sm:text-xl">
          {wing.name}
        </h3>

        <p className="mt-3 text-[13px] leading-[1.68] text-ink/68">
          {wing.description}
        </p>
      </div>
    </div>

    {/* Bottom Editorial Details Link */}
    <div className="px-6 pt-5 sm:px-7">
      <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-ink/70 uppercase transition-colors group-hover:text-brand">
        <span>View Details</span>
        <FiArrowRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
        />
      </span>
    </div>
  </Link>
)

const PressAndImpactSection = () => {
  const runwayRef = useRef(null)
  const stickyFrameRef = useRef(null)
  const trackRef = useRef(null)

  const [desktopMotion, setDesktopMotion] = useState(false)

  // Detect desktop scroll-horizontal eligibility (respecting reduced motion)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')

    const evaluateMode = () => {
      setDesktopMotion(window.innerWidth >= 768 && motionQuery.matches)
    }

    evaluateMode()
    window.addEventListener('resize', evaluateMode, { passive: true })
    motionQuery.addEventListener('change', evaluateMode)

    return () => {
      window.removeEventListener('resize', evaluateMode)
      motionQuery.removeEventListener('change', evaluateMode)
    }
  }, [])

  // Scroll-driven sticky Right-to-Left horizontal translation across the 6 staggered columns
  useLayoutEffect(() => {
    if (!desktopMotion) return

    const runwayEl = runwayRef.current
    const frameEl = stickyFrameRef.current
    const trackEl = trackRef.current
    if (!runwayEl || !frameEl || !trackEl) return

    let rafId = null
    let isActive = true

    const applyHorizontalScroll = () => {
      rafId = null
      const runwayRect = runwayEl.getBoundingClientRect()
      const frameRect = frameEl.getBoundingClientRect()
      const headerEl = document.querySelector('header')
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 76

      const maxVerticalTravel = Math.max(1, runwayRect.height - frameRect.height)
      const traveled = headerHeight - runwayRect.top
      const progress = clamp(traveled / maxVerticalTravel, 0, 1)

      const maxHorizontalShift = Math.max(0, trackEl.scrollWidth - frameEl.clientWidth)
      trackEl.style.transform = `translate3d(${-maxHorizontalShift * progress}px, 0, 0)`
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(applyHorizontalScroll)
    }

    applyHorizontalScroll()

    const observer = new IntersectionObserver(
      (entries) => {
        isActive = entries[0]?.isIntersecting ?? true
        if (isActive) scheduleUpdate()
      },
      { threshold: 0 },
    )
    observer.observe(runwayEl)

    const onScroll = () => {
      if (isActive) scheduleUpdate()
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(frameEl)
    resizeObserver.observe(trackEl)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', scheduleUpdate)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [desktopMotion])

  return (
    <section className="relative overflow-x-clip bg-white text-ink">
      {/* Staggered 01-06 Wings Showcase (Sticky Vertical Scroll -> Smooth Right-to-Left Pan) */}
      {desktopMotion ? (
        <div ref={runwayRef} className="relative h-[220dvh] border-y border-ink/10 bg-white">
          <div
            ref={stickyFrameRef}
            className="sticky top-[var(--header-height,4.75rem)] flex h-[calc(100dvh-var(--header-height,4.75rem))] w-full items-stretch overflow-hidden bg-white"
          >
            <div
              ref={trackRef}
              className="flex h-full items-stretch divide-x divide-ink/12 will-change-transform"
            >
              {agencyWings.map((wing) => (
                <WingColumnCard key={wing.index} wing={wing} desktop />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="no-scrollbar flex overflow-x-auto divide-x divide-ink/12 border-y border-ink/10 bg-white">
          {agencyWings.map((wing) => (
            <WingColumnCard key={wing.index} wing={wing} />
          ))}
        </div>
      )}
    </section>
  )
}

export default PressAndImpactSection
