import metricsBgImg from '../../assets/metrics-bg.jpg'
import { impactMetrics } from '../../data/homeData'
import { useCountUpMetrics } from '../../hooks/useCountUpMetrics'

const SpotlightMetricsStrip = () => {
  const { containerRef, counts } = useCountUpMetrics(impactMetrics)

  return (
    <section
      ref={containerRef}
      style={{ backgroundImage: `url(${metricsBgImg})` }}
      className="relative overflow-hidden bg-ink bg-cover bg-center bg-scroll py-20 text-paper md:bg-fixed lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/80" />
      <div
        aria-hidden="true"
        className="bg-drift-slow pointer-events-none absolute -top-20 right-1/4 size-80 rounded-full bg-brand/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {impactMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className="reveal-on-scroll border-l-2 border-mint/45 pl-6 first:border-l-0 first:pl-0 md:first:border-l-2 md:first:pl-6"
            >
              <p className="font-display text-5xl font-bold tracking-tight text-mint sm:text-6xl">
                {counts[idx]}
                {metric.suffix}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/80">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpotlightMetricsStrip
