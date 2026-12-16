import { FiArrowDownRight, FiLayers, FiTrendingUp, FiZap } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const orbitCards = [
  { label: 'Tier-1 Press Desk', metric: '45+ Placements', delay: '' },
  { label: 'Creator & Film Pod', metric: '3.2x Pipeline', delay: 'hero-enter-delay-1' },
  { label: 'Brand Launch Studio', metric: '18M+ Reach', delay: 'hero-enter-delay-2' },
]

const ServicesHero = () => {
  return (
    <section className="relative overflow-hidden bg-paper pt-16 pb-20 text-ink lg:pt-24 lg:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-light absolute inset-0 opacity-75" />
        <div className="bg-drift-slow absolute -top-28 -right-20 size-[28rem] rounded-full bg-mint/25 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-28 -left-20 size-[26rem] rounded-full bg-brand/12 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="hero-enter text-xs font-semibold tracking-[0.22em] text-brand uppercase">
            Integrated Capabilities
          </p>

          <h1 className="hero-enter-delay-1 mt-4 font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.8rem]">
            Services engineered to turn{' '}
            <em className="italic text-[#C85600]">earned attention</em> into category leadership.
          </h1>

          <p className="hero-enter-delay-2 mt-6 max-w-2xl text-sm leading-[1.72] text-ink/75 sm:text-base">
            We unite earned media authority, creative brand campaigns, creator ecosystems, and
            crisis readiness inside one senior studio team—built to move faster than fragmented
            agencies.
          </p>

          <div className="hero-enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Request a Scope Deck</span>
              <FiArrowDownRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              View Case Archive
            </Link>
          </div>
        </div>

        <div className="hero-enter-delay-1 rounded-3xl border-2 border-ink bg-white p-5 shadow-[10px_10px_0_#FFA646] sm:p-7 lg:col-span-5">
          <p className="mb-5 text-[11px] font-bold tracking-[0.2em] text-brand uppercase">
            The Integrated Studio
          </p>
          <div className="grid gap-3">
            {orbitCards.map((card, idx) => (
              <div
                key={card.label}
                className={`flex items-center justify-between gap-3 rounded-2xl border-2 border-ink p-4 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none ${
                  idx === 0
                    ? 'bg-brand text-white'
                    : idx === 1
                      ? 'bg-mint text-ink'
                      : 'bg-paper text-ink'
                } ${
                  idx === 1 ? 'sm:translate-x-3' : ''
                } ${card.delay}`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/25">
                    {idx === 0 ? (
                      <FiTrendingUp aria-hidden="true" className="size-5" />
                    ) : idx === 1 ? (
                      <FiZap aria-hidden="true" className="size-5" />
                    ) : (
                      <FiLayers aria-hidden="true" className="size-5" />
                    )}
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.14em] uppercase opacity-75">
                      0{idx + 1} · Wing
                    </p>
                    <p className="font-display text-base font-bold tracking-tight sm:text-lg">
                      {card.label}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-right font-display text-sm font-extrabold tracking-tight sm:text-base">
                  {card.metric}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesHero
