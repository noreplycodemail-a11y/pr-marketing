import { useEffect, useRef } from 'react'
import heroPrStudioImg from '../../assets/hero-pr-studio.jpg'
import metricsBgImg from '../../assets/metrics-bg.jpg'
import { practiceStats } from '../../data/homeData'
import { useCountUpMetrics } from '../../hooks/useCountUpMetrics'

const clamp = (val, min, max) => Math.min(max, Math.max(min, val))
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

const CapabilitiesSection = () => {
  const { containerRef: statsBandRef, counts } = useCountUpMetrics(practiceStats)
  const stageRef = useRef(null)
  const frameRef = useRef(null)
  const imageRef = useRef(null)
  const captionRef = useRef(null)

  useEffect(() => {
    const stageEl = stageRef.current
    const frameEl = frameRef.current
    const imageEl = imageRef.current
    const captionEl = captionRef.current

    if (!stageEl || !frameEl || !imageEl || !captionEl || typeof window === 'undefined') {
      return
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')

    const resetStyles = () => {
      frameEl.style.clipPath = ''
      frameEl.style.transform = ''
      imageEl.style.transform = ''
      captionEl.style.opacity = '1'
      captionEl.style.transform = ''
    }

    let rafId = null
    let isVisible = true

    const updateScrollReveal = () => {
      rafId = null
      if (!motionQuery.matches || window.innerWidth < 768) {
        resetStyles()
        return
      }

      const rect = stageEl.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const travelSpan = Math.max(260, Math.min(stageEl.offsetHeight * 0.85, vh * 0.56))
      const raw = clamp((vh - rect.top) / travelSpan, 0, 1)
      const eased = easeOutCubic(raw)
      const inv = 1 - eased

      // Image smoothly rises upward from bottom & widens into a full-bleed frame
      frameEl.style.clipPath = `inset(${16 * inv}% ${7 * inv}% 0% ${7 * inv}% round ${22 * inv}px)`
      frameEl.style.transform = `translate3d(0, ${68 * inv}px, 0)`
      imageEl.style.transform = `scale(${1 + 0.14 * inv})`

      const captionProgress = clamp((raw - 0.52) / 0.38, 0, 1)
      captionEl.style.opacity = String(captionProgress)
      captionEl.style.transform = `translate3d(0, ${(1 - captionProgress) * 18}px, 0)`
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(updateScrollReveal)
    }

    updateScrollReveal()

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) scheduleUpdate()
      },
      { threshold: 0 },
    )
    observer.observe(stageEl)

    const onScroll = () => {
      if (isVisible && motionQuery.matches && window.innerWidth >= 768) {
        scheduleUpdate()
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    motionQuery.addEventListener('change', scheduleUpdate)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', scheduleUpdate)
      motionQuery.removeEventListener('change', scheduleUpdate)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className="relative overflow-x-clip bg-white pt-16 text-ink lg:pt-24">
      {/* 1. Minimal Practice Statement */}
      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:pb-16">
        <div className="reveal-on-scroll">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
            <p className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
              The Practice
            </p>
          </div>

          <h2 className="mt-6 max-w-5xl font-display text-3xl leading-[1.16] font-normal tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.35rem]">
            CCWS Academy shapes{' '}
            <span className="font-medium text-[#C85600]">
              brand narratives, earned media, and campaigns
            </span>{' '}
            rooted in strategy, precision storytelling, and cultural momentum.
          </h2>
        </div>
      </div>

      {/* 2. Fixed-Background Animated 4-Column Stats Parallax Band */}
      <div
        ref={statsBandRef}
        style={{ backgroundImage: `url(${metricsBgImg})` }}
        className="relative overflow-hidden bg-ink bg-cover bg-center bg-scroll py-16 text-paper md:bg-fixed lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink/78"
        />
        <div
          aria-hidden="true"
          className="bg-drift-slow pointer-events-none absolute -top-20 right-1/4 size-80 rounded-full bg-brand/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="bg-drift-reverse pointer-events-none absolute -bottom-20 left-1/5 size-72 rounded-full bg-mint/15 blur-3xl"
        />

        <div className="scroll-float-depth relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-paper/15">
            {practiceStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="reveal-on-scroll group pr-4 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <p className="font-display text-4xl font-semibold tracking-tight text-mint transition-colors duration-200 group-hover:text-paper sm:text-5xl lg:text-[3.35rem]">
                  {counts[idx]}
                  {stat.suffix}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-0.5 w-8 origin-left bg-brand transition-all duration-300 group-hover:w-14 group-hover:bg-mint motion-reduce:transition-none"
                />
                <p className="mt-3 text-xs font-medium tracking-[0.08em] text-paper/80 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bottom-Up Scroll-Animated Studio Showcase Image */}
      <div ref={stageRef} className="overflow-hidden">
        <div
          ref={frameRef}
          className="relative h-[380px] w-full overflow-hidden bg-forest will-change-[clip-path,transform] sm:h-[480px] lg:h-[580px]"
        >
          <img
            ref={imageRef}
            src={heroPrStudioImg}
            alt="Creative marketing strategists reviewing editorial lookbooks and color swatches in a sunlit agency studio"
            loading="lazy"
            width="1280"
            height="720"
            className="size-full object-cover will-change-transform"
          />

          <div
            ref={captionRef}
            className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/82 via-ink/20 to-transparent p-6 sm:p-10 lg:p-14"
          >
            <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-mint uppercase">
                  Inside The Studio
                </p>
                <p className="mt-1.5 font-display text-2xl text-paper sm:text-4xl">
                  Where narrative discipline meets{' '}
                  <em className="italic text-mint">cultural craft.</em>
                </p>
              </div>
              <p className="text-xs font-medium tracking-[0.16em] text-paper/75 uppercase">
                Mumbai · Bengaluru · London
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CapabilitiesSection
