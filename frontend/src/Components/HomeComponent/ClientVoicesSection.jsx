import { useEffect, useState } from 'react'
import { FiPause, FiPlay, FiRefreshCw } from 'react-icons/fi'
import { partnerBrandSlots } from '../../data/homeData'

const BrandLogoMark = ({ brand }) => {
  switch (brand.variant) {
    case 'dots-mark':
      return (
        <div className="flex items-center gap-2.5 text-ink">
          <div className="text-left leading-none">
            <span className="block text-[9px] font-bold tracking-[0.22em] text-ink/70 uppercase">
              {brand.eyebrow}
            </span>
            <span className="mt-0.5 block font-sans text-[1.85rem] font-extrabold tracking-[-0.05em]">
              {brand.name}
            </span>
            <span className="mt-0.5 block text-right text-[8px] font-semibold tracking-[0.18em] text-ink/65 uppercase">
              {brand.sub}
            </span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="size-8 shrink-0 text-ink/80 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <circle cx="10" cy="11" r="4.5" fill="currentColor" opacity="0.65" />
            <circle cx="23" cy="8" r="3" fill="currentColor" />
            <circle cx="24" cy="21" r="6" fill="currentColor" />
            <circle cx="9" cy="26" r="3.5" fill="currentColor" opacity="0.5" />
          </svg>
        </div>
      )

    case 'flourish-serif':
      return (
        <div className="relative text-center text-ink">
          <svg
            aria-hidden="true"
            viewBox="0 0 90 22"
            className="mx-auto -mb-2 h-4 w-16 text-ink/75 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <path
              d="M22 18C34 5 54 3 72 8C57 9 43 13 28 20Z"
              fill="currentColor"
            />
          </svg>
          <span className="block font-serif text-[1.8rem] font-medium tracking-[-0.025em]">
            {brand.name}
          </span>
          <span className="block text-[9px] font-medium tracking-[0.08em] text-ink/60">
            {brand.sub}
          </span>
        </div>
      )

    case 'condensed-stack':
      return (
        <div className="text-left leading-[0.9] text-ink">
          <span className="block font-serif text-[10px] font-semibold italic text-ink/70">
            {brand.eyebrow}
          </span>
          <span className="mt-1 block font-sans text-[1.45rem] font-black tracking-[-0.04em] uppercase">
            {brand.name.split(' ')[0]}
          </span>
          <span className="block font-sans text-[1.45rem] font-black tracking-[-0.04em] uppercase">
            {brand.name.split(' ')[1]}
            <sup className="ml-0.5 text-[9px] font-semibold">®</sup>
          </span>
        </div>
      )

    case 'crest-top':
      return (
        <div className="flex flex-col items-center text-center text-ink/75 transition-colors duration-300 group-hover/tile:text-ink">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 36"
            fill="none"
            className="mb-1.5 size-7 text-ink/65 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <polygon
              points="20,2 34,11 30,28 20,34 10,28 6,11"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M20 2V34M6 11L34 11M10 28L20 11L30 28"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="font-sans text-lg font-medium tracking-[0.2em]">
            {brand.name}
          </span>
          <span className="mt-0.5 text-[7.5px] font-semibold tracking-[0.22em] text-ink/50 uppercase">
            {brand.sub}
          </span>
        </div>
      )

    case 'ribbon-inline':
      return (
        <div className="flex items-center gap-2 text-ink">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 32"
            className="size-7 text-ink/75 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <polygon points="3,4 15,10 15,28 3,22" fill="currentColor" opacity="0.55" />
            <polygon points="18,4 33,28 22,28 18,19" fill="currentColor" />
          </svg>
          <span className="font-sans text-[1.75rem] font-bold tracking-[-0.04em]">
            {brand.name}
          </span>
        </div>
      )

    case 'oval-heritage':
      return (
        <div className="flex flex-col items-center text-center text-ink">
          <span className="inline-block rounded-full border border-ink/55 px-3 py-0.5 text-[9px] font-extrabold tracking-[0.16em] uppercase transition-colors duration-300 group-hover/tile:border-brand group-hover/tile:text-brand">
            {brand.eyebrow}
          </span>
          <span className="mt-1 font-serif text-[1.7rem] leading-none font-semibold italic tracking-[-0.02em]">
            {brand.name}
          </span>
        </div>
      )

    case 'emblem-stacked':
      return (
        <div className="flex items-center gap-2.5 text-ink/85">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="size-8 shrink-0 text-ink/80 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <path
              d="M6 12L12 5H24L30 12V28L23 32V20L18 23L13 20V32L6 28V12Z"
              fill="currentColor"
            />
          </svg>
          <div className="text-left leading-[0.95]">
            <span className="block font-sans text-xl font-black tracking-[0.06em] uppercase">
              {brand.name}
            </span>
            <span className="mt-0.5 block font-sans text-[11px] font-bold tracking-[0.22em] text-ink/70 uppercase">
              {brand.sub}
            </span>
          </div>
        </div>
      )

    case 'calligraphic-wing':
      return (
        <div className="flex flex-col items-center text-center text-ink/85">
          <span className="font-serif text-[2rem] leading-none italic tracking-[-0.02em]">
            {brand.name}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 48 16"
            className="mt-1 h-3.5 w-10 text-ink/45 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <path
              d="M6 12C14 3 28 3 42 7C31 11 19 14 6 12Z"
              fill="currentColor"
            />
          </svg>
        </div>
      )

    case 'script-spark':
      return (
        <div className="relative flex items-center gap-1.5 text-ink">
          <div className="text-left leading-tight">
            <span className="block font-serif text-[1.55rem] font-semibold italic tracking-[-0.02em]">
              {brand.name}
            </span>
            <span className="block text-right text-[10px] font-medium tracking-[0.04em] text-ink/65">
              {brand.sub}
            </span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="-mt-3 size-4 text-ink/70 transition-colors duration-300 group-hover/tile:text-brand"
          >
            <path
              d="M12 4C16 2 20 5 19 9C18 13 13 13 12 19C11 13 6 13 5 9C4 5 8 2 12 4Z"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </div>
      )

    case 'boxed-italic':
      return (
        <div className="flex items-center gap-2 text-ink/75 transition-colors duration-300 group-hover/tile:text-ink">
          <span className="grid size-6 shrink-0 place-items-center rounded border-2 border-current text-[11px] font-black transition-colors duration-300 group-hover/tile:border-brand group-hover/tile:text-brand">
            {brand.badge}
          </span>
          <div className="leading-none">
            <span className="block font-sans text-[1.35rem] font-extrabold italic tracking-[0.04em]">
              {brand.name}
              <sup className="ml-0.5 text-[8px] not-italic">®</sup>
            </span>
            <span className="mt-0.5 block text-right font-serif text-[10px] italic text-ink/55">
              {brand.sub}
            </span>
          </div>
        </div>
      )

    case 'slash-dynamic':
      return (
        <div className="inline-flex flex-col items-end text-ink">
          <div className="flex items-center font-sans text-xl font-black italic tracking-[0.04em]">
            <span
              aria-hidden="true"
              className="mr-1.5 inline-block h-6 w-1.5 -skew-x-12 bg-ink transition-colors duration-300 group-hover/tile:bg-brand"
            />
            <span>{brand.name}</span>
          </div>
          <span className="-mt-0.5 text-[9px] font-semibold tracking-[0.06em] text-ink/65">
            {brand.sub}
          </span>
        </div>
      )

    case 'outline-display':
    default:
      return (
        <div className="text-center">
          <span
            className="text-outline-ink font-sans text-[1.85rem] font-black italic tracking-[-0.03em] drop-shadow-[2px_2px_0_rgba(23,40,38,0.85)] transition-all duration-300 group-hover/tile:drop-shadow-[2px_2px_0_var(--color-brand)]"
          >
            {brand.name}
            <sup className="ml-0.5 text-[9px] font-bold not-italic text-ink">
              {brand.sub}
            </sup>
          </span>
        </div>
      )
  }
}

