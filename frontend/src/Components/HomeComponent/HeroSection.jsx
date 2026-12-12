import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiPause, FiPlay } from 'react-icons/fi'
import heroPrStudioImg from '../../assets/hero-pr-studio.jpg'

const HeroSection = () => {
  const heroRef = useRef(null)
  const videoRef = useRef(null)
  const [stickyEnabled, setStickyEnabled] = useState(false)
  const [videoPaused, setVideoPaused] = useState(false)

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl || typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')

    const evaluateSticky = () => {
      if (!motionQuery.matches) {
        setStickyEnabled(false)
        setVideoPaused(true)
        videoRef.current?.pause()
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

  const toggleVideo = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play().catch(() => {})
      setVideoPaused(false)
    } else {
      video.pause()
      setVideoPaused(true)
    }
  }

  const scrollToNextSection = () => {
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
      className="hero-sticky-layer relative flex h-[calc(100dvh-var(--header-height,5rem))] min-h-[540px] items-center justify-center overflow-hidden bg-ink text-paper"
    >
      {/* Full-bleed IT & Tech studio floor video */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={heroPrStudioImg}
          className="size-full object-cover brightness-[0.82] contrast-[1.06] saturate-[0.88]"
        >
          <source src="/hero-it-office.mp4" type="video/mp4" />
        </video>

        {/* Focused radial vignette: keeps edges deep forest green while center stays crisp */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgb(23_40_38_/_0.35)_0%,rgb(23_40_38_/_0.78)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/85 to-transparent" />
      </div>

      {/* Minimal centered editorial statement */}
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <p className="hero-enter mb-4 text-[11px] font-semibold tracking-[0.26em] text-mint uppercase">
          PR · Brand Campaigns · Cultural Strategy
        </p>

        <h1 className="hero-enter font-serif text-[2.85rem] leading-[1.03] tracking-tight text-paper drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-[4.85rem]">
          Stories that shape{' '}
          <em className="font-serif italic text-mint">culture.</em>
        </h1>

        <p className="hero-enter-delay-1 mt-5 max-w-lg text-sm leading-relaxed text-paper/85 sm:text-base">
          Integrated public relations and brand marketing built for clarity,
          earned trust, and lasting momentum.
        </p>

        <button
          type="button"
          onClick={scrollToNextSection}
          aria-label="Scroll to next section"
          className="hero-enter-delay-2 mt-9 grid size-11 cursor-pointer place-items-center rounded-full border border-paper/40 bg-ink/40 text-paper backdrop-blur-md transition-colors hover:border-mint hover:bg-mint hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
        >
          <FiArrowDown aria-hidden="true" className="size-4" />
        </button>
      </div>

      {/* Subtle accessible video pause/play control (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={videoPaused ? 'Play background video' : 'Pause background video'}
        className="absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full border border-paper/30 bg-ink/60 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-paper/90 uppercase backdrop-blur-md transition-colors hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint sm:right-8 sm:bottom-7"
      >
        {videoPaused ? (
          <>
            <FiPlay aria-hidden="true" className="size-3" />
            <span>Play</span>
          </>
        ) : (
          <>
            <FiPause aria-hidden="true" className="size-3" />
            <span>Pause</span>
          </>
        )}
      </button>
    </section>
  )
}

export default HeroSection
