import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FiArrowDown } from 'react-icons/fi'
import campaignCreatorImg from '../../assets/campaign-creator.jpg'
import campaignPressImg from '../../assets/campaign-press.jpg'
import earnedPressImg from '../../assets/earned-press.jpg'

const HERO_CUES = [
  {
    id: 'narratives',
    image: campaignPressImg,
  },
  {
    id: 'trust',
    image: earnedPressImg,
  },
  {
    id: 'culture',
    image: campaignCreatorImg,
  },
]

const HeroSection = () => {
  const heroRef = useRef(null)
  const [stickyEnabled, setStickyEnabled] = useState(false)
  const [activeCue, setActiveCue] = useState(null)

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

  const scrollToNextSection = () => {
    const heroHeight = heroRef.current ? heroRef.current.offsetHeight : window.innerHeight
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: heroHeight,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  const hasActiveCue = activeCue !== null

  const renderHighlightCue = (id, label, showCssUnderline = true) => {
    const isCueActive = activeCue === id
    const underlineRule = showCssUnderline
      ? isCueActive
        ? 'underline decoration-mint/80'
        : hasActiveCue
          ? 'underline decoration-paper/25'
          : 'underline decoration-brand/40 hover:decoration-ink'
      : 'no-underline'

    const stateTone = isCueActive
      ? 'text-mint'
      : hasActiveCue
        ? 'text-paper/65'
        : 'text-ink'

    return (
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        onMouseEnter={() => setActiveCue(id)}
        onMouseLeave={() => setActiveCue(null)}
        onFocus={() => setActiveCue(id)}
        onBlur={() => setActiveCue(null)}
        onClick={() => setActiveCue((prev) => (prev === id ? null : id))}
        aria-pressed={isCueActive}
        className={`inline cursor-pointer rounded-sm border-0 bg-transparent p-0 align-baseline font-bold tracking-[-0.03em] decoration-2 underline-offset-[6px] transition-[color,text-decoration-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none ${underlineRule} ${stateTone}`}
      >
        {label}
      </motion.button>
    )
  }

  return (
    <section
      ref={heroRef}
      data-hero-section="true"
      data-sticky-enabled={stickyEnabled}
      className={`hero-sticky-layer relative flex h-[calc(100dvh-var(--header-height,5rem))] min-h-[540px] items-center justify-center overflow-hidden transition-colors duration-500 motion-reduce:transition-none ${
        hasActiveCue ? 'bg-ink text-paper' : 'bg-mint text-ink'
      }`}
    >
      {/* Interactive Highlight-Driven Animated Background Photographs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {HERO_CUES.map((cue) => {
          const isCurrent = activeCue === cue.id
          return (
            <div
              key={cue.id}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                isCurrent ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            >
              <img
                src={cue.image}
                alt=""
                fetchPriority="low"
                decoding="async"
                className="hero-media-drift size-full object-cover"
              />
            </div>
          )
        })}

        <div
          className={`absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/65 to-ink/82 transition-opacity duration-500 motion-reduce:transition-none ${
            hasActiveCue ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Subtle animated architectural grid & depth glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
          hasActiveCue ? 'opacity-20' : 'opacity-100'
        }`}
      >
        <div className="bg-grid-light absolute inset-0 opacity-45" />
        <div className="bg-drift-slow absolute -top-24 -right-20 size-[28rem] rounded-full bg-white/35 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-28 -left-20 size-[26rem] rounded-full bg-brand/15 blur-3xl" />
      </div>

      {/* Original PR & Marketing Vector Doodles (softly dim while photo backdrop plays) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 mx-auto max-w-7xl transition-opacity duration-500 motion-reduce:transition-none ${
          hasActiveCue ? 'opacity-20' : 'opacity-100'
        }`}
      >
        {/* Top-Left: PR Broadcast Megaphone */}
        <svg
          viewBox="0 0 120 110"
          style={{ '--doodle-rot': '-14deg' }}
          className="doodle-float-a absolute top-[18%] left-[4%] hidden size-24 drop-shadow-[6px_6px_0_#1D4ED8] sm:block md:left-[6%] lg:size-32"
        >
          <path
            d="M18 52L76 22V86L18 62V52Z"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M30 67L36 92H48L44 71"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M90 34C98 40 102 47 102 54C102 61 98 68 90 74"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M100 22C111 31 116 42 116 54C116 66 111 77 100 86"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        {/* Bottom-Left: Editorial Press Front Page + Squiggle */}
        <svg
          viewBox="0 0 120 120"
          style={{ '--doodle-rot': '10deg' }}
          className="doodle-float-b absolute bottom-[14%] left-[7%] hidden size-20 drop-shadow-[5px_5px_0_#1D4ED8] md:block lg:left-[10%] lg:size-24"
        >
          <rect
            x="16"
            y="16"
            width="76"
            height="88"
            rx="10"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="4"
          />
          <rect x="28" y="30" width="52" height="22" rx="4" fill="#1D4ED8" />
          <line x1="28" y1="66" x2="80" y2="66" stroke="#0B1936" strokeWidth="4" strokeLinecap="round" />
          <line x1="28" y1="80" x2="66" y2="80" stroke="#0B1936" strokeWidth="4" strokeLinecap="round" />
        </svg>

        {/* Top-Right: Cultural Spark & Orbit Ribbon */}
        <svg
          viewBox="0 0 110 110"
          style={{ '--doodle-rot': '8deg' }}
          className="doodle-float-b absolute top-[16%] right-[6%] size-18 drop-shadow-[4px_4px_0_#1D4ED8] sm:size-22 lg:right-[9%] lg:size-28"
        >
          <path
            d="M55 12L63 42L93 50L63 58L55 88L47 58L17 50L47 42L55 12Z"
            fill="#FFFFFF"
            stroke="#0B1936"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="24" r="6" fill="#1D4ED8" />
        </svg>

        {/* Bottom-Right: Studio Pen Nib & Accent Arc */}
        <svg
          viewBox="0 0 120 120"
          style={{ '--doodle-rot': '-10deg' }}
          className="doodle-float-a absolute right-[5%] bottom-[13%] size-20 drop-shadow-[6px_6px_0_#1D4ED8] sm:size-24 lg:right-[8%] lg:size-28"
        >
          <path
            d="M60 16L94 56L76 96H44L26 56L60 16Z"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <line x1="60" y1="16" x2="60" y2="58" stroke="#0B1936" strokeWidth="4" />
          <circle cx="60" cy="63" r="6" fill="#1D4ED8" />
        </svg>
      </div>

      {/* Bold 3-Line Agency Typographic Statement */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h1
          className={`hero-enter font-display text-[2.1rem] leading-[1.24] font-normal tracking-[-0.025em] transition-colors duration-300 motion-reduce:transition-none sm:text-5xl lg:text-[3.55rem] ${
            hasActiveCue ? 'text-paper' : 'text-ink'
          }`}
        >
          <span className="block">
            We Are {renderHighlightCue('narratives', 'Marketing Mafias')}
          </span>

          <span className="mt-1 block">
            Skilled enough to know {renderHighlightCue('trust', 'better')}
          </span>

          <span className="mt-1 block">
            Wild enough to think{' '}
            <span className="relative inline-block">
              {renderHighlightCue('culture', 'bigger!', false)}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                className={`pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full transition-colors duration-300 ${
                  activeCue === 'culture' ? 'text-mint' : hasActiveCue ? 'text-paper/45' : 'text-white'
                }`}
              >
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  d="M4 11C58 4 148 3 216 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </span>
        </h1>

        <p
          className={`hero-enter-delay-1 mx-auto mt-7 max-w-xl text-sm font-medium leading-relaxed transition-colors duration-300 motion-reduce:transition-none sm:text-base ${
            hasActiveCue ? 'text-paper/85' : 'text-ink/75'
          }`}
        >
          Integrated PR, strategic communications &amp; creative campaigns for brands ready to lead.
        </p>

        <div className="hero-enter-delay-2 mt-8 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: 3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            onClick={scrollToNextSection}
            aria-label="Scroll to next section"
            className={`grid size-11 cursor-pointer place-items-center rounded-full border-2 backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
              hasActiveCue
                ? 'border-paper/40 bg-ink/45 text-paper hover:border-mint hover:bg-mint hover:text-ink focus-visible:outline-mint'
                : 'border-ink/25 bg-white/75 text-ink shadow-sm hover:border-ink hover:bg-ink hover:text-mint focus-visible:outline-ink'
            }`}
          >
            <FiArrowDown aria-hidden="true" className="size-4" />
          </motion.button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
