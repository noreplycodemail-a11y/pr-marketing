import { useEffect, useId, useRef, useState } from 'react'

/**
 * Custom editorial monkey mascot with big cursor-tracking eyes.
 * Hovering startles it (wide-eyed shiver + raised cheeks/paws), and clicking
 * triggers a spring peekaboo hands-over-eyes jump. Static under reduced motion.
 */
const CultureWatcherMonkey = () => {
  const containerRef = useRef(null)
  const headRef = useRef(null)
  const leftPupilRef = useRef(null)
  const rightPupilRef = useRef(null)
  const isVisibleRef = useRef(false)
  const spookTimerRef = useRef(null)
  const clipLeftId = useId()
  const clipRightId = useId()

  const [isHovered, setIsHovered] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)
  const [isSpooked, setIsSpooked] = useState(false)

  useEffect(() => {
    const containerEl = containerRef.current
    if (!containerEl || typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const hoverQuery = window.matchMedia('(hover: hover)')

    let rafId = null
    let targetX = 0
    let targetY = 0
    let headTilt = 0

    const resetPose = () => {
      if (leftPupilRef.current) leftPupilRef.current.style.transform = 'translate3d(0, 0, 0)'
      if (rightPupilRef.current) rightPupilRef.current.style.transform = 'translate3d(0, 0, 0)'
      if (headRef.current) headRef.current.style.transform = 'rotate(0deg)'
    }

    const applyGaze = () => {
      rafId = null
      if (!motionQuery.matches) return

      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
      if (headRef.current) {
        headRef.current.style.transform = `rotate(${headTilt}deg)`
      }
    }

    const handlePointerMove = (event) => {
      if (!isVisibleRef.current || !motionQuery.matches) return

      const rect = containerEl.getBoundingClientRect()
      const eyeCenterX = rect.left + rect.width * 0.5
      const eyeCenterY = rect.top + rect.height * 0.48

      const dx = event.clientX - eyeCenterX
      const dy = event.clientY - eyeCenterY
      const angle = Math.atan2(dy, dx)
      const dist = Math.hypot(dx, dy)
      const clampedOffset = Math.min(8.5, dist / 26)

      targetX = Math.cos(angle) * clampedOffset
      targetY = Math.sin(angle) * clampedOffset
      headTilt = Math.max(-6, Math.min(6, (dx / Math.max(240, window.innerWidth * 0.35)) * 6))

      if (rafId === null) {
        rafId = requestAnimationFrame(applyGaze)
      }
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? false
        if (!isVisibleRef.current) resetPose()
      },
      { threshold: 0.05 },
    )
    visibilityObserver.observe(containerEl)

    let blinkTimeoutId = null
    const blinkIntervalId = window.setInterval(() => {
      if (!isVisibleRef.current || !motionQuery.matches) return
      setIsBlinking(true)
      blinkTimeoutId = window.setTimeout(() => setIsBlinking(false), 160)
    }, 4200)

    const onMotionChange = () => {
      if (!motionQuery.matches) {
        resetPose()
        setIsBlinking(false)
      }
    }

    if (hoverQuery.matches) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      motionQuery.removeEventListener('change', onMotionChange)
      window.clearInterval(blinkIntervalId)
      if (blinkTimeoutId) window.clearTimeout(blinkTimeoutId)
      if (spookTimerRef.current) window.clearTimeout(spookTimerRef.current)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  const triggerSpookReaction = () => {
    if (spookTimerRef.current) window.clearTimeout(spookTimerRef.current)
    setIsSpooked(true)
    spookTimerRef.current = window.setTimeout(() => {
      setIsSpooked(false)
    }, 1150)
  }

  const startled = isHovered || isSpooked
  const pawPose = isSpooked ? 'cover' : isHovered ? 'peek' : 'rest'

  return (
    <div ref={containerRef} className="mt-3 flex justify-center sm:mt-4">
      <button
        type="button"
        onClick={triggerSpookReaction}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Veridian studio monkey watching your cursor — hover or click to startle"
        className={`group relative cursor-pointer rounded-3xl p-1 transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none ${
          isSpooked ? '-translate-y-2' : startled ? '-translate-y-1' : 'translate-y-0'
        }`}
      >
        <svg
          viewBox="0 0 220 215"
          fill="none"
          className="h-44 w-48 drop-shadow-[0_14px_24px_rgba(11,25,54,0.14)] sm:h-52 sm:w-56"
        >
          <defs>
            <clipPath id={clipLeftId}>
              <circle cx="84" cy="100" r="20.5" />
            </clipPath>
            <clipPath id={clipRightId}>
              <circle cx="136" cy="100" r="20.5" />
            </clipPath>
          </defs>

          {/* Soft Warm Orange Studio Halo */}
          <circle
            cx="110"
            cy="112"
            r="82"
            fill="#FFA646"
            className={`origin-center transition-transform duration-300 motion-reduce:transition-none ${
              startled ? 'scale-[1.08] opacity-85' : 'scale-100 opacity-55'
            }`}
          />

          {/* Tiny Startled Spark Lines & Sweat Drop on Hover/Click */}
          {startled && (
            <g>
              <path
                d="M52 40L44 26M64 33L61 20M168 40L176 26M156 33L159 20"
                stroke="#1D4ED8"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M174 62C174 62 181 71 181 75.5C181 79.4 177.8 82.5 174 82.5C170.2 82.5 167 79.4 167 75.5C167 71 174 62 174 62Z"
                fill="#93C5FD"
                stroke="#1D4ED8"
                strokeWidth="2.2"
              />
            </g>
          )}

          {/* Tiny Royal Blue Studio Collar / Shoulders */}
          <path
            d="M58 193C62 163 82 151 110 151C138 151 158 163 162 193"
            fill="#1D4ED8"
            stroke="#0B1936"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M95 153L110 170L125 153"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Startle Shiver Wrapper + Head Assembly */}
          <g className={startled ? 'monkey-startled' : ''}>
            <g
              ref={headRef}
              style={{ transformOrigin: '110px 109px' }}
              className="transition-transform duration-150 ease-out motion-reduce:transition-none"
            >
              {/* Left & Right Ears (flatten/perk dynamically when startled) */}
              <g
                className={`origin-[46px_101px] transition-transform duration-300 motion-reduce:transition-none ${
                  isSpooked ? 'rotate-12' : startled ? '-rotate-12 scale-105' : 'rotate-0'
                }`}
              >
                <circle cx="44" cy="101" r="23" fill="#5C3D2E" stroke="#0B1936" strokeWidth="3.5" />
                <circle cx="45" cy="101" r="13.5" fill="#F2D8C2" />
              </g>

              <g
                className={`origin-[174px_101px] transition-transform duration-300 motion-reduce:transition-none ${
                  isSpooked ? '-rotate-12' : startled ? 'rotate-12 scale-105' : 'rotate-0'
                }`}
              >
                <circle cx="176" cy="101" r="23" fill="#5C3D2E" stroke="#0B1936" strokeWidth="3.5" />
                <circle cx="175" cy="101" r="13.5" fill="#F2D8C2" />
              </g>

              {/* Head Crown + Cheeky Hair Tuft */}
              <path
                d="M97 46C103 26 124 24 130 39C119 37 115 41 113 47Z"
                fill="#5C3D2E"
                stroke="#0B1936"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <circle cx="110" cy="103" r="60" fill="#5C3D2E" stroke="#0B1936" strokeWidth="3.5" />

              {/* Warm Heart-Shaped Monkey Face Mask */}
              <ellipse
                cx="110"
                cy="130"
                rx="47"
                ry="31"
                fill="#F2D8C2"
                stroke="#0B1936"
                strokeWidth="2.8"
              />
              <circle cx="84" cy="101" r="28" fill="#F2D8C2" />
              <circle cx="136" cy="101" r="28" fill="#F2D8C2" />

              {/* Raised Surprised Eyebrows */}
              <g
                className={`transition-transform duration-200 motion-reduce:transition-none ${
                  startled ? '-translate-y-2.5' : 'translate-y-0'
                }`}
              >
                <path
                  d="M66 71C76 64 91 64 99 71"
                  stroke="#0B1936"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M121 71C129 64 144 64 154 71"
                  stroke="#0B1936"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Big Expressive Left Eye (wide-eyed tiny pupil when startled) */}
              <circle cx="84" cy="100" r="21" fill="#FFFFFF" stroke="#0B1936" strokeWidth="3.5" />
              <g clipPath={`url(#${clipLeftId})`}>
                <g ref={leftPupilRef} style={{ willChange: 'transform' }}>
                  <g
                    className={`origin-[84px_100px] transition-transform duration-200 motion-reduce:transition-none ${
                      startled ? 'scale-75' : 'scale-100'
                    }`}
                  >
                    <circle cx="84" cy="100" r="11.5" fill="#1D4ED8" />
                    <circle cx="84" cy="100" r="7" fill="#0B1936" />
                    <circle cx="88" cy="95.5" r="3.2" fill="#FFFFFF" />
                    <circle cx="80.5" cy="103.5" r="1.4" fill="#FFA646" />
                  </g>
                </g>
              </g>

              {/* Big Expressive Right Eye */}
              <circle cx="136" cy="100" r="21" fill="#FFFFFF" stroke="#0B1936" strokeWidth="3.5" />
              <g clipPath={`url(#${clipRightId})`}>
                <g ref={rightPupilRef} style={{ willChange: 'transform' }}>
                  <g
                    className={`origin-[136px_100px] transition-transform duration-200 motion-reduce:transition-none ${
                      startled ? 'scale-75' : 'scale-100'
                    }`}
                  >
                    <circle cx="136" cy="100" r="11.5" fill="#1D4ED8" />
                    <circle cx="136" cy="100" r="7" fill="#0B1936" />
                    <circle cx="140" cy="95.5" r="3.2" fill="#FFFFFF" />
                    <circle cx="132.5" cy="103.5" r="1.4" fill="#FFA646" />
                  </g>
                </g>
              </g>

              {/* Natural Blink Eyelids */}
              {isBlinking && !startled && (
                <g>
                  <circle cx="84" cy="100" r="21" fill="#F2D8C2" stroke="#0B1936" strokeWidth="3.5" />
                  <path
                    d="M66 101C74 108 94 108 102 101"
                    stroke="#0B1936"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="136" cy="100" r="21" fill="#F2D8C2" stroke="#0B1936" strokeWidth="3.5" />
                  <path
                    d="M118 101C126 108 146 108 154 101"
                    stroke="#0B1936"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* Rosy Cheeks */}
              <ellipse cx="64" cy="126" rx="8.5" ry="4.5" fill="#E89E8D" opacity="0.55" />
              <ellipse cx="156" cy="126" rx="8.5" ry="4.5" fill="#E89E8D" opacity="0.55" />

              {/* Cute Nostrils */}
              <ellipse cx="104" cy="123" rx="3" ry="2" fill="#4A3327" />
              <ellipse cx="116" cy="123" rx="3" ry="2" fill="#4A3327" />

              {/* Mouth: Relaxed Smirk -> Shocked "O" Gasp when startled! */}
              {startled ? (
                <ellipse
                  cx="110"
                  cy="141"
                  rx="8.5"
                  ry="10.5"
                  fill="#0B1936"
                  stroke="#0B1936"
                  strokeWidth="2.5"
                />
              ) : (
                <path
                  d="M94 139C103 148 117 148 126 139"
                  stroke="#0B1936"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              )}

              {/* Spring-Animated Paws (peek near chin on hover, cover eyes on click!) */}
              <g data-pose={pawPose} className="monkey-paws-spring">
                {/* Left Paw */}
                <g transform="rotate(-12 78 126)">
                  <rect
                    x="57"
                    y="108"
                    width="38"
                    height="46"
                    rx="19"
                    fill="#5C3D2E"
                    stroke="#0B1936"
                    strokeWidth="3.5"
                  />
                  <ellipse cx="76" cy="124" rx="11" ry="12" fill="#F2D8C2" />
                </g>

                {/* Right Paw */}
                <g transform="rotate(12 142 126)">
                  <rect
                    x="125"
                    y="108"
                    width="38"
                    height="46"
                    rx="19"
                    fill="#5C3D2E"
                    stroke="#0B1936"
                    strokeWidth="3.5"
                  />
                  <ellipse cx="144" cy="124" rx="11" ry="12" fill="#F2D8C2" />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  )
}

export default CultureWatcherMonkey
