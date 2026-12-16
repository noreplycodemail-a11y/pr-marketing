import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiMapPin } from 'react-icons/fi'
import { aboutStudioDesks } from '../../data/pagesData'

const StudioDesksShowcase = () => {
  const [activeCity, setActiveCity] = useState(aboutStudioDesks[0].city)

  return (
    <section
      aria-labelledby="about-studios-heading"
      className="relative overflow-hidden bg-ink py-20 text-paper lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-dark absolute inset-0 opacity-50" />
        <div className="bg-drift-slow absolute -top-24 right-1/4 size-80 rounded-full bg-brand/25 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Ultra-Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-mint uppercase">
              Our Studios
            </p>
            <h2
              id="about-studios-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl lg:text-5xl"
            >
              Three cities.{' '}
              <em className="italic text-mint">One editorial rhythm.</em>
            </h2>
          </div>
          <p className="text-xs font-medium tracking-[0.14em] text-paper/55 uppercase">
            Hover or tap a desk
          </p>
        </motion.div>

        {/* Minimal 3-Panel Kinetic Framer Motion Accordion Gallery */}
        <div className="mt-10 flex flex-col gap-3 lg:h-[460px] lg:flex-row">
          {aboutStudioDesks.map((desk, idx) => {
            const isActive = desk.city === activeCity

            return (
              <motion.button
                key={desk.city}
                layout
                type="button"
                onMouseEnter={() => setActiveCity(desk.city)}
                onFocus={() => setActiveCity(desk.city)}
                onClick={() => setActiveCity(desk.city)}
                aria-expanded={isActive}
                transition={{ layout: { type: 'spring', stiffness: 260, damping: 28 } }}
                className={`group relative flex min-h-[230px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint sm:p-7 lg:min-h-0 ${
                  isActive
                    ? 'border-mint/50 lg:flex-[2.6]'
                    : 'border-paper/12 lg:flex-[1]'
                }`}
              >
                {/* Sharp Studio Photo Background */}
                <motion.img
                  src={desk.image}
                  alt={desk.alt}
                  loading="lazy"
                  animate={{
                    scale: isActive ? 1.03 : 1,
                    opacity: isActive ? 1 : 0.8,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`pointer-events-none absolute inset-0 size-full object-cover ${
                    isActive ? 'saturate-110' : 'saturate-75 group-hover:opacity-95'
                  }`}
                />

                {/* Clean Bottom-Only Readability Scrim */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-ink/90 via-ink/25 to-transparent'
                      : 'bg-gradient-to-t from-ink/92 via-ink/40 to-ink/10'
                  }`}
                />

                {/* Top Meta Bar */}
                <div className="relative z-10 flex w-full items-center justify-between gap-3">
                  <span
                    className={`font-display text-sm font-bold tracking-[0.16em] ${
                      isActive ? 'text-mint' : 'text-paper/65'
                    }`}
                  >
                    0{idx + 1}
                  </span>

                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-paper/85 uppercase">
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${
                        isActive ? 'pulse-ring-soft bg-mint' : 'bg-paper/45'
                      }`}
                    />
                    <span className={isActive ? 'inline' : 'lg:hidden'}>{desk.zone}</span>
                  </span>
                </div>

                {/* Bottom Title & Spring-Animated Details */}
                <div className="relative z-10 mt-auto w-full">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
                    {desk.city}
                  </h3>

                  <motion.span
                    aria-hidden="true"
                    animate={{ width: isActive ? 56 : 24 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`mt-3 block h-[2px] ${isActive ? 'bg-mint' : 'bg-paper/35'}`}
                  />

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`${desk.city}-details`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-paper/90">
                          {desk.headline}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-mint uppercase">
                          <FiMapPin aria-hidden="true" className="size-3.5 shrink-0" />
                          <span>{desk.address}</span>
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default StudioDesksShowcase
