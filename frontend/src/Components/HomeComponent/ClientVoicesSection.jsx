import { useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { clientTestimonials, sectorShowcaseImages } from '../../data/homeData'

const ClientVoicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = clientTestimonials[activeIndex]

  const stepTestimonial = (delta) => {
    setActiveIndex((prev) => (prev + delta + clientTestimonials.length) % clientTestimonials.length)
  }

  return (
    <section className="relative overflow-x-clip bg-[#EFECE3] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Interactive Minimal Client Perspective */}
        <div className="reveal-from-left lg:col-span-6">
          <div className="flex items-center justify-between gap-4 border-b border-ink/12 pb-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Client Perspectives
            </p>

            <div className="flex items-center gap-3">
              {clientTestimonials.map((item, idx) => (
                <button
                  key={item.index}
                  type="button"
                  aria-label={`Show perspective ${item.index}`}
                  aria-pressed={activeIndex === idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`border-b-2 pb-0.5 text-xs font-semibold tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
                    activeIndex === idx
                      ? 'border-brand text-ink'
                      : 'border-transparent text-ink/40 hover:text-ink/80'
                  }`}
                >
                  {item.index}
                </button>
              ))}
            </div>
          </div>

          <blockquote key={current.index} className="hero-enter mt-8">
            <p className="font-serif text-3xl leading-[1.2] tracking-tight text-ink sm:text-4xl">
              “{current.quote}”
            </p>
            <footer className="mt-7">
              <p className="text-sm font-semibold text-ink">{current.author}</p>
              <p className="mt-0.5 text-xs tracking-[0.08em] text-ink/60 uppercase">
                {current.role}
              </p>
            </footer>
          </blockquote>

          <div className="mt-9 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous client perspective"
              onClick={() => stepTestimonial(-1)}
              className="grid size-10 place-items-center rounded-full border border-ink/20 bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiArrowLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next client perspective"
              onClick={() => stepTestimonial(1)}
              className="grid size-10 place-items-center rounded-full border border-ink/20 bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>

        {/* Right: 2x2 Minimal Sector Visual Mosaic (zero badges) */}
        <div className="reveal-from-right grid grid-cols-2 gap-4 lg:col-span-6">
          {sectorShowcaseImages.map((item, idx) => (
            <figure
              key={item.sector}
              className={`group overflow-hidden rounded-2xl bg-forest ${
                idx % 2 === 1 ? 'sm:translate-y-5' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                width="640"
                height="480"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
              />
              <figcaption className="bg-paper px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-ink/80 uppercase">
                {item.sector}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ClientVoicesSection
