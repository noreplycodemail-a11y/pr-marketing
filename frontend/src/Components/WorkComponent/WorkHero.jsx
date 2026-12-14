import { FiAward } from 'react-icons/fi'
import { workHighlightsTicker } from '../../data/pagesData'

const WorkHero = () => {
  return (
    <section className="relative overflow-hidden bg-mint pt-16 text-ink lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-light absolute inset-0 opacity-40" />
        <div className="bg-drift-slow absolute -top-24 -right-24 size-96 rounded-full bg-white/35 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="hero-enter inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-mint uppercase">
          <FiAward aria-hidden="true" className="size-3.5" />
          <span>Selected Archive · 2024–2026</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="hero-enter-delay-1 font-display text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-ink sm:text-6xl lg:col-span-8 lg:text-[4.1rem]">
            Campaigns built to move headlines, culture &amp;{' '}
            <span className="underline decoration-white decoration-4 underline-offset-8">
              market share.
            </span>
          </h1>

          <p className="hero-enter-delay-2 max-w-md text-sm font-medium leading-relaxed text-ink/85 sm:text-base lg:col-span-4">
            Explore integrated launches across fintech, consumer retail, climate tech, and
            culture-led creator ecosystems.
          </p>
        </div>
      </div>

      {/* Seamless Royal Blue Impact Marquee Ticker */}
      <div className="marquee-wrap relative overflow-hidden border-y-2 border-ink bg-brand py-3.5 text-white">
        <div className="marquee-track flex w-max items-center gap-8">
          {[...workHighlightsTicker, ...workHighlightsTicker].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-xs font-bold tracking-[0.2em] uppercase"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="size-2 rounded-full bg-mint" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkHero
