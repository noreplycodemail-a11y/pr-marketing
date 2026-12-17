import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { workMediaOutlets, workRecognitionAwards } from '../../data/pagesData'

const PressAwardsBand = () => {
  return (
    <section
      aria-labelledby="work-recognition-heading"
      className="relative overflow-hidden bg-brand py-20 text-white lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-dark absolute inset-0 opacity-35" />
        <div className="bg-drift-slow absolute -top-24 -right-24 size-96 rounded-full bg-mint/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#FFE0BA] uppercase">
              <FiAward aria-hidden="true" className="size-3.5" />
              <span>Earned Authority &amp; Honors</span>
            </p>
            <h2
              id="work-recognition-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Front-page credibility across{' '}
              <em className="italic text-mint">global desks &amp; jury rooms.</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/85">
            Every campaign is built to earn both headline permanence and industry-benchmark commercial
            outcomes.
          </p>
        </motion.div>

        {/* 4 Staggered Recognition Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workRecognitionAwards.map((award, idx) => (
            <motion.article
              key={award.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex flex-col justify-between rounded-2xl border border-white/20 bg-ink p-6 text-paper shadow-[6px_6px_0_#FFA646] transition-colors duration-300 hover:border-mint ${
                idx % 2 === 1 ? 'lg:translate-y-4' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-mint uppercase">
                    {award.index} · {award.year}
                  </span>
                  <span className="size-2 rounded-full bg-mint transition-transform duration-300 group-hover:scale-150 motion-reduce:transition-none" />
                </div>
                <h3 className="mt-4 font-display text-lg leading-snug font-bold text-white">
                  {award.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-paper/75">{award.body}</p>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4">
                <span className="inline-flex rounded-full bg-mint px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-ink uppercase">
                  {award.impact}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Publication Desks Strip */}
        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#FFE0BA] uppercase">
            Selected Tier-1 Editorial Placements
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {workMediaOutlets.map((outlet, idx) => (
              <motion.span
                key={outlet}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 font-display text-xs font-semibold tracking-[0.08em] text-white backdrop-blur-sm transition-colors hover:border-mint hover:bg-mint hover:text-ink"
              >
                {outlet}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PressAwardsBand
