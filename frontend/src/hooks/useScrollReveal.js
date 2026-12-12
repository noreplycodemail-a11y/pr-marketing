import { useEffect } from 'react'

/**
 * Progressive enhancement fallback for `.reveal-on-scroll`, `.reveal-from-left`,
 * `.reveal-from-right`, `.scroll-shift-left`, and `.scroll-shift-right`
 * in browsers lacking native CSS `animation-timeline: view()`.
 */
export function useScrollReveal(dependencyKey) {
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    const allowsMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches

    if (supportsScrollTimeline || !allowsMotion) {
      return
    }

    const targets = Array.from(
      document.querySelectorAll(
        '.reveal-on-scroll, .reveal-scale-up, .reveal-clip-up, .reveal-from-left, .reveal-from-right',
      ),
    )

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible')
            revealObserver.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    for (const el of targets) {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        el.setAttribute('data-reveal', 'visible')
      } else {
        el.setAttribute('data-reveal', 'pending')
        revealObserver.observe(el)
      }
    }

    // Horizontal scrub fallback for opposing ribbons when scroll-timeline is unavailable
    const shiftEls = Array.from(
      document.querySelectorAll('.scroll-shift-left, .scroll-shift-right'),
    )
    const activeShifts = new Set()

    const updateHorizontalShifts = () => {
      const vh = window.innerHeight || 1
      for (const el of activeShifts) {
        const rect = el.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)))
        const offset = (progress - 0.5) * 12
        const dir = el.classList.contains('scroll-shift-left') ? -1 : 1
        el.style.transform = `translate3d(${dir * offset}%, 0, 0)`
      }
    }

    const shiftObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeShifts.add(entry.target)
          } else {
            activeShifts.delete(entry.target)
          }
        }
        updateHorizontalShifts()
      },
      { threshold: 0 },
    )

    for (const el of shiftEls) {
      shiftObserver.observe(el)
    }

    window.addEventListener('scroll', updateHorizontalShifts, { passive: true })

    return () => {
      revealObserver.disconnect()
      shiftObserver.disconnect()
      window.removeEventListener('scroll', updateHorizontalShifts)
    }
  }, [dependencyKey])
}
