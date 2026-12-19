import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { agencyWings } from '../../data/homeData'

const ServicesWingsGrid = () => {
  return (
    <section
      id="all-services"
      aria-labelledby="services-wings-heading"
      className="relative overflow-hidden border-y border-ink/10 bg-white py-20 text-ink lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-brand uppercase">
              06 Specialized Wings
            </p>
            <h2
              id="services-wings-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Explore our six{' '}
              <em className="italic text-[#C85600]">core practices.</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-ink/65">
            Select any service wing below to inspect deliverables, sprint workflow, and proven
            outcomes.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:grid-cols-3">
          {agencyWings.map((wing, idx) => (
            <motion.div
              key={wing.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white"
            >
              <Link
                to={`/services/${wing.slug}`}
                className="group flex h-full flex-col justify-between bg-white pb-8 text-ink transition-colors duration-300 hover:bg-paper/75 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-ink sm:h-52">
                    <img
                      src={wing.image}
                      alt={wing.alt}
                      loading="lazy"
                      className="size-full object-cover grayscale transition-[filter,transform] duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0 motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent"
                    />
                    <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-paper/90 uppercase">
                        {wing.tag}
                      </span>
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-mint transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none"
                      />
                    </div>
                  </div>

                  <div className="px-6 pt-6 sm:px-7">
                    <p className="font-display text-4xl leading-none font-light tracking-tight text-ink/25 transition-colors duration-300 group-hover:text-mint sm:text-5xl">
                      {wing.index}
                    </p>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-brand">
                      {wing.name}
                    </h3>

                    <p className="mt-3 text-[13px] leading-[1.68] text-ink/70">
                      {wing.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pt-6 sm:px-7">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-ink/75 uppercase transition-colors group-hover:text-brand">
                    <span>View Details</span>
                    <FiArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesWingsGrid
