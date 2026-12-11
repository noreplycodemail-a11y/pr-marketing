import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import heroPrStudioImg from '../../assets/hero-pr-studio.jpg'
import { capabilities } from '../../data/homeData'

const CapabilitiesSection = () => {
  return (
    <section className="relative overflow-x-clip bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Column with Marketing Strategy Image */}
        <div className="lg:col-span-5">
          <div className="reveal-from-left lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              The Practice
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-5xl">
              PR &amp; marketing built for{' '}
              <em className="italic text-brand">lasting relevance.</em>
            </h2>

            <div className="mt-7 overflow-hidden rounded-2xl bg-forest">
              <img
                src={heroPrStudioImg}
                alt="Creative marketing strategists reviewing editorial lookbooks and color swatches in a sunlit agency studio"
                loading="lazy"
                width="1280"
                height="720"
                className="parallax-media aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>

            <Link
              to="/services"
              className="group mt-6 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Explore All Services</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>

        {/* Right Minimal Editorial Index (zero badges/pills) */}
        <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-7">
          {capabilities.map((item) => (
            <article
              key={item.index}
              className="reveal-from-right group py-8 first:pt-2 last:pb-2 sm:py-10"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex gap-5 sm:gap-7">
                  <span className="mt-1 font-serif text-2xl text-brand/70 transition-colors group-hover:text-brand">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink/70">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <Link
                  to="/services"
                  aria-label={`Explore ${item.title}`}
                  className="mt-1 shrink-0 p-2 text-ink/55 transition-colors group-hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <FiArrowUpRight aria-hidden="true" className="size-5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CapabilitiesSection
