import { FiArrowDownRight, FiArrowUpRight, FiAward } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/homeData'
import { workHighlightsTicker } from '../../data/pagesData'

const WorkHero = () => {
  const featuredCase = caseStudies[1]

  return (
    <section className="relative overflow-hidden bg-ink pt-16 text-paper lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-dark absolute inset-0 opacity-70" />
        <div className="bg-drift-slow absolute -top-24 -right-24 size-96 rounded-full bg-brand/35 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-28 left-1/4 size-80 rounded-full bg-mint/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:pb-20">
        <div className="lg:col-span-7">
          <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-mint uppercase">
            <FiAward aria-hidden="true" className="size-3.5" />
            <span>PR &amp; Brand Marketing · 2024–2026</span>
          </div>

          <h1 className="hero-enter-delay-1 mt-6 font-display text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-paper sm:text-5xl lg:text-[4rem]">
            Make the story matter.{' '}
            <em className="italic text-mint">Make the market notice.</em>
          </h1>

          <p className="hero-enter-delay-2 mt-6 max-w-2xl text-sm leading-[1.75] text-paper/75 sm:text-base">
            Explore the PR strategies, brand launches, and culture-shaping campaigns turning
            ambitious ideas into trusted headlines and measurable momentum.
          </p>

          <div className="hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work-archive"
              className="group inline-flex items-center gap-2.5 rounded-full bg-mint px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>Explore Case Studies</span>
              <FiArrowDownRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              Start a Campaign
              <FiArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="hero-enter-delay-1 lg:col-span-5">
          <article className="group relative isolate min-h-[22rem] overflow-hidden rounded-3xl border border-paper/20 bg-forest shadow-[10px_10px_0_#FFA646] sm:min-h-[28rem]">
            <img
              src={featuredCase.image}
              alt={featuredCase.alt}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/15 to-ink/5"
            />

            <div className="absolute top-5 right-5 left-5 flex items-center justify-between gap-3">
              <span className="rounded-full bg-paper/95 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-ink uppercase">
                Featured Campaign
              </span>
              <span className="rounded-full border border-paper/40 bg-ink/35 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-paper uppercase backdrop-blur-sm">
                01 / 07
              </span>
            </div>

            <div className="absolute right-5 bottom-5 left-5 sm:right-7 sm:bottom-7 sm:left-7">
              <p className="text-[11px] font-bold tracking-[0.17em] text-mint uppercase">
                {featuredCase.client} · {featuredCase.sector}
              </p>
              <h2 className="mt-2 max-w-md font-display text-2xl leading-tight font-bold text-white sm:text-3xl">
                {featuredCase.title}
              </h2>
              <span className="mt-4 inline-flex rounded-full bg-mint px-3.5 py-1.5 text-xs font-bold tracking-[0.08em] text-ink">
                {featuredCase.metric}
              </span>
            </div>
          </article>
        </div>
      </div>

      <div className="marquee-wrap relative overflow-hidden border-y border-paper/15 bg-brand py-3.5 text-white">
        <div className="marquee-track flex w-max items-center gap-8">
          {[...workHighlightsTicker, ...workHighlightsTicker].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-xs font-bold tracking-[0.2em] uppercase"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="size-2 rounded-full bg-mint" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkHero
