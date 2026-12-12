import { useEffect, useRef, useState } from 'react'

/**
 * Stacked CSS `position: sticky` wrapper so each section pins once fully visible
 * while the next higher z-index section slides up over it.
 * Falls back to normal scrolling on mobile (< 768px) and reduced motion.
 */
const StickyStackLayer = ({ zIndex = 20, topShadow = true, className = '', children }) => {
  const layerRef = useRef(null)
  const [stickyEnabled, setStickyEnabled] = useState(false)

  useEffect(() => {
    const el = layerRef.current
    if (!el || typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')

    const updateStickyGeometry = () => {
      if (!motionQuery.matches || window.innerWidth < 768) {
        setStickyEnabled(false)
        el.style.removeProperty('--sticky-top')
        return
      }

      const headerEl = document.querySelector('header')
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 80
      document.documentElement.style.setProperty('--header-height', `${headerHeight}px`)

      const sectionHeight = el.offsetHeight
      // If section fits below header, stick at headerHeight; if taller, stick when its bottom meets viewport bottom
      const stickyTop = Math.min(headerHeight, window.innerHeight - sectionHeight)
      el.style.setProperty('--sticky-top', `${stickyTop}px`)
      setStickyEnabled(true)
    }

    updateStickyGeometry()

    const resizeObserver = new ResizeObserver(updateStickyGeometry)
    resizeObserver.observe(el)
    const headerEl = document.querySelector('header')
    if (headerEl) resizeObserver.observe(headerEl)

    window.addEventListener('resize', updateStickyGeometry, { passive: true })
    motionQuery.addEventListener('change', updateStickyGeometry)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateStickyGeometry)
      motionQuery.removeEventListener('change', updateStickyGeometry)
    }
  }, [])

  return (
    <div
      ref={layerRef}
      data-sticky-enabled={stickyEnabled}
      style={{ zIndex }}
      className={`sticky-stack-layer ${topShadow ? 'shadow-[0_-24px_60px_-18px_rgba(23,40,38,0.32)]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

export default StickyStackLayer
