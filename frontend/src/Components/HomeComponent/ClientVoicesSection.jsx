import { useEffect, useState } from 'react'
import { FiPause, FiPlay, FiRefreshCw } from 'react-icons/fi'
import { partnerBrandSlots } from '../../data/homeData'

const BrandLogoMark = ({ brand }) => {
  switch (brand.variant) {
    case 'highway-crest':
      return (
        <div className="flex flex-col items-center">
          <svg aria-hidden="true" viewBox="0 0 88 58" className="h-12 w-20">
            <path d="M8 26L78 12L82 22L10 38Z" fill={brand.primary} />
            <path d="M12 12L46 10L80 42L62 50L34 50L12 24Z" fill="#CBD5E1" stroke={brand.primary} strokeWidth="2.5" />
            <path d="M22 14L66 46" stroke={brand.accent} strokeWidth="4" strokeLinecap="round" />
            <rect x="14" y="34" width="38" height="14" rx="2" fill={brand.primary} />
            <text
              x="33"
              y="44"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              {brand.name}
            </text>
          </svg>
        </div>
      )

    case 'script-crimson':
      return (
        <span
          style={{ color: brand.color }}
          className="font-serif text-[1.4rem] font-bold italic tracking-[-0.03em] sm:text-[1.55rem]"
        >
          {brand.name}
        </span>
      )

    case 'dual-tone-split':
      return (
        <div className="text-left leading-none">
          <div className="flex items-baseline font-sans text-lg font-extrabold tracking-tight sm:text-xl">
            <span style={{ color: brand.leadColor }} className="font-semibold">
              {brand.lead}
            </span>
            <span style={{ color: brand.restColor }}>{brand.rest}</span>
            <sup style={{ color: brand.restColor }} className="ml-0.5 text-[8px] font-bold">
              ®
            </sup>
          </div>
          <span className="mt-1 block text-right text-[8.5px] font-medium text-ink/60">
            {brand.sub}
          </span>
        </div>
      )

    case 'mosaic-burst':
      return (
        <div className="flex items-center gap-2">
          <span
            style={{ color: brand.color }}
            className="font-sans text-[1.45rem] font-extrabold tracking-[0.04em]"
          >
            {brand.name}
          </span>
          <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 shrink-0">
            <rect x="12" y="2" width="4" height="4" rx="1" fill="#E11D48" />
            <rect x="12" y="8" width="4" height="4" rx="1" fill="#F97316" />
            <rect x="12" y="16" width="4" height="4" rx="1" fill="#0EA5E9" />
            <rect x="12" y="22" width="4" height="4" rx="1" fill="#1D4ED8" />
            <rect x="2" y="12" width="4" height="4" rx="1" fill="#16A34A" />
            <rect x="7" y="12" width="4" height="4" rx="1" fill="#EAB308" />
            <rect x="17" y="12" width="4" height="4" rx="1" fill="#EC4899" />
            <rect x="22" y="12" width="4" height="4" rx="1" fill="#0B1936" />
            <rect x="7" y="7" width="3.5" height="3.5" rx="1" fill="#14B8A6" />
            <rect x="17.5" y="17.5" width="3.5" height="3.5" rx="1" fill="#8B5CF6" />
          </svg>
        </div>
      )

    case 'seal-crest':
      return (
        <div className="flex flex-col items-center text-center">
          <svg aria-hidden="true" viewBox="0 0 44 44" className="mb-1 size-10">
            <circle cx="22" cy="18" r="10" fill={brand.gold} opacity="0.22" />
            <path
              d="M22 4L25 11L32 9L29 16L35 20L28 23L30 30H14L16 23L9 20L15 16L12 9L19 11Z"
              fill={brand.gold}
            />
            <rect x="12" y="32" width="20" height="4" rx="2" fill={brand.gold} />
          </svg>
          <span
            style={{ color: brand.text }}
            className="font-sans text-[13px] font-extrabold tracking-[-0.01em]"
          >
            {brand.name}
          </span>
        </div>
      )

    case 'magenta-swirl':
      return (
        <div className="relative flex items-end justify-center pt-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 48 36"
            className="absolute -top-1 right-0 h-8 w-11"
          >
            <path
              d="M6 28C16 26 30 22 36 12C40 6 33 2 27 6C21 10 24 19 32 17"
              fill="none"
              stroke={brand.color}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
          <span
            style={{ color: brand.color }}
            className="font-sans text-[1.9rem] leading-none font-extrabold tracking-[-0.04em]"
          >
            {brand.name}
          </span>
        </div>
      )

    case 'smile-curve':
      return (
        <div className="flex flex-col items-center">
          <span
            style={{ color: brand.text }}
            className="font-sans text-[1.75rem] leading-none font-extrabold tracking-[-0.04em]"
          >
            {brand.name}
          </span>
          <svg aria-hidden="true" viewBox="0 0 110 22" className="mt-0.5 h-4 w-24">
            <path
              d="M12 5C34 18 70 18 96 6"
              fill="none"
              stroke={brand.curve}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M88 4L98 6L92 14"
              fill="none"
              stroke={brand.curve}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )

    case 'bold-cobalt':
      return (
        <span
          style={{ color: brand.color }}
          className="font-sans text-[1.75rem] font-black tracking-[0.06em] uppercase"
        >
          {brand.name}
        </span>
      )

    case 'emerald-emblem':
      return (
        <div className="inline-flex flex-col items-end">
          <div className="flex items-center font-sans text-[1.5rem] leading-none font-bold tracking-[-0.03em] text-ink">
            <span>{brand.left}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 28"
              className="-mx-0.5 size-6"
              style={{ color: brand.accent }}
            >
              <circle cx="12" cy="5.5" r="3" fill="currentColor" />
              <path
                d="M4 11L12 14L20 11L15 18L19 26L12 21L5 26L9 18Z"
                fill="currentColor"
              />
            </svg>
            <span>{brand.right}</span>
            <sup className="ml-0.5 text-[8px] font-semibold">®</sup>
          </div>
          <span className="-mt-0.5 text-[9.5px] font-semibold tracking-[0.04em] text-ink/70">
            {brand.sub}
          </span>
        </div>
      )

    case 'athletic-navy':
      return (
        <span
          style={{ color: brand.color }}
          className="font-sans text-[1.45rem] font-black tracking-[0.1em] uppercase"
        >
          {brand.name}
        </span>
      )

    case 'cyan-block-dot':
      return (
        <div className="inline-flex items-baseline font-sans text-[2.2rem] leading-none font-bold tracking-[-0.05em]">
          <span className="relative inline-block" style={{ color: brand.text }}>
            <span>{brand.lead}</span>
            {brand.lead === 'i' && (
              <span
                aria-hidden="true"
                style={{ backgroundColor: brand.dot }}
                className="absolute top-1 left-1/2 size-2 -translate-x-1/2 rounded-[1px]"
              />
            )}
          </span>
          <span style={{ color: brand.text }}>{brand.rest}</span>
          <span style={{ color: brand.dot }}>.</span>
        </div>
      )

    case 'teal-globe':
      return (
        <div className="flex items-center gap-2.5 text-left" style={{ color: brand.color }}>
          <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="size-9 shrink-0">
            <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="20" cy="20" rx="8" ry="17" stroke="currentColor" strokeWidth="1.6" />
            <line x1="3" y1="13" x2="37" y2="13" stroke="currentColor" strokeWidth="1.6" />
            <line x1="3" y1="20" x2="37" y2="20" stroke="currentColor" strokeWidth="1.6" />
            <line x1="3" y1="27" x2="37" y2="27" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <div className="font-serif text-[13px] leading-[1.08] font-bold">
            {brand.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>
      )

    case 'plum-gold-seal':
      return (
        <div
          style={{ backgroundColor: brand.bg }}
          className="flex size-16 flex-col items-center justify-center rounded-sm p-2 shadow-sm"
        >
          <svg aria-hidden="true" viewBox="0 0 36 36" className="size-8" style={{ color: brand.gold }}>
            <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
            <polygon points="18,4 22,14 32,18 22,22 18,32 14,22 4,18 14,14" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="3" fill="currentColor" />
          </svg>
          <span className="mt-1 text-[7.5px] font-semibold tracking-[0.18em] text-white uppercase">
            {brand.name}
          </span>
        </div>
      )

    case 'overlapping-orbs':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 96 60"
          className="h-14 w-24"
        >
          <circle cx="33" cy="30" r="24" fill={brand.left} />
          <circle cx="63" cy="30" r="24" fill={brand.right} fillOpacity="0.88" />
        </svg>
      )

    case 'slate-interlock':
    default:
      return (
        <div className="flex items-baseline gap-0.5 font-sans text-[1.5rem] font-semibold tracking-[-0.04em]">
          <span style={{ color: brand.accent }}>{brand.name.slice(0, 2)}</span>
          <span style={{ color: brand.color }}>{brand.name.slice(2)}</span>
          <sup style={{ color: brand.color }} className="ml-0.5 text-[8px]">
            ®
          </sup>
        </div>
      )
  }
}

const ClientVoicesSection = () => {
  const [tileTurns, setTileTurns] = useState(() => partnerBrandSlots.map(() => 0))
  const [paused, setPaused] = useState(false)
  const [singleClickIdx, setSingleClickIdx] = useState(null)

  // Synchronized diagonal wave flip across all 15 colorful brand slots
  useEffect(() => {
    if (paused || typeof window === 'undefined') return
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return

    const interval = window.setInterval(() => {
      setSingleClickIdx(null)
      setTileTurns((prev) => prev.map((turn) => turn + 1))
    }, 3600)

    return () => window.clearInterval(interval)
  }, [paused])

  const handleFlipAll = () => {
    setSingleClickIdx(null)
    setTileTurns((prev) => prev.map((turn) => turn + 1))
  }

  const handleTileFlip = (idx) => {
    setSingleClickIdx(idx)
    setTileTurns((prev) => prev.map((turn, i) => (i === idx ? turn + 1 : turn)))
  }

  return (
    <section
      aria-labelledby="partner-brands-heading"
      className="relative overflow-x-clip bg-white py-20 text-ink lg:py-28"
    >
      {/* Subtle Clean Background Depth Without Boxy Card Borders */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-drift-slow absolute -top-32 right-[10%] size-[26rem] rounded-full bg-mint/18 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-32 left-[8%] size-[26rem] rounded-full bg-brand/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered Agency Statement + Subtle Playback Controls */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
            Partner Roster
          </p>
          <h2
            id="partner-brands-heading"
            className="mt-3 font-display text-2xl leading-[1.35] font-normal tracking-[-0.015em] text-ink sm:text-3xl"
          >
            From category-defining startups to global enterprises, we build earned authority for
            brands ready to <span className="font-semibold text-brand">shine through the noise.</span>
          </h2>

          <div className="mt-6 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleFlipAll}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiRefreshCw aria-hidden="true" className="size-3.5" />
              <span>Flip Roster</span>
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play brand flip animation' : 'Pause brand flip animation'}
              className="grid size-8 place-items-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {paused ? (
                <FiPlay aria-hidden="true" className="size-3" />
              ) : (
                <FiPause aria-hidden="true" className="size-3" />
              )}
            </button>
          </div>
        </div>

        {/* 5x3 Full-Color Frameless 3D-Flipping Partner Brand Showcase */}
        <div className="grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-12">
          {partnerBrandSlots.map((slot, idx) => {
            const turn = tileTurns[idx]
            const showingBack = turn % 2 === 1
            const activeLabel = showingBack
              ? slot.back.name || slot.back.rest || slot.back.lines?.join(' ') || 'Brand partner'
              : slot.front.name || slot.front.rest || slot.front.lines?.join(' ') || 'Brand partner'
            const row = Math.floor(idx / 5)
            const col = idx % 5
            const delayMs = singleClickIdx === idx ? 0 : (row + col) * 65

            return (
              <div key={slot.id} className="brand-flip-scene">
                <button
                  type="button"
                  onClick={() => handleTileFlip(idx)}
                  aria-label={`${activeLabel} — click to flip brand`}
                  className="group/tile relative block h-24 w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:h-28"
                >
                  <div
                    style={{
                      transform: `rotateX(${turn * 180}deg)`,
                      transitionDelay: `${delayMs}ms`,
                    }}
                    className="brand-flip-card relative h-full w-full"
                  >
                    {/* Front Face (frameless full-color logo) */}
                    <div
                      aria-hidden={showingBack}
                      className="brand-flip-face absolute inset-0 flex items-center justify-center px-2"
                    >
                      <div className="brand-mark-hover">
                        <BrandLogoMark brand={slot.front} />
                      </div>
                    </div>

                    {/* Back Face (frameless full-color logo) */}
                    <div
                      aria-hidden={!showingBack}
                      className="brand-flip-face brand-flip-face-back absolute inset-0 flex items-center justify-center px-2"
                    >
                      <div className="brand-mark-hover">
                        <BrandLogoMark brand={slot.back} />
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ClientVoicesSection
