import { motion } from 'framer-motion'
import { aboutCollectivePods } from '../../data/pagesData'

const LeadershipCollectiveBand = () => {
  return (
    <section
      aria-labelledby="about-collective-heading"
      className="relative overflow-x-clip bg-white py-20 text-ink lg:py-24"
    >
      <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
              The Collective
            </p>
            <h2
              id="about-collective-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Four specialist pods.{' '}
              <em className="italic text-[#C85600]">Zero handoff friction.</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-ink/68">
            Publicists, film directors, and data strategists sit at one table so every launch
            moves in unison.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutCollectivePods.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              whileHover={{ y: -6 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper/65 transition-colors duration-300 hover:border-brand/45 hover:bg-white hover:shadow-[0_20px_48px_-22px_rgba(29,78,216,0.28)] ${
                idx % 2 === 1 ? 'lg:mt-4' : ''
              }`}
            >
              <div className="relative h-52 overflow-hidden bg-ink">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/75 to-transparent"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 font-display text-xs font-bold text-ink shadow-xs">
                  {item.index}
                </span>
                <span className="absolute right-3 bottom-3 left-3 text-[10px] font-bold tracking-[0.16em] text-mint uppercase">
                  {item.focus}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-brand">
                    {item.pod}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.summary}</p>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-5 block h-[2px] w-8 origin-left bg-mint transition-all duration-300 group-hover:w-full group-hover:bg-brand motion-reduce:transition-none"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LeadershipCollectiveBand
