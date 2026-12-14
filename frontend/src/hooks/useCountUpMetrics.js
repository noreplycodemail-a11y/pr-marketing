import { useEffect, useRef, useState } from 'react'

/**
 * Animates numeric stat counters on first intersection using cubic ease-out,
 * honoring `prefers-reduced-motion: reduce` by rendering target totals directly.
 */
export function useCountUpMetrics(items, duration = 1200) {
  const containerRef = useRef(null)
  const [counts, setCounts] = useState(() => items.map((m) => m.target))
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    const allowsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    if (!allowsMotion) return

    let rafId = null

    const startCountUp = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      const startTime = performance.now()

      const tick = (now) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / duration)
        const eased = 1 - Math.pow(1 - t, 3)

        setCounts(items.map((m) => Math.round(m.target * eased)))
        if (t < 1) rafId = requestAnimationFrame(tick)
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

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [duration, items])

  return { containerRef, counts }
}
