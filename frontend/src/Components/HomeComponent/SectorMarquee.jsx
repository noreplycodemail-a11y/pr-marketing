import { useState } from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import { marqueeSectors } from '../../data/homeData'

const SectorMarquee = () => {
  const [tickerPaused, setTickerPaused] = useState(false)

  return (
    <section className="relative border-y border-ink/10 bg-paper py-4">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => setTickerPaused((paused) => !paused)}
          aria-label={tickerPaused ? 'Play sector ticker' : 'Pause sector ticker'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {tickerPaused ? (
            <>
              <FiPlay aria-hidden="true" className="size-3.5" />
              <span>Play</span>
            </>
          ) : (
            <>
              <FiPause aria-hidden="true" className="size-3.5" />
              <span>Pause</span>
            </>
          )}
        </button>

        <div className="marquee-wrap relative flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-paper to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-paper to-transparent"
          />

          <div
            data-paused={tickerPaused}
            className="marquee-track flex w-max items-center gap-8"
          >
            {[...marqueeSectors, ...marqueeSectors].map((sector, idx) => (
              <span
                key={`${sector}-${idx}`}
                aria-hidden={idx >= marqueeSectors.length ? 'true' : undefined}
                className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.14em] whitespace-nowrap text-ink/75 uppercase"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                {sector}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SectorMarquee
