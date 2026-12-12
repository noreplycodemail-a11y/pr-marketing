import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const clamp = (val, min, max) => Math.min(max, Math.max(min, val))
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * Coordinates a sticky scroll runway where a resting image frame expands from
 * `anchorRef` bounds to fill `stickyFrameRef`, holds briefly, and hands off
 * cleanly to the next section. Falls back to static layout on < 768px or
 * `prefers-reduced-motion: reduce`.
 */
export function useScrollZoomExpand() {
  const [desktopMotion, setDesktopMotion] = useState(false)
  const runwayRef = useRef(null)
  const stickyFrameRef = useRef(null)
  const anchorRef = useRef(null)
  const imageClipRef = useRef(null)
  const imageMediaRef = useRef(null)
  const textLayerRef = useRef(null)
  const captionLayerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const checkMode = () => {
      setDesktopMotion(window.innerWidth >= 768 && motionQuery.matches)
    }

    checkMode()
    window.addEventListener('resize', checkMode, { passive: true })
    motionQuery.addEventListener('change', checkMode)

    return () => {
      window.removeEventListener('resize', checkMode)
      motionQuery.removeEventListener('change', checkMode)
    }
  }, [])

  useLayoutEffect(() => {
    if (!desktopMotion) return

    const runwayEl = runwayRef.current
    const frameEl = stickyFrameRef.current
    const anchorEl = anchorRef.current
    const clipEl = imageClipRef.current
    const mediaEl = imageMediaRef.current
    const textEl = textLayerRef.current
    const captionEl = captionLayerRef.current

    if (!runwayEl || !frameEl || !anchorEl || !clipEl || !mediaEl || !textEl || !captionEl) {
      return
    }

    let rafId = null
    let isActive = true

    const applyFrame = () => {
      const runwayRect = runwayEl.getBoundingClientRect()
      const frameRect = frameEl.getBoundingClientRect()
      const anchorRect = anchorEl.getBoundingClientRect()

      const headerEl = document.querySelector('header')
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 76

      const maxTravel = Math.max(1, runwayRect.height - frameRect.height)
      const traveled = headerHeight - runwayRect.top
      const rawProgress = clamp(traveled / maxTravel, 0, 1)

      // Expand smoothly over first 78% of scroll runway, hold full-screen for last 22%
      const zoomProgress = clamp(rawProgress / 0.78, 0, 1)
      const eased = easeInOutCubic(zoomProgress)

      const baseTop = Math.max(0, anchorRect.top - frameRect.top)
      const baseRight = Math.max(0, frameRect.right - anchorRect.right)
      const baseBottom = Math.max(0, frameRect.bottom - anchorRect.bottom)
      const baseLeft = Math.max(0, anchorRect.left - frameRect.left)

      const inv = 1 - eased
      const radius = 16 * inv

      clipEl.style.clipPath = `inset(${baseTop * inv}px ${baseRight * inv}px ${baseBottom * inv}px ${baseLeft * inv}px round ${radius}px)`
      mediaEl.style.transform = `scale(${1 + eased * 0.08})`

      const textOpacity = 1 - clamp(zoomProgress * 1.9, 0, 1)
      textEl.style.opacity = String(textOpacity)
      textEl.style.pointerEvents = zoomProgress > 0.2 ? 'none' : 'auto'

      const captionOpacity = clamp((rawProgress - 0.65) / 0.25, 0, 1)
      captionEl.style.opacity = String(captionOpacity)
      captionEl.style.transform = `translate3d(0, ${(1 - captionOpacity) * 18}px, 0)`
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        applyFrame()
      })
    }

    applyFrame()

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
    resizeObserver.observe(anchorEl)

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

  return {
    desktopMotion,
    runwayRef,
    stickyFrameRef,
    anchorRef,
    imageClipRef,
    imageMediaRef,
    textLayerRef,
    captionLayerRef,
  }
}
