import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CultureWatcherMonkey from '../HomeComponent/CultureWatcherMonkey'

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-paper pt-16 pb-20 text-ink lg:pt-24 lg:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-light absolute inset-0 opacity-75" />
        <div className="bg-drift-slow absolute -top-24 right-[8%] size-96 rounded-full bg-mint/25 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-24 left-[6%] size-80 rounded-full bg-brand/12 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="hero-enter text-xs font-semibold tracking-[0.22em] text-brand uppercase">
            Inside CCWS Academy
          </p>

          <h1 className="hero-enter-delay-1 mt-4 font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem]">
            Brand builders at heart.{' '}
            <em className="italic text-brand">Culture-watchers</em> in practice.
          </h1>

          <p className="hero-enter-delay-2 mt-6 max-w-2xl text-sm leading-[1.72] text-ink/75 sm:text-base">
            We are an integrated collective of publicists, designers, creative directors, and
            digital strategists uniting media trust with creative velocity across Mumbai, Bengaluru,
            and London.
          </p>

          <div className="hero-enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Meet The Studio</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              Explore Our Work
            </Link>
          </div>
        </div>

        {/* Right: Framed Interactive Mascot Card */}
        <div className="hero-enter-delay-1 lg:col-span-5">
          <div className="rounded-3xl border-2 border-ink bg-white p-8 text-center shadow-[10px_10px_0_#FFA646]">
            <p className="text-[11px] font-bold tracking-[0.2em] text-brand uppercase">
              Studio Mascot · Say Hello
            </p>
            <CultureWatcherMonkey />
            <p className="mt-3 text-xs font-medium text-ink/65">
              Move your cursor across the screen—our culture-watcher keeps an eye on every trend.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutHero
