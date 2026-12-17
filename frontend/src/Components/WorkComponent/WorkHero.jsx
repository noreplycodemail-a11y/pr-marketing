import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/homeData'
import { workHighlightsTicker } from '../../data/pagesData'

const SPOTLIGHT_CASES = [caseStudies[1], caseStudies[0], caseStudies[2], caseStudies[4]].filter(
  Boolean,
)

const WorkHero = () => {
  const heroRef = useRef(null)
  const [stickyEnabled, setStickyEnabled] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl || typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')

    const evaluateSticky = () => {
      if (!motionQuery.matches) {
        setStickyEnabled(false)
        return
      }

      const headerEl = document.querySelector('header')
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 80
      document.documentElement.style.setProperty('--header-height', `${headerHeight}px`)

      const availableHeight = window.innerHeight - headerHeight
      const heroHeight = heroEl.offsetHeight
      setStickyEnabled(window.innerWidth >= 768 && heroHeight <= availableHeight + 2)
    }

    evaluateSticky()

    const resizeObserver = new ResizeObserver(evaluateSticky)
    resizeObserver.observe(heroEl)
    const headerEl = document.querySelector('header')
    if (headerEl) resizeObserver.observe(headerEl)

    window.addEventListener('resize', evaluateSticky, { passive: true })
    motionQuery.addEventListener('change', evaluateSticky)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', evaluateSticky)
      motionQuery.removeEventListener('change', evaluateSticky)
    }
  }, [])

  useEffect(() => {
    if (isPaused || typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_CASES.length)
    }, 5200)

    return () => window.clearInterval(timer)
  }, [isPaused])

  const activeCase = SPOTLIGHT_CASES[activeIndex] || SPOTLIGHT_CASES[0]

  const scrollToArchive = () => {
    const heroHeight = heroRef.current ? heroRef.current.offsetHeight : window.innerHeight
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: heroHeight,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      ref={heroRef}
      data-hero-section="true"
      data-sticky-enabled={stickyEnabled}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="hero-sticky-layer relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-ink text-paper md:h-[calc(100dvh-var(--header-height,5rem))]"
    >
      {/* Full-Bleed Animated Campaign Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={activeCase.image}
              alt=""
              fetchPriority={activeIndex === 0 ? 'high' : 'low'}
              decoding="async"
              className="hero-media-drift size-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Rich Midnight Navy + Royal Blue Scrim for Guaranteed Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/75 to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-transparent to-ink/60" />
        <div className="bg-grid-dark absolute inset-0 opacity-35" />
      </div>

      {/* Main Minimal Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 py-7 sm:px-8 sm:py-9 lg:py-10">
        {/* Top Row: Eyebrow + Live Active Case Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-mint uppercase">
            <span aria-hidden="true" className="size-2 rounded-full bg-mint" />
            <span>Selected Work · 07 Flagship Launches</span>
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-ink/55 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-paper uppercase backdrop-blur-md"
            >
              <span className="text-mint">0{activeIndex + 1}</span>
              <span aria-hidden="true" className="text-white/35">
                /
              </span>
              <span>{activeCase.client}</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-mint" />
              <span className="text-mint">{activeCase.metric}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center-Left Bold Typographic Headline (Clean, Zero Clutter) */}
        <div className="my-auto py-4 sm:py-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-display text-[2.45rem] leading-[1.03] font-bold tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Work that turns{' '}
            <span className="relative inline-block italic text-mint">
              bold stories
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 10C78 2 198 2 278 9"
                  stroke="#FFA646"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
            <br />
            into undeniable{' '}
            <span className="underline decoration-brand decoration-4 underline-offset-[10px]">
              market proof.
            </span>
          </motion.h1>

          {/* Compact Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#work-archive"
              className="group inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-xs font-bold tracking-[0.14em] text-ink uppercase shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>Browse Archive</span>
              <FiArrowDown
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-ink/45 px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>Brief Our Team</span>
              <FiArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Row: Interactive 4-Case Spotlight Dock + Circular Scroll Cue */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Spotlight campaign switcher"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:gap-2.5"
          >
            {SPOTLIGHT_CASES.map((item, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative cursor-pointer overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint lg:min-w-[11.25rem] ${
                    isSelected
                      ? 'border-mint/80 text-ink'
                      : 'border-white/15 bg-ink/45 text-paper/80 backdrop-blur-sm hover:border-white/40 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-hero-dock-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-mint"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold tracking-tight">
                      {item.client}
                    </span>
                    <span
                      className={`text-[10px] font-bold tracking-[0.12em] uppercase ${
                        isSelected ? 'text-ink/70' : 'text-mint'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p
                    className={`relative z-10 mt-0.5 truncate text-[11px] font-medium ${
                      isSelected ? 'text-ink/85' : 'text-paper/65'
                    }`}
                  >
                    {item.metric}
                  </p>
                </button>
              )
            })}
          </div>

          <motion.button
            type="button"
            onClick={scrollToArchive}
            whileHover={{ y: 3, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            aria-label="Scroll to case studies"
            className="hidden size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ink/50 text-white backdrop-blur-sm transition-colors hover:border-mint hover:bg-mint hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint lg:inline-flex"
          >
            <FiArrowDown aria-hidden="true" className="size-4" />
          </motion.button>
        </div>
      </div>

      {/* Slim Royal-Blue Outcomes Ticker */}
      <div className="marquee-wrap relative z-10 overflow-hidden border-t border-white/15 bg-brand py-2.5 text-white">
        <div className="marquee-track flex w-max items-center gap-8">
          {[...workHighlightsTicker, ...workHighlightsTicker].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] uppercase"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkHero
