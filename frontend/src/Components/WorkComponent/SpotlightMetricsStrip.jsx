import { motion } from 'framer-motion'
import metricsBgImg from '../../assets/metrics-bg.jpg'
import { impactMetrics } from '../../data/homeData'
import { useCountUpMetrics } from '../../hooks/useCountUpMetrics'

const SpotlightMetricsStrip = () => {
  const { containerRef, counts } = useCountUpMetrics(impactMetrics)

  return (
    <section
      ref={containerRef}
      style={{ backgroundImage: `url(${metricsBgImg})` }}
      aria-labelledby="work-impact-heading"
      className="relative overflow-hidden bg-ink bg-cover bg-center py-20 text-paper md:bg-fixed lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/85" />
      <div
        aria-hidden="true"
        className="bg-drift-slow pointer-events-none absolute -top-20 right-1/4 size-80 rounded-full bg-brand/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <header className="max-w-md lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-mint uppercase">
              Impact at a Glance
            </p>
            <h2
              id="work-impact-heading"
              className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl"
            >
              The proof behind{' '}
              <em className="italic text-mint">the headlines.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/70">
              Real momentum built through integrated PR, brand storytelling, and lasting client
              partnerships.
            </p>
          </header>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {impactMetrics.map((metric, idx) => (
              <motion.article
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.36, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-48 flex-col justify-between rounded-2xl border border-paper/15 bg-ink/60 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-mint/70 hover:bg-ink/80 sm:p-6"
              >
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-paper/60 uppercase">
                  0{idx + 1} / Outcome
                </span>
                <div>
                  <p className="font-display text-4xl font-bold tracking-tight text-mint sm:text-5xl">
                    {counts[idx]}
                    {metric.suffix}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/85">{metric.label}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpotlightMetricsStrip
