import { FiArrowDownRight, FiClock, FiMail, FiMapPin } from 'react-icons/fi'

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-brand pt-16 pb-20 text-white lg:pt-24 lg:pb-24">
      {/* Animated Royal Blue + Orange Gradient Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-dark absolute inset-0 opacity-50" />
        <div className="bg-drift-slow absolute -top-24 -right-24 size-96 rounded-full bg-mint/30 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-24 -left-20 size-80 rounded-full bg-ink/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="hero-enter text-xs font-bold tracking-[0.22em] text-mint uppercase">
              Start A Conversation
            </p>
            <h1 className="hero-enter-delay-1 mt-4 font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4rem]">
              Ready to shape headlines that{' '}
              <em className="italic text-mint">compound?</em>
            </h1>
            <p className="hero-enter-delay-2 mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Share your launch timeline, sector challenge, or communications goal. Our senior
              leads respond with an actionable perspective within one business day.
            </p>
            <a
              href="#project-brief-form"
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Tell Us About Your Project</span>
              <FiArrowDownRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>

          <div className="hero-enter-delay-2 grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/35 px-4 py-3.5 backdrop-blur-sm">
              <FiClock aria-hidden="true" className="size-4 shrink-0 text-mint" />
              <span className="text-xs font-semibold tracking-[0.08em] uppercase">
                24h Senior Response
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/35 px-4 py-3.5 backdrop-blur-sm">
              <FiMapPin aria-hidden="true" className="size-4 shrink-0 text-mint" />
              <span className="text-xs font-semibold tracking-[0.08em] uppercase">
                Mumbai · Bengaluru · London
              </span>
            </div>
            <a
              href="mailto:hello@ccwsacademy.com"
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/35 px-4 py-3.5 transition-colors hover:border-mint hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              <FiMail aria-hidden="true" className="size-4 shrink-0 text-mint" />
              <span className="text-xs font-semibold tracking-[0.08em]">
                hello@ccwsacademy.com
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactHero
