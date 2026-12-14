import { useState } from 'react'
import { FiMapPin } from 'react-icons/fi'
import { aboutStudioDesks } from '../../data/pagesData'

const StudioDesksShowcase = () => {
  const [activeCity, setActiveCity] = useState(aboutStudioDesks[0].city)
  const current =
    aboutStudioDesks.find((desk) => desk.city === activeCity) ?? aboutStudioDesks[0]

  return (
    <section
      aria-labelledby="about-studios-heading"
      className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28"
    >
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-paper/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-mint uppercase">
              Global Desks
            </p>
            <h2
              id="about-studios-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl lg:text-5xl"
            >
              One studio mind across{' '}
              <em className="italic text-mint">three cultural capitals.</em>
            </h2>
          </div>

          <div role="tablist" aria-label="Studio locations" className="flex flex-wrap gap-2">
            {aboutStudioDesks.map((desk) => {
              const isSelected = desk.city === activeCity
              return (
                <button
                  key={desk.city}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCity(desk.city)}
                  className={`cursor-pointer rounded-full border px-5 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${
                    isSelected
                      ? 'border-mint bg-mint text-ink'
                      : 'border-paper/20 bg-white/5 text-paper/80 hover:border-mint/60 hover:text-mint'
                  }`}
                >
                  {desk.city}
                </button>
              )
            })}
          </div>
        </div>

        <div
          key={current.city}
          role="tabpanel"
          className="hero-enter mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="overflow-hidden rounded-3xl bg-forest lg:col-span-7">
            <img
              src={current.image}
              alt={current.alt}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] text-mint uppercase">
              {current.zone}
            </p>
            <h3 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
              {current.city} Studio
            </h3>
            <p className="font-display text-lg font-medium text-paper/90">
              {current.headline}
            </p>
            <p className="text-sm leading-relaxed text-paper/75 sm:text-base">
              {current.summary}
            </p>
            <p className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.12em] text-mint uppercase">
              <FiMapPin aria-hidden="true" className="size-4" />
              <span>{current.address}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudioDesksShowcase
