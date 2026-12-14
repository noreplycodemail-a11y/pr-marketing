import { FiArrowDownRight, FiLayers, FiTrendingUp, FiZap } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const orbitCards = [
  { label: 'Tier-1 Press Desk', metric: '45+ Placements', tone: 'bg-brand text-white border-brand', delay: '' },
  { label: 'Creator & Film Pod', metric: '3.2x Pipeline', tone: 'bg-mint text-ink border-mint', delay: 'hero-enter-delay-1' },
  { label: 'Brand Launch Studio', metric: '18M+ Reach', tone: 'bg-paper text-ink border-paper', delay: 'hero-enter-delay-2' },
]

const ServicesHero = () => {
  return (
    <section className="relative overflow-hidden bg-ink pt-16 pb-20 text-paper lg:pt-24 lg:pb-28">
      {/* Animated Architectural Grid + Blue/Orange Ambient Depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-dark absolute inset-0 opacity-75" />
        <div className="bg-drift-slow absolute -top-28 -right-20 size-[28rem] rounded-full bg-brand/35 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-28 -left-20 size-[26rem] rounded-full bg-mint/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Bold Editorial Positioning */}
        <div className="lg:col-span-7">
          <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-mint uppercase">
            <FiZap aria-hidden="true" className="size-3.5" />
            <span>Integrated Capabilities</span>
          </div>

          <h1 className="hero-enter-delay-1 mt-6 font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-paper sm:text-5xl lg:text-[3.8rem]">
            Services engineered to turn{' '}
            <em className="italic text-mint">earned attention</em> into category leadership.
          </h1>

          <p className="hero-enter-delay-2 mt-6 max-w-2xl text-sm leading-[1.7] text-paper/75 sm:text-base">
            We unite earned media authority, creative brand campaigns, creator ecosystems, and
            crisis readiness inside one senior studio team—built to move faster than fragmented
            agencies.
          </p>

          <div className="hero-enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-mint px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>Request a Scope Deck</span>
              <FiArrowDownRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              View Case Archive
            </Link>
          </div>
        </div>

        {/* Right: Staggered Kinetic Metric Cards */}
        <div className="grid gap-4 lg:col-span-5">
          {orbitCards.map((card, idx) => (
            <div
              key={card.label}
              className={`hero-enter flex items-center justify-between rounded-2xl border p-5 shadow-xl transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none ${card.tone} ${
                idx === 1 ? 'lg:translate-x-5' : ''
              } ${card.delay}`}
            >
              <div className="flex items-center gap-3.5">
                <span className="grid size-10 place-items-center rounded-xl bg-ink/10">
                  {idx === 0 ? (
                    <FiTrendingUp aria-hidden="true" className="size-5" />
                  ) : idx === 1 ? (
                    <FiZap aria-hidden="true" className="size-5" />
                  ) : (
                    <FiLayers aria-hidden="true" className="size-5" />
                  )}
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-75">
                    0{idx + 1} · Wing
                  </p>
                  <p className="font-display text-lg font-bold tracking-tight">{card.label}</p>
                </div>
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight">
                {card.metric}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesHero
