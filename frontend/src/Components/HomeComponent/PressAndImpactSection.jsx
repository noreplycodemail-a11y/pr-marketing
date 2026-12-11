import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { impactMetrics, pressLedger } from '../../data/homeData'

const PressAndImpactSection = () => {
  return (
    <section className="relative overflow-x-clip bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Monumental Metrics Strip */}
        <div className="reveal-on-scroll grid gap-10 border-b border-ink/15 pb-14 md:grid-cols-3">
          {impactMetrics.map((metric) => (
            <div key={metric.label} className="group">
              <p className="font-serif text-5xl tracking-tight text-ink transition-colors duration-300 group-hover:text-brand sm:text-6xl">
                {metric.value}
              </p>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-ink/68">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Editorial Press & Recognition Ledger */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="reveal-from-left lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Earned Authority
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-tight text-ink sm:text-4xl">
              Stories placed where{' '}
              <em className="italic text-brand">decision-makers read.</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Recent press highlights and sector features shaped by our editorial desk.
            </p>
          </div>

          <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-8">
            {pressLedger.map((entry) => (
              <Link
                key={entry.headline}
                to="/work"
                className="reveal-from-right group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-ink/[0.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-8 sm:px-3"
              >
                <span className="text-xs font-medium tracking-[0.14em] text-ink/45">
                  {entry.year}
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                    {entry.publication} · {entry.sector}
                  </p>
                  <h3 className="mt-1 font-serif text-xl leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:text-2xl">
                    {entry.headline}
                  </h3>
                </div>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-ink/45 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand motion-reduce:transition-none"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PressAndImpactSection