const ClientVoicesSection = () => {
  const [tileTurns, setTileTurns] = useState(() => partnerBrandSlots.map(() => 0))
  const [paused, setPaused] = useState(false)
  const [singleClickIdx, setSingleClickIdx] = useState(null)

  // Synchronized diagonal wave flip across all 12 brand slots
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

  const tileFaceClasses =
    'brand-flip-face absolute inset-0 flex items-center justify-center rounded-2xl border border-ink/8 bg-white/95 px-4 shadow-[0_10px_28px_-18px_rgba(23,40,38,0.18)] transition-[border-color,background-color,box-shadow] duration-300 group-hover/tile:border-brand/30 group-hover/tile:bg-white group-hover/tile:shadow-[0_18px_40px_-20px_rgba(23,98,83,0.28)]'

  return (
    <section
      aria-labelledby="partner-brands-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-paper via-[#F7F5EE] to-white py-20 text-ink lg:py-28"
    >
      {/* Layered Architectural Grid, Orbital Linework & Ambient Mint/Emerald Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-light absolute inset-0 opacity-75" />
        <div className="bg-drift-slow absolute -top-28 right-[8%] size-[28rem] rounded-full bg-mint/35 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-32 left-[4%] size-[30rem] rounded-full bg-brand/10 blur-3xl" />

        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="scroll-shift-left absolute inset-0 size-full text-ink/[0.06]"
        >
          <circle cx="720" cy="360" r="240" stroke="currentColor" strokeWidth="1" />
          <circle cx="720" cy="360" r="380" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="720" cy="360" r="540" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="360" x2="1440" y2="360" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Minimal Header + Playback / Manual Flip Controls */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Trusted By Category Leaders
            </p>
            <h2
              id="partner-brands-heading"
              className="mt-2 font-serif text-3xl leading-[1.1] tracking-tight text-ink sm:text-4xl"
            >
              Brands we shape across{' '}
              <em className="italic text-brand">press &amp; culture.</em>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleFlipAll}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/85 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-ink uppercase shadow-xs transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiRefreshCw aria-hidden="true" className="size-3.5" />
              <span>Flip Roster</span>
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play brand flip animation' : 'Pause brand flip animation'}
              className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white/85 text-ink shadow-xs transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {paused ? (
                <FiPlay aria-hidden="true" className="size-3.5" />
              ) : (
                <FiPause aria-hidden="true" className="size-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* 4x3 3D-Flipping Partner Brand Roster */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {partnerBrandSlots.map((slot, idx) => {
            const turn = tileTurns[idx]
            const showingBack = turn % 2 === 1
            const activeBrand = showingBack ? slot.back : slot.front
            const row = Math.floor(idx / 4)
            const col = idx % 4
            const delayMs = singleClickIdx === idx ? 0 : (row + col) * 75

            return (
              <div key={slot.id} className="brand-flip-scene">
                <button
                  type="button"
                  onClick={() => handleTileFlip(idx)}
                  aria-label={`${activeBrand.name}${activeBrand.sub ? ` ${activeBrand.sub}` : ''} — click to flip brand`}
                  className="group/tile relative block h-32 w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-36"
                >
                  <div
                    style={{
                      transform: `rotateX(${turn * 180}deg)`,
                      transitionDelay: `${delayMs}ms`,
                    }}
                    className="brand-flip-card relative h-full w-full"
                  >
                    {/* Front Face */}
                    <div aria-hidden={showingBack} className={tileFaceClasses}>
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 size-1.5 rounded-full bg-ink/12 transition-colors duration-300 group-hover/tile:bg-brand"
                      />
                      <div className="brand-mark-hover">
                        <BrandLogoMark brand={slot.front} />
                      </div>
                    </div>

                    {/* Back Face */}
                    <div
                      aria-hidden={!showingBack}
                      className={`${tileFaceClasses} brand-flip-face-back`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 size-1.5 rounded-full bg-ink/12 transition-colors duration-300 group-hover/tile:bg-brand"
                      />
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
